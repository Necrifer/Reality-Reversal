// Seeker accessories: the Soul of the Sciences line (Divinity Seeker compat/sciences/ScienceEvents.java, same numbers).
// The debuffs are Theoretical Sciences' own mob effects (ids checked against theoreticalsciences-1.4.2.jar); its
// creatures are the entity types in its namespace. Recipes: server_scripts/recipes/sciences_curios.js.
;(function () {
  var S = global.RRSeeker, TS = 'theoreticalsciences:'
  var Attributes = Java.loadClass('net.minecraft.world.entity.ai.attributes.Attributes')
  var FIRE = S.damageTag('minecraft:is_fire'), PROJECTILE = S.damageTag('minecraft:is_projectile')

  function ts(names) { return names.map(function (n) { return TS + n }) }
  function fromTheSciences(entity) { return entity != null && String(entity.getType()).indexOf(TS) === 0 }

  S.effect('pressure_seal', {refuse: ts(['lithostatic_pressure']),
    tick: function (p) { if (p.getAirSupply() < p.getMaxAirSupply()) p.setAirSupply(p.getMaxAirSupply()) }})
  S.effect('heat_seal', {refuse: ts(['seismic_vertigo']),
    hurt: function (p, source) { return source.is(FIRE) ? 0.70 : 1 }})
  S.effect('refractory', {
    avoid: function (p, source) {
      if (!source.is(FIRE)) return false
      p.clearFire()
      return true
    }})
  S.effect('whipple', {refuse: ts(['fracture']),
    hurt: function (p, source) { return source.is(PROJECTILE) ? 0.85 : 1 }})
  S.effect('spacefarer', {refuse: ts(['spaghettification', 'frame_drag', 'time_dilation', 'vacuum_decay'])})
  S.effect('frontier', {refuse: ts(['radiation_sickness', 'magnetized']),
    stats: [[Attributes.MAX_HEALTH, 2, 'ADD_VALUE']]})
  S.effect('conservation', {stats: [[Attributes.ARMOR, 4, 'ADD_VALUE'], [Attributes.ARMOR_TOUGHNESS, 2, 'ADD_VALUE']]})
  S.effect('orbit', {stats: [[Attributes.MOVEMENT_SPEED, 0.10, 'ADD_MULTIPLIED_BASE'], [Attributes.SAFE_FALL_DISTANCE, 6, 'ADD_VALUE']]})
  S.effect('abstract_ward', {refuse: ts(['contradiction', 'decoherence', 'dimensional_bleed', 'infinite_regress', 'law_flux',
    'limit', 'reality_destabilisation', 'variance', 'information_loss', 'temporal_dissonance', 'rewind', 'mirrored',
    'grey_goo', 'nanite_infection', 'metastasis', 'mirror_plague', 'inflammation', 'dissolution', 'hollowing', 'imperfection'])})
  S.effect('scientia', {
    stats: [[Attributes.MAX_HEALTH, 4, 'ADD_VALUE']],
    refuseIf: function (p, holder, id) {
      return id.indexOf(TS) === 0 && String(holder.value().getCategory().name()) === 'HARMFUL'
    },
    hurt: function (p, source) { return fromTheSciences(source.getActual()) ? 0.85 : 1 },
    strike: function (p, target) { return fromTheSciences(target) ? 1.15 : 1 }
  })
})()
