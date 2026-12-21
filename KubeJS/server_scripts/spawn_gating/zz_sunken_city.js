// priority: -100
// Sunken City spawn exception (2026-12-13; Eternal Tales entries removed 2026-12-19, see migration/et-removal-20261219/NOTES.md).
// In the Sunken City (sunken_city:template, biomes #sunken_city:has_et_content = template_plains + terramity:scorched_caves)
// the gate uses #modpack:no_natural_spawn_sunken_city instead of #modpack:no_natural_spawn: the same mobs, minus the
// ids in RR_SUNKEN_CITY_ALLOW (mobs allowed to spawn naturally there only).
//  - kubejs/data/modpack/neoforge/biome_modifier/rr_no_natural_spawn.json skips the Sunken City biomes, and
//    rr_no_natural_spawn_sunken_city.json strips the Sunken City tag there instead (server start).
//  - _spawn_gate.js checks the Sunken City tag for natural spawns in that dimension.
// Loads last (priority -100) so every per-mod file has filled #modpack:no_natural_spawn first.
// Empty since Eternal Tales was removed: add gated mob ids here to let them spawn in Sunken City, then restart.
var RR_SUNKEN_CITY_ALLOW = [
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
