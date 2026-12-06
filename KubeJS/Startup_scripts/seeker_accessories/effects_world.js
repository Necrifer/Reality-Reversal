// Seeker accessories: the world line, ported from Divinity Seeker with the same numbers.
//   The vanilla Vestiges (Forces of the Depths, Wilds, Nether, End) and the Soul of Horizons: accessory/AccessoryEvents.java
//   The 61 world Vestiges (wood, stone, ice, mineral, biome): accessory/lands/LandVestiges.java + LandTrait + LandEvents
// Effects are never put ON a boss (#c:bosses), as in Divinity Seeker.
;(function () {
  var S = global.RRSeeker
  var Attributes = Java.loadClass('net.minecraft.world.entity.ai.attributes.Attributes')
  var NeoForgeMod = Java.loadClass('net.neoforged.neoforge.common.NeoForgeMod')
  var LightLayer = Java.loadClass('net.minecraft.world.level.LightLayer')
  var Animal = Java.loadClass('net.minecraft.world.entity.animal.Animal')
  var LivingEntity = Java.loadClass('net.minecraft.world.entity.LivingEntity')
  var T = {}
  ;['is_fire', 'is_projectile', 'is_explosion', 'is_fall', 'is_freezing', 'is_drowning', 'is_lightning',
    'witch_resistant_to', 'bypasses_armor', 'bypasses_invulnerability'].forEach(function (t) { T[t] = S.damageTag('minecraft:' + t) })

  // Melee = what touched the victim is the attacker itself (not an arrow or a spell).
  function melee(source, who) { return source.getImmediate() === who }

  // ---- Force of the Depths ----------------------------------------------------------------------
  S.effect('iron_bulwark', {hurt: function (p, source) { return source.is(T.bypasses_armor) ? 1 : 0.9 }})
  S.effect('golden_fortune', {xp: function () { return 1.5 }})
  S.effect('diamond_edge', {strike: function (p, target, source) { return melee(source, p) ? 1.15 : 1 }})
  S.effect('netherite_core', {
    hurt: function (p, source) { return source.is(T.is_fire) ? 0.5 : 1 },
    knockback: function () { return true }})

  // ---- Force of the Wilds -----------------------------------------------------------------------
  S.effect('wanderers_stride', {stats: [[Attributes.MOVEMENT_SPEED, 0.15, 'ADD_MULTIPLIED_BASE']]})
  S.effect('linked_guard', {hurt: function (p, source) { return source.is(T.is_projectile) ? 0.8 : 1 }})
  S.effect('shells_patience', {
    hurt: function (p, source) { return p.isShiftKeyDown() && !source.is(T.bypasses_armor) ? 0.75 : 1 },
    second: function (p) { S.give(p, 'minecraft:water_breathing', 60, 0, true) }})
  S.effect('heartwood_vigour', {stats: [[Attributes.MAX_HEALTH, 4, 'ADD_VALUE']]})

  // ---- Force of the Nether ----------------------------------------------------------------------
  S.effect('cinder_aura', {wounded: function (p, attacker, source) { if (melee(source, attacker)) attacker.igniteForSeconds(4) }})
  S.effect('decays_touch', {struck: function (p, target, source) { if (melee(source, p)) S.give(target, 'minecraft:wither', 60, 1, false, p) }})
  S.effect('barterers_greed', {drops: function (p, slain, event) {
    if (S.random() < 0.25) event.getDrops().add(S.drop(slain, 'minecraft:gold_nugget', 1 + Math.floor(S.random() * 3)))
  }})
  S.effect('tearful_ward', {hurt: function (p, source) { return source.is(T.is_explosion) ? 0.6 : 1 }})

  // ---- Force of the End -------------------------------------------------------------------------
  // Blink Reflex: 15% chance to slip a hit, then 10 seconds' rest (shown as a cooldown on the items that carry it).
  var BLINK_ITEMS = S.order.filter(function (id) { return S.items[id].effects.indexOf('blink_reflex') >= 0 })
  S.effect('blink_reflex', {
    avoid: function (p, source) {
      if (source.is(T.bypasses_invulnerability)) return false
      var cd = p.getCooldowns(), first = Item.of('kubejs:ender_vestige').getItem()
      if (cd.isOnCooldown(first) || S.random() >= 0.15) return false
      BLINK_ITEMS.forEach(function (id) { cd.addCooldown(Item.of('kubejs:' + id).getItem(), 200) })
      var at = 'execute as ' + p.getStringUuid() + ' at @s run '
      p.server.runCommandSilent(at + 'playsound minecraft:entity.enderman.teleport player @a ~ ~ ~ 0.6 1.4')
      p.server.runCommandSilent(at + 'particle minecraft:portal ~ ~1 ~ 0.3 0.6 0.3 0.4 30')
      return true
    },
    enderGaze: function () { return true }})
  S.effect('shell_guard', {refuse: ['minecraft:levitation'], stats: [[Attributes.ARMOR, 4, 'ADD_VALUE']]})
  S.effect('dragons_might', {strike: function () { return 1.1 }})
  S.effect('featherfall', {avoid: function (p, source) {
    return !source.is(T.bypasses_invulnerability) && (source.is(T.is_fall) || S.damageIs(source, ['minecraft:fly_into_wall']))
  }})

  // ---- Soul of Horizons -------------------------------------------------------------------------
  S.effect('horizons_stride', {stats: [[Attributes.MOVEMENT_SPEED, 0.10, 'ADD_MULTIPLIED_BASE'],
    [Attributes.ENTITY_INTERACTION_RANGE, 1, 'ADD_VALUE']]})

  // ---- the world Vestiges (effect land_<type>) ------------------------------------------------------
  // WHEN: conditions about the wearer and where they stand (LandTrait.When).
  function below(p) { return p.level.getBlockState(p.getOnPos()) }
  var When = {
    IN_WATER: function (p) { return p.isInWater() },
    UNDERGROUND: function (p) { var pos = p.blockPosition(); return !p.level.canSeeSky(pos) && pos.getY() < p.level.getSeaLevel() },
    IN_DARK: function (p) {
      var l = p.level, pos = p.blockPosition()
      return l.getBrightness(LightLayer.BLOCK, pos) < 7 && (l.getBrightness(LightLayer.SKY, pos) < 7 || l.isNight())
    },
    SUNLIT: function (p) { return p.level.isDay() && p.level.canSeeSky(p.blockPosition()) },
    ON_ICE: function (p) { var b = below(p); return b.is(S.blockTag('minecraft:ice')) || b.is(S.blockTag('minecraft:snow')) },
    ON_SOUL: function (p) { return below(p).is(S.blockTag('minecraft:soul_speed_blocks')) },
    COLD: function (p) { var pos = p.blockPosition(); return p.level.getBiome(pos).value().coldEnoughToSnow(pos) }
  }
  // HIT: conditions about a blow the wearer strikes (LandTrait.Hit).
  var Hit = {
    IN_DARK: function (p) { return When.IN_DARK(p) },
    IN_WATER: function (p) { return When.IN_WATER(p) },
    VS_ANIMAL: function (p, target) { return target instanceof Animal },
    VS_BURNING: function (p, target) { return target.isOnFire() }
  }

  // Traits -> effect hooks (LandEvents). Each returns a partial def; land() merges them.
  var A = {health: Attributes.MAX_HEALTH}
  var trait = {
    stat: function (attr, amount) { return {stats: [[attr, amount, 'ADD_VALUE']]} },
    statMul: function (attr, amount) { return {stats: [[attr, amount, 'ADD_MULTIPLIED_BASE']]} },
    statWhen: function (when, attr, amount) { return {stats: [[attr, amount, 'ADD_MULTIPLIED_BASE', When[when]]]} },
    // Kept on quietly while 'when' holds; Night Vision is renewed long before it would flicker.
    buff: function (when, effect) {
      var ticks = effect === 'minecraft:night_vision' ? 260 : 60
      return {second: function (p) { if (when === 'ALWAYS' || When[when](p)) S.give(p, effect, ticks, 0, true) }}
    },
    refuse: function (effect) { return {refuse: [effect]} },
    // tags: ['#minecraft:is_fire'] or exact types ['minecraft:cactus']; multiplier 0 = no damage at all.
    resist: function (kinds, multiplier) {
      var tags = kinds.filter(function (k) { return k.charAt(0) === '#' }).map(function (k) { return S.damageTag(k.slice(1)) })
      var types = kinds.filter(function (k) { return k.charAt(0) !== '#' })
      return {hurt: function (p, source) {
        var match = tags.some(function (t) { return source.is(t) }) || (types.length > 0 && S.damageIs(source, types))
        return match ? multiplier : 1
      }}
    },
    inflict: function (effect, ticks, amp, chance) {
      return {struck: function (p, target) { if (S.random() < chance) S.give(target, effect, ticks, amp, false, p) }}
    },
    retaliate: function (effect, ticks, amp, chance) {
      return {wounded: function (p, attacker) { if (S.random() < chance) S.give(attacker, effect, ticks, amp, false, p) }}
    },
    thorns: function (amount, chance) {
      return {wounded: function (p, attacker, source) {
        if (melee(source, attacker) && S.random() < chance) attacker.attack(p.damageSources().thorns(p), amount)
      }}
    },
    ignite: function (chance, seconds) {
      return {struck: function (p, target) { if (S.random() < chance) target.igniteForSeconds(seconds) }}
    },
    strike: function (hit, multiplier) {
      return {strike: function (p, target) { return target instanceof LivingEntity && Hit[hit](p, target) ? multiplier : 1 }}
    },
    mine: function (tag, multiplier) {
      var key = S.blockTag(tag)
      return {breakSpeed: function (p, state) { return state.is(key) ? multiplier : 1 }}
    },
    killHeal: function (amount, chance) { return {kill: function (p) { if (S.random() < chance) p.heal(amount) }} },
    killDrop: function (item, chance, min, max) {
      return {drops: function (p, slain, event) {
        if (S.random() < chance) event.getDrops().add(S.drop(slain, item, min + Math.floor(S.random() * (max - min + 1))))
      }}
    },
    killBuff: function (effect, ticks, amp) { return {kill: function (p) { S.give(p, effect, ticks, amp) }} },
    food: function (hunger, saturation) { return {eat: function (p) { p.getFoodData().eat(hunger, saturation) }} },
    xp: function (multiplier) { return {xp: function () { return multiplier }} }
  }
  // land(type, partial, partial...): one effect from its traits (stats are joined; two hooks of one kind are chained).
  function land(type) {
    var def = {}
    for (var i = 1; i < arguments.length; i++) {
      var part = arguments[i]
      Object.keys(part).forEach(function (k) {
        if (k === 'stats' || k === 'refuse') def[k] = (def[k] || []).concat(part[k])
        else if (def[k]) {
          var a = def[k], b = part[k]
          def[k] = function (x, y, z, w) {
            var ra = a(x, y, z, w), rb = b(x, y, z, w)
            return typeof ra === 'number' && typeof rb === 'number' ? ra * rb : rb
          }
        } else def[k] = part[k]
      })
    }
    S.effect('land_' + type, def)
  }
  var t = trait, M = 'minecraft:'

  // Force of the Timberlands
  land('oak', t.food(2, 0.3))
  land('spruce', t.mine(M + 'logs', 1.4))
  land('birch', t.stat(Attributes.LUCK, 1.0))
  land('jungle', t.stat(Attributes.BLOCK_INTERACTION_RANGE, 1.0))
  land('acacia', t.stat(Attributes.KNOCKBACK_RESISTANCE, 0.1))
  land('dark_oak', t.strike('IN_DARK', 1.15))
  land('mangrove', t.statMul(NeoForgeMod.SWIM_SPEED, 0.2))
  land('cherry', t.killHeal(2.0, 0.25))
  land('bamboo', t.stat(Attributes.STEP_HEIGHT, 0.5))
  land('crimson', t.inflict(M + 'weakness', 60, 0, 0.2))
  land('warped', t.refuse(M + 'nausea'))
  // Force of Stone
  land('stone', t.mine(M + 'base_stone_overworld', 1.25))
  land('granite', t.mine('c:ores', 1.3))
  land('diorite', t.refuse(M + 'blindness'))
  land('andesite', t.resist(['#minecraft:is_projectile'], 0.85))
  land('deepslate', t.mine(M + 'deepslate_ore_replaceables', 1.6))
  land('tuff', t.stat(Attributes.KNOCKBACK_RESISTANCE, 0.15))
  land('calcite', t.killDrop(M + 'bone_meal', 0.25, 1, 3))
  land('dripstone', t.resist([M + 'stalagmite', M + 'falling_stalactite'], 0), t.thorns(2.0, 0.2))
  land('sandstone', t.resist([M + 'in_wall'], 0))
  land('red_sandstone', t.resist([M + 'cactus', M + 'sweet_berry_bush'], 0))
  land('mud', t.inflict(M + 'slowness', 40, 0, 0.25))
  land('obsidian', t.resist(['#minecraft:is_explosion'], 0.6))
  land('lush_caves', t.buff('UNDERGROUND', M + 'regeneration'))
  land('deep_dark', t.refuse(M + 'darkness'))
  // Force of Frost
  land('snow', t.resist(['#minecraft:is_freezing'], 0))
  land('ice', t.statWhen('ON_ICE', Attributes.MOVEMENT_SPEED, 0.15))
  land('packed_ice', t.inflict(M + 'slowness', 60, 1, 0.15))
  land('blue_ice', t.retaliate(M + 'slowness', 60, 1, 0.25))
  land('powder_snow', t.buff('COLD', M + 'speed'))
  land('snowy_plains', t.killBuff(M + 'speed', 100, 0))
  land('peaks', t.resist(['#minecraft:is_fall'], 0.6), t.stat(Attributes.SAFE_FALL_DISTANCE, 2.0))
  // Force of the Seas
  land('prismarine', t.refuse(M + 'mining_fatigue'))
  land('ocean', t.buff('IN_WATER', M + 'conduit_power'))
  land('warm_ocean', t.strike('IN_WATER', 1.2))
  land('shore', t.resist(['#minecraft:is_drowning'], 0))
  // Force of the Depths
  land('coal', t.ignite(0.15, 3))
  land('copper', t.resist(['#minecraft:is_lightning'], 0))
  land('redstone', t.buff('ALWAYS', M + 'haste'))
  land('lapis', t.xp(1.25))
  land('emerald', t.killDrop(M + 'emerald', 0.05, 1, 1))
  land('amethyst', t.resist(['#minecraft:witch_resistant_to'], 0.75))
  // Force of the Wilds
  land('plains', t.statWhen('SUNLIT', Attributes.MOVEMENT_SPEED, 0.08))
  land('forest', t.refuse(M + 'poison'))
  land('dark_forest', t.buff('IN_DARK', M + 'night_vision'))
  land('taiga', t.strike('VS_ANIMAL', 1.25))
  land('savanna', t.stat(Attributes.JUMP_STRENGTH, 0.08))
  land('jungle_canopy', t.inflict(M + 'poison', 60, 0, 0.2))
  land('swamp', t.retaliate(M + 'poison', 60, 0, 0.25))
  land('mushroom_fields', t.refuse(M + 'hunger'), t.food(1, 0.0))
  land('desert', t.resist(['#minecraft:is_fire'], 0.8))
  land('badlands', t.killDrop(M + 'gold_nugget', 0.2, 1, 4))
  // Force of the Nether
  land('netherrack', t.mine(M + 'base_stone_nether', 1.3))
  land('blackstone', t.strike('VS_BURNING', 1.15))
  land('basalt', t.resist([M + 'hot_floor', M + 'campfire'], 0))
  land('quartz', t.killDrop(M + 'quartz', 0.2, 1, 2))
  land('nether_wastes', t.statMul(Attributes.BURNING_TIME, -0.5))
  land('soul_sand_valley', t.statWhen('ON_SOUL', Attributes.MOVEMENT_SPEED, 0.3))
  // Force of the End
  land('end_stone', t.statMul(Attributes.GRAVITY, -0.15))
  land('purpur', t.retaliate(M + 'levitation', 40, 0, 0.2))
  land('end_highlands', t.stat(Attributes.SAFE_FALL_DISTANCE, 4.0))
})()
