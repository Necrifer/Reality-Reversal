// EP systems: gates, EP Condenser, Limit Break, Power, Condensed EP / LB / Power items and /rr_ep.
// Items and native events: startup_scripts/rr_ep.js. Shop: FTB Quests, Tensura chapter (no script needed).
// Notes: migration/ep-gates-20261216/NOTES.md and migration/limit-break-20261216/NOTES.md
(function () {
  // ---- Settings ----------------------------------------------------------------------------------------
  // A gate can require ep (MAX EP, so spending current EP never locks anyone out), lb, power, or several at once.
  // Write power as text, e.g. power: '1e400'. Numbers above 1e308 do not exist in plain JavaScript.
  // Once passed, a gate stays open (stage rr_ep_<key>), even if max EP drops later.
  const GATES = [
    { key: 'eclipse_viewer', type: 'block', id: 'mmcr:eclipse_viewer_controller', ep: 10000, name: 'the Eclipse Viewer' },
    { key: 'sunken_city', type: 'dimension', id: 'sunken_city:template', ep: 100000, name: 'the Sunken City' }
  ]
  // Share of max EP the condenser always leaves (0 magicule puts the player to sleep).
  const RESERVE = 0.1
  // Limit Break: aura and magicule must both be at CAP (the most Tensura stores). Each LB takes CAP from max
  // aura and from max magicule, down to MAX_FLOOR each, and leaves RESERVE of the new maximum as current EP.
  const CAP = 2000000000
  const MAX_FLOOR = 50000
  const CONFIRM_MS = 10000
  // Power = max EP below LB 1, then 4.29 billion x POWER_PER_LB^LB. Condensed Power is added on top.
  const POWER_PER_LB = '10'
  // Stages rr_lb_<n>, for quests and other scripts.
  const LB_STAGES = [1, 5, 10, 25, 50, 100, 250, 500, 1000]
  // ------------------------------------------------------------------------------------------------------

  const TIER_KEY = 'rr_ep_condenser_tier'
  const SNAPSHOT_KEY = 'rr_ep_test_snapshot'
  const OMEGA_KEY = 'rr_ep_omega_total'
  const LB_KEY = 'rr_lb'
  const BONUS_KEY = 'rr_power_bonus'
  const tiers = () => global.rrEpTiers

  // Loaded on first use, after Tensura's registries exist.
  let cached = null
  const T = () => cached || (cached = {
    energy: Java.loadClass('io.github.manasmods.tensura.util.EnergyHelper'),
    gain: Java.loadClass('io.github.manasmods.tensura.util.EnergyHelper$GainType'),
    storages: Java.loadClass('io.github.manasmods.tensura.storage.TensuraStorages')
  })

  const UNITS = [[1e18, ' quintillion'], [1e15, ' quadrillion'], [1e12, ' trillion'], [1e9, ' billion'], [1e6, ' million']]
  const fmt = n => {
    if (!isFinite(n)) return 'Infinity'
    if (n >= 1e21) return n.toExponential(3)
    for (let i = 0; i < UNITS.length; i++) if (n >= UNITS[i][0]) return (Math.floor(n / UNITS[i][0] * 100) / 100) + UNITS[i][1]
    return String(Math.floor(n)).replace(/\B(?=(\d{3})+$)/g, ',')
  }
  const bar = (player, text) => player.displayClientMessage(text, true)

  const read = player => {
    const t = T(), store = t.storages.getExistenceFrom(player)
    return {
      store: store,
      aura: Number(store.getAura()), magicule: Number(store.getMagicule()),
      maxAura: Number(t.energy.getMaxAura(player)), maxMagicule: Number(t.energy.getMaxMagicule(player)),
      baseAura: Number(t.energy.getBaseMaxAura(player)), baseMagicule: Number(t.energy.getBaseMaxMagicule(player))
    }
  }

  // ---- Limit Break and Power ---------------------------------------------------------------------------
  let omegaClass = null
  // Never new ON('1e400'): KubeJS picks the double constructor and gives Infinity. add(text) keeps the value.
  const big = text => {
    if (!omegaClass) omegaClass = Java.loadClass('com.omeganum.OmegaNum')
    return new omegaClass().add(String(text))
  }
  // 4.294967293999872e309 -> 4.29e309
  const fmtBig = value => {
    const text = String(value.toString()), parts = /^(\d+)(?:\.(\d+))?e\+?(\d+)$/.exec(text)
    if (parts) {
      if (Number(parts[3]) < 21) return fmt(Number(text))
      return parts[1] + (parts[2] ? '.' + parts[2].substring(0, 2) : '') + 'e' + parts[3]
    }
    return /^\d+(\.\d+)?$/.test(text) ? fmt(Number(text)) : text
  }

  const getLb = player => Number(player.persistentData.getDouble(LB_KEY))
  const setLb = (player, value) => {
    const lb = Math.max(0, Math.min(Math.floor(value), 1e15)) // whole numbers stay exact
    player.persistentData.putDouble(LB_KEY, lb)
    LB_STAGES.forEach(n => {
      const stage = 'rr_lb_' + n
      if (lb >= n && !player.stages.has(stage)) player.stages.add(stage)
      else if (lb < n && player.stages.has(stage)) player.stages.remove(stage)
    })
    return lb
  }
  const getBonus = player => player.persistentData.contains(BONUS_KEY) ? String(player.persistentData.getString(BONUS_KEY)) : '0'
  // Always worked out from LB, never stored, so OmegaNum's small rounding errors cannot build up.
  const getPower = player => {
    const lb = getLb(player)
    const base = lb < 1 ? big(Number(T().energy.getMaxEP(player))) : big(POWER_PER_LB).pow(big(lb)).mul(big(CAP * 2))
    return base.add(big(getBonus(player)))
  }

  // Saves the player's values before the first operator / Creative test, for /rr_ep reset.
  const snapshot = player => {
    const data = player.persistentData
    if (data.contains(SNAPSHOT_KEY)) return
    const s = read(player)
    data.putString(SNAPSHOT_KEY, [s.baseAura, s.baseMagicule, s.aura, s.magicule, getLb(player), getBonus(player)].join(';'))
  }

  const pendingBreaks = {} // player UUID -> time of the first use (memory only)
  const limitBreak = player => {
    const s = read(player), uuid = String(player.getStringUuid()), now = Date.now()
    if (s.aura < CAP || s.magicule < CAP) {
      delete pendingBreaks[uuid]
      bar(player, Text.of('Limit Break needs ' + fmt(CAP) + ' aura and magicule (you have ' + fmt(s.aura) + ' and ' + fmt(s.magicule) + ').').red())
      return
    }
    if (!pendingBreaks[uuid] || now - pendingBreaks[uuid] > CONFIRM_MS) {
      pendingBreaks[uuid] = now
      player.tell(Text.of('Limit Break: lose ' + fmt(CAP * 2) + ' max EP and empty your current EP for 1 LB. Use again within '
        + (CONFIRM_MS / 1000) + ' seconds to confirm.').gold())
      return
    }
    delete pendingBreaks[uuid]
    if (player.isCreative()) snapshot(player)
    const t = T()
    // The smaller of base and floor: a base already under the floor is never raised.
    const lower = base => Math.max(Math.min(base, MAX_FLOOR), base - CAP)
    t.energy.setMaxAura(player, lower(s.baseAura))
    t.energy.setMaxMagicule(player, lower(s.baseMagicule))
    const after = read(player)
    s.store.setAura(Math.min(CAP, after.maxAura) * RESERVE)
    s.store.setMagicule(Math.min(CAP, after.maxMagicule) * RESERVE)
    s.store.markDirty()
    const lb = setLb(player, getLb(player) + 1)
    player.tell(Text.of('Limit Break! You are now LB ' + fmt(lb) + '.').gold())
    console.info('[RR EP] Limit Break: ' + player.getGameProfile().getName() + ' is now LB ' + lb)
  }

  const absorb = (player, stack, tier, isLb) => {
    if (!player.isShiftKeyDown()) {
      bar(player, Text.of('Sneak and use to absorb ' + tier.name + '.').gold())
      return
    }
    if (player.isCreative()) snapshot(player)
    if (isLb) setLb(player, getLb(player) + Number(tier.value))
    else player.persistentData.putString(BONUS_KEY, String(big(getBonus(player)).add(tier.value).toString()))
    if (!player.isCreative()) stack.shrink(1)
    const line = '+' + tier.label + ' | LB ' + fmt(getLb(player)) + ' | Power ' + fmtBig(getPower(player))
    player.tell(Text.of(line).gold())
    console.info('[RR EP] absorb ' + line)
  }

  // ---- Gates -------------------------------------------------------------------------------------------
  const gateAllows = (player, type, id) => {
    const gate = GATES.find(g => g.type === type && g.id === id)
    if (!gate) return true
    if (player.isFake()) return false
    const stage = 'rr_ep_' + gate.key
    if (player.stages.has(stage)) return true
    // No const inside if blocks in this file: KubeJS throws 'redeclaration' the second time the block runs.
    const missing = []
    const ep = Number(T().energy.getMaxEP(player))
    const power = gate.power ? getPower(player) : null
    if (gate.ep) {
      if (!(ep >= gate.ep)) missing.push(fmt(gate.ep) + ' max EP (you have ' + fmt(ep) + ')')
    }
    if (gate.lb && getLb(player) < gate.lb) missing.push('LB ' + fmt(gate.lb) + ' (you are LB ' + fmt(getLb(player)) + ')')
    if (gate.power) {
      if (!power.gte(String(gate.power))) missing.push(fmtBig(big(gate.power)) + ' Power (you have ' + fmtBig(power) + ')')
    }
    if (missing.length === 0) {
      player.stages.add(stage)
      return true
    }
    bar(player, Text.of('You need ' + missing.join(' and ') + ' for ' + gate.name + '.').red())
    return false
  }
  global.rrServerHooks.rrEpGateAllows = gateAllows

  // ---- Condenser: current EP -> item -------------------------------------------------------------------
  const condense = player => {
    const list = tiers().filter(t => t.condensable)
    let index = Math.min(player.persistentData.getInt(TIER_KEY), list.length - 1)
    if (player.isShiftKeyDown()) {
      index = (index + 1) % list.length
      player.persistentData.putInt(TIER_KEY, index)
      bar(player, Text.of('Condenser: ' + list[index].name + ' (' + list[index].label + ' EP)').aqua())
      return
    }
    const tier = list[index], cost = Number(tier.value), s = read(player)
    const current = s.aura + s.magicule
    const spendable = Math.max(0, current - (s.maxAura + s.maxMagicule) * RESERVE)
    if (spendable < cost) {
      bar(player, Text.of(tier.name + ' needs ' + fmt(cost) + ' EP. You can spend ' + fmt(spendable) + '.').red())
      return
    }
    // Taken from aura and magicule in proportion, so neither reaches 0.
    const keep = (current - cost) / current
    s.store.setAura(s.aura * keep)
    s.store.setMagicule(s.magicule * keep)
    s.store.markDirty()
    player.give('kubejs:condensed_ep_' + tier.id)
    bar(player, Text.of('Condensed ' + fmt(cost) + ' EP.').aqua())
  }

  // ---- Condensed EP: item -> EP ------------------------------------------------------------------------
  // Survival: refills current EP up to the maximum. Unused EP is lost, so a full player keeps the item.
  const restore = (player, stack, value) => {
    const s = read(player)
    const roomA = Math.max(0, s.maxAura - s.aura), roomM = Math.max(0, s.maxMagicule - s.magicule)
    if (roomA + roomM < 1) {
      bar(player, Text.of('Your EP is already full.').red())
      return
    }
    let giveA = Math.min(roomA, value / 2)
    const giveM = Math.min(roomM, value - giveA)
    giveA = Math.min(roomA, value - giveM)
    s.store.setAura(s.aura + giveA)
    s.store.setMagicule(s.magicule + giveM)
    s.store.markDirty()
    stack.shrink(1)
    bar(player, Text.of('Restored ' + fmt(giveA + giveM) + ' EP.').aqua())
  }

  // How much of an addition the double lost to rounding (0 = exact).
  const lost = (before, added, after) => added >= before ? before - (after - added) : added - (after - before)

  // Creative: raises max EP and reports whether Tensura stored the sum exactly.
  const testAdd = (player, tier, value) => {
    snapshot(player)
    const t = T(), a = read(player)
    t.energy.gainAura(player, value / 2, t.gain.MAX)
    t.energy.gainMagicule(player, value / 2, t.gain.MAX)
    const b = read(player)
    let error = Math.abs(lost(a.baseAura, value / 2, b.baseAura)) + Math.abs(lost(a.baseMagicule, value / 2, b.baseMagicule))
    if (error < 1) error = 0 // fractions of 1 EP are ordinary rounding
    const line = '+' + tier.label + ': base max EP ' + fmt(a.baseAura + a.baseMagicule) + ' -> ' + fmt(b.baseAura + b.baseMagicule)
      + ' | ' + (error === 0 ? 'correct' : 'off by ' + error + ' EP') + ' | current EP ' + fmt(b.aura + b.magicule)
    player.tell(Text.of('[EP test] ' + line)[error === 0 ? 'green' : 'gold']())
    console.info('[RR EP] test ' + line)
  }

  // Omega: a separate OmegaNum total, saved as text. Tensura's EP is never touched.
  const omegaAdd = (player, stack, tier) => {
    try { big('1') } catch (error) {
      player.tell(Text.of('[OmegaNum test] OmegaNum is not installed or did not load.').red())
      console.error('[RR EP] OmegaNum: ' + error)
      return
    }
    const data = player.persistentData
    const before = data.contains(OMEGA_KEY) ? String(data.getString(OMEGA_KEY)) : '0'
    const total = big(before).add(tier.value)
    const text = String(total.toString())
    data.putString(OMEGA_KEY, text)
    const reread = big(text)
    const ok = text !== 'Infinity' && text !== 'NaN' && String(reread.toString()) === text && reread.gt('1e308')
    const line = 'total ' + text + ' | save and reload ' + (ok ? 'OK' : 'FAILED') + ' | same number as normal EP: ' + Number(tier.value)
    player.tell(Text.of('[OmegaNum test] ' + line)[ok ? 'green' : 'red']())
    console.info('[RR EP] OmegaNum ' + line)
    if (!player.isCreative()) stack.shrink(1)
  }

  global.rrServerHooks.rrEpItemUse = (player, stack, id) => {
    if (id === 'kubejs:ep_condenser') return condense(player)
    if (id === 'kubejs:limit_breaker') return limitBreak(player)
    const match = t => 'kubejs:condensed_' + t.id === id
    const lbTier = global.rrLbTiers.find(match), powerTier = global.rrPowerTiers.find(match)
    if (lbTier || powerTier) return absorb(player, stack, lbTier || powerTier, !!lbTier)
    const tier = tiers().find(t => 'kubejs:condensed_ep_' + t.id === id)
    if (!tier) return
    if (tier.omega) omegaAdd(player, stack, tier)
    else if (player.isCreative()) testAdd(player, tier, Number(tier.value))
    else restore(player, stack, Number(tier.value))
  }

  // ---- /rr_ep info | reset | regate | lb <number> (operators) -----------------------------------------------
  const info = player => {
    const s = read(player)
    player.tell('[EP] current ' + fmt(s.aura + s.magicule) + ' / max ' + fmt(s.maxAura + s.maxMagicule))
    player.tell('[EP] LB ' + fmt(getLb(player)) + ' | Power ' + fmtBig(getPower(player)) + ' (bonus ' + fmtBig(big(getBonus(player))) + ')')
    GATES.forEach(g => player.tell('[EP] ' + g.name + ': '
      + [g.ep ? fmt(g.ep) + ' max EP' : '', g.lb ? 'LB ' + fmt(g.lb) : '', g.power ? fmtBig(big(g.power)) + ' Power' : ''].filter(x => x).join(' + ') + ', '
      + (player.stages.has('rr_ep_' + g.key) ? 'unlocked' : 'not unlocked')))
    const data = player.persistentData
    player.tell('[EP] OmegaNum total: ' + (data.contains(OMEGA_KEY) ? data.getString(OMEGA_KEY) : '0'))
  }
  const reset = player => {
    const t = T(), data = player.persistentData
    const v = String(data.getString(SNAPSHOT_KEY)).split(';')
    const store = t.storages.getExistenceFrom(player)
    if (data.contains(SNAPSHOT_KEY)) {
      t.energy.setMaxAura(player, Number(v[0]))
      t.energy.setMaxMagicule(player, Number(v[1]))
      store.setAura(Number(v[2]))
      store.setMagicule(Number(v[3]))
      store.markDirty()
      setLb(player, Number(v[4] || 0))
      if (v[5] && v[5] !== '0') data.putString(BONUS_KEY, v[5])
      else data.remove(BONUS_KEY)
      data.remove(SNAPSHOT_KEY)
      player.tell('[EP] EP, LB and Power put back to their values before the tests.')
    } else player.tell('[EP] No test to undo.')
    data.remove(OMEGA_KEY)
  }
  const regate = player => {
    GATES.forEach(g => player.stages.remove('rr_ep_' + g.key))
    player.tell('[EP] EP gates locked again. They reopen if your max EP is high enough.')
  }

  ServerEvents.commandRegistry(event => {
    const Commands = event.commands
    const root = Commands.literal('rr_ep').requires(src => src.hasPermission(2))
    const actions = { info: info, reset: reset, regate: regate }
    Object.keys(actions).forEach(name => root.then(Commands.literal(name).executes(ctx => {
      const player = ctx.source.getPlayerOrException()
      try { actions[name](player) } catch (error) {
        console.error('[RR EP] /rr_ep ' + name + ' failed: ' + error)
        player.tell(Text.of('[EP] Command failed, see logs/kubejs/server.log.').red())
      }
      return 1
    })))
    const Arguments = event.arguments
    root.then(Commands.literal('lb').then(Commands.argument('level', Arguments.INTEGER.create(event)).executes(ctx => {
      const player = ctx.source.getPlayerOrException()
      try {
        snapshot(player)
        setLb(player, Number(Arguments.INTEGER.getResult(ctx, 'level')))
        info(player)
      } catch (error) {
        console.error('[RR EP] /rr_ep lb failed: ' + error)
        player.tell(Text.of('[EP] Command failed, see logs/kubejs/server.log.').red())
      }
      return 1
    })))
    event.register(root)
  })
})()
