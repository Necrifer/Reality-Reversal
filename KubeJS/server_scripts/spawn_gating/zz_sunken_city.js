// priority: -100
// Sunken City spawn exception (2026-12-13, see migration/et-sunken-city-20261213/NOTES.md).
// Eternal Tales' Overworld/Nether biomes and structures were moved to the Sunken City dimension (sunken_city:template,
// biomes #sunken_city:has_et_content). There the gate uses #modpack:no_natural_spawn_sunken_city instead of
// #modpack:no_natural_spawn: the same mobs, minus the ET mobs that belong to those biomes (RR_SUNKEN_CITY_ALLOW).
//  - kubejs/data/modpack/neoforge/biome_modifier/rr_no_natural_spawn.json skips the Sunken City biomes, and
//    rr_no_natural_spawn_sunken_city.json strips the Sunken City tag there instead (server start).
//  - _spawn_gate.js checks the Sunken City tag for natural spawns in that dimension.
// Loads last (priority -100) so every per-mod file has filled #modpack:no_natural_spawn first.
// Note: ET mobs whose own spawn check asks for the Nether dimension (profaned_cow) still won't spawn here.
var RR_SUNKEN_CITY_ALLOW = [
  'eternal_tales:butcher', 'eternal_tales:happy_ghost', 'eternal_tales:hell_overseer', 'eternal_tales:melter',
  'eternal_tales:profaned_cow', 'eternal_tales:wisp', // the Nether-type ET biomes
  'eternal_tales:mucunfectio_crab', 'eternal_tales:infected_shrimp', 'eternal_tales:infected_zombie' // spawn on infected (Mucunfectio) blocks only
]

ServerEvents.tags('entity_type', event => {
  var ids = event.get('modpack:no_natural_spawn').getObjectIds()
  var kept = 0
  ids.forEach(id => {
    var s = String(id)
    if (RR_SUNKEN_CITY_ALLOW.indexOf(s) < 0) { event.add('modpack:no_natural_spawn_sunken_city', s); kept++ }
  })
  console.info(`[RR] Sunken City spawn gate: ${kept} of ${ids.size()} gated mobs stay blocked there`)
})
