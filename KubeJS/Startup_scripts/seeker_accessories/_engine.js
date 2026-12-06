// priority: 100
// Seeker accessories (ported from Divinity Seeker): the shared engine. global.RRSeeker = S.
//
//   S.item(id, {name, rarity, effects:[...], own, carries:[...], fireResistant})  registers kubejs:<id> (items.js)
//   S.effect(name, def)                                                           what an effect does (effects_*.js)
//
// An item's effects[0..own-1] are its own; the rest are carried (shown under "Carries every effect of:").
// An effect that is used by an item but never given a def, or given {placeholder: true}, does nothing yet and shows
// its description marked "not yet active" (the boss line: effects_bosses.js).
//
// Effect def, every part optional. 'p' is the wearer (a ServerPlayer unless said otherwise):
//   text                       tooltip line (default: the Divinity Seeker description, seeker_text.js)
//   stats: [[attribute, amount, 'ADD_VALUE'|'ADD_MULTIPLIED_BASE'|'ADD_MULTIPLIED_TOTAL', when(p)?], ...]
//                              attribute: an Attributes holder or 'minecraft:generic.luck'-style id; checked once a second
//   refuse: ['minecraft:levitation', ...]       mob effects that can't be put on the wearer
//   refuseIf(p, holder, id)    -> true: the effect can't be put on the wearer
//   avoid(p, source, event)    -> true: the hit doesn't happen at all (checked first)
//   hurt(p, source, event)     -> damage multiplier for a hit the wearer takes (0 = none at all)
//   strike(p, target, source, event) -> damage multiplier for a hit the wearer deals (source.getActual() is p)
//   struck(p, target, source, event)  after the wearer's hit landed (target is never a boss)
//   wounded(p, attacker, source, event) after a hit on the wearer landed (attacker is never a boss)
//   kill(p, slain, event)      the wearer killed a non-player non-boss
//   drops(p, slain, event)     extra drops: event.getDrops().add(S.drop(slain, 'minecraft:gold_nugget', 2))
//   xp(p, slain)               -> experience multiplier
//   breakSpeed(p, state)       -> mining speed multiplier (p may be the client player)
//   eat(p, stack)              the wearer finished eating
//   knockback(p) / enderGaze(p) -> true: cancel
//   second(p)                  once a second;   tick(p)  every tick (keep it cheap)
// Errors are logged once per effect and hook as '[seeker] <effect>.<hook>: ...'. Full game restart after edits.
;(function () {
  var S = global.RRSeeker = {items: {}, effects: {}, order: []}

  var CuriosApi = Java.loadClass('top.theillusivec4.curios.api.CuriosApi')
  var BuiltInRegistries = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
  var Registries = Java.loadClass('net.minecraft.core.registries.Registries')
  var ResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation')
  var TagKey = Java.loadClass('net.minecraft.tags.TagKey')
  var AttributeModifier = Java.loadClass('net.minecraft.world.entity.ai.attributes.AttributeModifier')
  var Operation = Java.loadClass('net.minecraft.world.entity.ai.attributes.AttributeModifier$Operation')
  var ServerPlayer = Java.loadClass('net.minecraft.server.level.ServerPlayer')
  var Player = Java.loadClass('net.minecraft.world.entity.player.Player')
  var LivingEntity = Java.loadClass('net.minecraft.world.entity.LivingEntity')
  var ItemEntity = Java.loadClass('net.minecraft.world.entity.item.ItemEntity')
  var MobEffectInstance = Java.loadClass('net.minecraft.world.effect.MobEffectInstance')
  var DataComponentTypes = Java.loadClass('net.minecraft.core.component.DataComponents')
  var BossTags = Java.loadClass('net.neoforged.neoforge.common.Tags$EntityTypes')
  var EventPriority = Java.loadClass('net.neoforged.bus.api.EventPriority')
  var E = 'net.neoforged.neoforge.event.'
  var Applicable = Java.loadClass(E + 'entity.living.MobEffectEvent$Applicable')
  var ApplicableResult = Java.loadClass(E + 'entity.living.MobEffectEvent$Applicable$Result')
  var IncomingDamage = Java.loadClass(E + 'entity.living.LivingIncomingDamageEvent')
  var DamagePost = Java.loadClass(E + 'entity.living.LivingDamageEvent$Post')
  var Death = Java.loadClass(E + 'entity.living.LivingDeathEvent')
  var Drops = Java.loadClass(E + 'entity.living.LivingDropsEvent')
  var XpDrop = Java.loadClass(E + 'entity.living.LivingExperienceDropEvent')
  var Knockback = Java.loadClass(E + 'entity.living.LivingKnockBackEvent')
  var EnderGaze = Java.loadClass(E + 'entity.living.EnderManAngerEvent')
  var UseFinish = Java.loadClass(E + 'entity.living.LivingEntityUseItemEvent$Finish')
  var BreakSpeed = Java.loadClass(E + 'entity.player.PlayerEvent$BreakSpeed')
  var PlayerTickPost = Java.loadClass(E + 'tick.PlayerTickEvent$Post')

  // ---- registration ----------------------------------------------------------------------------
  S.item = function (id, def) {
    def.id = id
    def.own = def.own === undefined ? def.effects.length : def.own
    S.items[id] = def
    S.order.push(id)
    return def
  }
  S.effect = function (name, def) {
    def.name = name
    if (def.stats) {
      def.stats = def.stats.map(function (s, i) {
        return {attribute: typeof s[0] === 'string' ? S.attribute(s[0]) : s[0], amount: s[1], op: Operation[s[2] || 'ADD_VALUE'],
          when: s[3] || null, id: ResourceLocation.parse('kubejs:seeker/' + name + '_' + i)}
      })
    }
    S.effects[name] = def
    return def
  }
  // Is this effect coded (not a placeholder)?
  S.active = function (name) { var d = S.effects[name]; return !!d && !d.placeholder }

  // ---- lookups -----------------------------------------------------------------------------------
  S.rl = function (id) { return ResourceLocation.parse(id.indexOf(':') < 0 ? 'minecraft:' + id : id) }
  S.attribute = function (id) {
    var h = BuiltInRegistries.ATTRIBUTE.getHolder(S.rl(id))
    if (!h.isPresent()) { console.error('[seeker] unknown attribute ' + id); return null }
    return h.get()
  }
  var effectHolders = {}
  S.mobEffect = function (id) {
    if (effectHolders[id] === undefined) {
      var h = BuiltInRegistries.MOB_EFFECT.getHolder(S.rl(id))
      effectHolders[id] = h.isPresent() ? h.get() : null
      if (!h.isPresent()) console.error('[seeker] unknown mob effect ' + id)
    }
    return effectHolders[id]
  }
  S.blockTag = function (id) { return TagKey.create(Registries.BLOCK, S.rl(id)) }
  S.damageTag = function (id) { return TagKey.create(Registries.DAMAGE_TYPE, S.rl(id)) }
  // Damage of exactly these types: S.damageIs(source, ['minecraft:cactus', ...])
  S.damageIs = function (source, ids) {
    var h = source.typeHolder()
    return ids.some(function (id) { return h.is(S.rl(id)) })
  }
  // MobEffectInstance; quiet = no particles, no icon (kept-on buffs).
  S.instance = function (id, ticks, amplifier, quiet) {
    var h = S.mobEffect(id)
    if (h == null) return null
    return quiet ? new MobEffectInstance(h, ticks, amplifier, true, false, false) : new MobEffectInstance(h, ticks, amplifier)
  }
  S.give = function (entity, id, ticks, amplifier, quiet, by) {
    var inst = S.instance(id, ticks, amplifier, quiet)
    if (inst == null) return
    if (by) entity.addEffect(inst, by)
    else entity.addEffect(inst)
  }
  S.drop = function (at, itemId, count) {
    return new ItemEntity(at.level, at.getX(), at.getY(), at.getZ(), Item.of(itemId, count))
  }
  S.isBoss = function (entity) {
    try { return entity.getEntityType().is(BossTags.BOSSES) } catch (e) { return false }
  }
  S.random = function () { return Math.random() }

  // ---- what a player wears -----------------------------------------------------------------------
  // [effect names] of every Seeker accessory worn (each effect once), cached 10 ticks per side.
  var cache = {}
  S.worn = function (player) {
    var key = String(player.getStringUuid()) + (player.level.isClientSide() ? 'c' : 's')
    var now = player.tickCount, c = cache[key]
    if (c && now - c.tick >= 0 && now - c.tick < 10) return c.list
    var seen = {}, list = []
    var inv = CuriosApi.getCuriosInventory(player)
    if (inv.isPresent()) {
      var handler = inv.get().getEquippedCurios()
      for (var i = 0; i < handler.getSlots(); i++) {
        var stack = handler.getStackInSlot(i)
        if (stack.isEmpty()) continue
        var rl = BuiltInRegistries.ITEM.getKey(stack.getItem())
        if (String(rl.getNamespace()) !== 'kubejs') continue
        var def = S.items[String(rl.getPath())]
        if (!def) continue
        def.effects.forEach(function (e) {
          if (!seen[e] && S.active(e)) { seen[e] = true; list.push(S.effects[e]) }
        })
      }
    }
    cache[key] = {tick: now, list: list, names: seen}
    return list
  }
  S.has = function (player, effect) { S.worn(player); return cache[String(player.getStringUuid()) + (player.level.isClientSide() ? 'c' : 's')].names[effect] === true }

  // Calls hook on every active effect the player wears; errors are logged once per effect and hook.
  var failed = {}
  function each(player, hook, fn) {
    var list = S.worn(player)
    for (var i = 0; i < list.length; i++) {
      var d = list[i]
      if (typeof d[hook] !== 'function') continue
      try { fn(d) } catch (e) {
        var k = d.name + '.' + hook
        if (!failed[k]) { failed[k] = true; console.error('[seeker] ' + k + ': ' + e) }
      }
    }
  }
  function guarded(name, fn) {
    return function (event) {
      try { fn(event) } catch (e) {
        if (!failed[name]) { failed[name] = true; console.error('[seeker] ' + name + ': ' + e) }
      }
    }
  }

  // ---- events --------------------------------------------------------------------------------------
  NativeEvents.onEvent(Applicable, guarded('refuse', function (event) {
    var p = event.getEntity()
    if (!(p instanceof ServerPlayer)) return
    var holder = event.getEffectInstance().getEffect(), id = String(holder.getRegisteredName())
    var list = S.worn(p)
    for (var i = 0; i < list.length; i++) {
      var d = list[i]
      var no = (d.refuse && d.refuse.indexOf(id) >= 0)
      if (!no && typeof d.refuseIf === 'function') {
        try { no = d.refuseIf(p, holder, id) === true } catch (e) { no = false }
      }
      if (no) { event.setResult(ApplicableResult.DO_NOT_APPLY); return }
    }
  }))

  // HIGH: change the number early, before other mods look at the final amount.
  NativeEvents.onEvent(EventPriority.HIGH, IncomingDamage, guarded('damage', function (event) {
    var victim = event.getEntity(), source = event.getSource(), amount = event.getAmount()
    if (victim instanceof ServerPlayer && amount > 0) {
      var avoided = false
      each(victim, 'avoid', function (d) { if (!avoided && d.avoid(victim, source, event) === true) avoided = true })
      if (avoided) { event.setCanceled(true); return }
      each(victim, 'hurt', function (d) { var m = d.hurt(victim, source, event); if (typeof m === 'number') amount *= m })
    }
    var attacker = source.getActual()
    if (attacker instanceof ServerPlayer && attacker !== victim) {
      each(attacker, 'strike', function (d) { var m = d.strike(attacker, victim, source, event); if (typeof m === 'number') amount *= m })
    }
    if (amount !== event.getAmount()) {
      if (amount <= 0) { event.setCanceled(true); return }
      event.setAmount(amount)
    }
  }))

  NativeEvents.onEvent(DamagePost, guarded('after damage', function (event) {
    if (event.getNewDamage() <= 0) return
    var hurt = event.getEntity(), source = event.getSource(), attacker = source.getActual()
    if (attacker instanceof ServerPlayer && attacker !== hurt && hurt.isAlive() && !S.isBoss(hurt)) {
      each(attacker, 'struck', function (d) { d.struck(attacker, hurt, source, event) })
    }
    if (hurt instanceof ServerPlayer && attacker instanceof LivingEntity && attacker !== hurt && attacker.isAlive() && !S.isBoss(attacker)) {
      each(hurt, 'wounded', function (d) { d.wounded(hurt, attacker, source, event) })
    }
  }))

  NativeEvents.onEvent(Death, guarded('kill', function (event) {
    var p = event.getSource().getActual(), slain = event.getEntity()
    if (!(p instanceof ServerPlayer) || slain instanceof Player || S.isBoss(slain)) return
    each(p, 'kill', function (d) { d.kill(p, slain, event) })
  }))

  NativeEvents.onEvent(Drops, guarded('drops', function (event) {
    var p = event.getSource().getActual(), slain = event.getEntity()
    if (!(p instanceof ServerPlayer) || slain instanceof Player || S.isBoss(slain)) return
    each(p, 'drops', function (d) { d.drops(p, slain, event) })
  }))

  NativeEvents.onEvent(XpDrop, guarded('xp', function (event) {
    var p = event.getAttackingPlayer(), slain = event.getEntity()
    if (!(p instanceof ServerPlayer) || S.isBoss(slain)) return
    var m = 1
    each(p, 'xp', function (d) { var x = d.xp(p, slain); if (typeof x === 'number') m *= x })
    if (m !== 1) event.setDroppedExperience(Math.round(event.getDroppedExperience() * m))
  }))

  NativeEvents.onEvent(Knockback, guarded('knockback', function (event) {
    var p = event.getEntity()
    if (!(p instanceof ServerPlayer)) return
    var stop = false
    each(p, 'knockback', function (d) { if (d.knockback(p) === true) stop = true })
    if (stop) event.setCanceled(true)
  }))

  NativeEvents.onEvent(EnderGaze, guarded('ender gaze', function (event) {
    var p = event.getPlayer()
    if (!(p instanceof ServerPlayer)) return
    var stop = false
    each(p, 'enderGaze', function (d) { if (d.enderGaze(p) === true) stop = true })
    if (stop) event.setCanceled(true)
  }))

  NativeEvents.onEvent(UseFinish, guarded('eat', function (event) {
    var p = event.getEntity(), stack = event.getItem()
    if (!(p instanceof ServerPlayer) || stack.get(DataComponentTypes.FOOD) == null) return
    each(p, 'eat', function (d) { d.eat(p, stack) })
  }))

  // Both sides, so the block cracks the player sees match the server.
  NativeEvents.onEvent(BreakSpeed, guarded('break speed', function (event) {
    var p = event.getEntity(), state = event.getState(), speed = event.getNewSpeed()
    each(p, 'breakSpeed', function (d) { var m = d.breakSpeed(p, state); if (typeof m === 'number') speed *= m })
    if (speed !== event.getNewSpeed()) event.setNewSpeed(speed)
  }))

  // Stats, once a second: every stat of every effect, on if worn (and its 'when' holds), off otherwise.
  function applyStats(p) {
    var list = S.worn(p), on = {}
    list.forEach(function (d) {
      if (!d.stats) return
      d.stats.forEach(function (s) {
        var ok = true
        if (s.when) { try { ok = s.when(p) === true } catch (e) { ok = false } }
        if (ok) on[String(s.id)] = true
      })
    })
    Object.keys(S.effects).forEach(function (name) {
      var d = S.effects[name]
      if (!d.stats) return
      d.stats.forEach(function (s) {
        if (s.attribute == null) return
        var inst = p.getAttribute(s.attribute)
        if (inst == null) return
        var present = inst.getModifier(s.id) != null, want = on[String(s.id)] === true
        if (want && !present) inst.addTransientModifier(new AttributeModifier(s.id, s.amount, s.op))
        else if (!want && present) inst.removeModifier(s.id)
      })
    })
    if (p.getHealth() > p.getMaxHealth()) p.setHealth(p.getMaxHealth())
  }

  NativeEvents.onEvent(PlayerTickPost, guarded('player tick', function (event) {
    var p = event.getEntity()
    if (!(p instanceof ServerPlayer)) return
    each(p, 'tick', function (d) { d.tick(p) })
    if (p.tickCount % 20 !== 0) return
    applyStats(p)
    each(p, 'second', function (d) { d.second(p) })
  }))
})()
