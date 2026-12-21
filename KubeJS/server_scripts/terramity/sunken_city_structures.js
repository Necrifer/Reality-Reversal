// Terramity structures moved to the Sunken City (2026-12-19, see migration/et-removal-20261219/NOTES.md).
// Replaces the Eternal Tales content that used to fill the dimension. Generated data (ServerEvents.generateData), read
// at world/server start: RESTART after changing it (/reload does not rebuild structures or biome modifiers).
//
// Each of Terramity's 17 jigsaw structures is re-emitted with its "biomes" pointing at a Sunken City tag, so it no
// longer generates in the Overworld or Nether. Pools, sizes and structure sets (spacing/separation) are Terramity's own.
//  - seabed: biome sunken_city:template_plains, projected to the seabed (OCEAN_FLOOR_WG) + offset. Terramity used the
//    sea-surface heightmap (WORLD_SURFACE_WG), which would put them on top of the water here.
//  - cavern: the Nether-type Chthonic structures, biome terramity:scorched_caves (the netherrack cavern layer below
//    about y 11), placed at a random height in [min, max].
// The Church feature (rare surface feature, needs grass below) is moved too and placed on any solid seabed block.
//
// TO KEEP A STRUCTURE IN ITS ORIGINAL DIMENSION: add its id to TM_SUNKEN_KEEP_ORIGINAL, then restart.
// Only new chunks change; chunks generated before keep what they had.
const TM_SUNKEN_KEEP_ORIGINAL = [
  // 'terramity:trial_spire',
]
const TM_SUNKEN_SEABED_TAG = 'sunken_city:has_terramity_seabed'
const TM_SUNKEN_CAVERN_TAG = 'sunken_city:has_terramity_cavern'

// [id, start_pool, size, max_distance_from_center, step, terrain_adaptation, placement]
// placement: ['seabed', offset from the seabed] or ['cavern', min y, max y]
const TM_SUNKEN_STRUCTURES = [
  ['ancient_outcrop', 'ancient_outcrop/start_pool', 6, 40, 'underground_structures', 'bury', ['seabed', -12]],
  ['chthonian_breach', 'chthonian_breach', 1, 40, 'surface_structures', 'none', ['cavern', -50, -10]],
  ['chthonic_cathedral', 'chthonic_cathedral', 1, 40, 'surface_structures', 'none', ['cavern', -50, -10]],
  ['chthonic_dungeon', 'chthonic_dungeon/start_pool', 7, 110, 'surface_structures', 'none', ['cavern', -60, -20]],
  ['court_of_gnomes', 'court_of_gnomes', 1, 40, 'surface_structures', 'beard_thin', ['seabed', -1]],
  ['fairy_fountain', 'fairy_fountain', 1, 40, 'underground_structures', 'bury', ['seabed', -10]],
  ['fire_lookout_tower', 'fire_lookout_tower', 1, 40, 'surface_structures', 'beard_thin', ['seabed', 0]],
  ['infested_laboratory', 'infested_laboratory', 1, 40, 'underground_structures', 'beard_thin', ['seabed', -20]],
  ['mausoleum', 'mausoleum', 1, 30, 'surface_structures', 'beard_thin', ['seabed', 0]],
  ['mudhut', 'mudhut', 1, 40, 'surface_structures', 'beard_thin', ['seabed', -1]],
  ['overgrown_facility', 'overgrown_facility', 1, 40, 'surface_structures', 'beard_thin', ['seabed', 1]],
  ['prismatic_pond', 'prismatic_pond', 1, 20, 'underground_structures', 'bury', ['seabed', -16]],
  ['snow_fort', 'snow_fort', 1, 40, 'surface_structures', 'beard_thin', ['seabed', 0]],
  ['subterranean_shrine', 'subterranean_shrine', 1, 50, 'underground_structures', 'beard_thin', ['seabed', -10]],
  ['suspicious_shrine', 'suspicious_shrine', 1, 40, 'surface_structures', 'beard_thin', ['seabed', 1]],
  ['sword_shrine', 'sword_shrine', 6, 40, 'surface_structures', 'none', ['seabed', 0]],
  ['trial_spire', 'trial_spire', 1, 40, 'surface_structures', 'bury', ['seabed', -5]]
]

if (Platform.isLoaded('terramity')) {
  ServerEvents.generateData('after_mods', event => {
    const tm = id => `terramity:${id}`
    const tagPath = id => { const p = id.split(':'); return `${p[0]}:tags/worldgen/biome/${p[1]}.json` }
    event.json(tagPath(TM_SUNKEN_SEABED_TAG), { replace: true, values: ['sunken_city:template_plains'] })
    event.json(tagPath(TM_SUNKEN_CAVERN_TAG), { replace: true, values: ['terramity:scorched_caves'] })

    let moved = 0
    TM_SUNKEN_STRUCTURES.forEach(row => {
      if (TM_SUNKEN_KEEP_ORIGINAL.indexOf(tm(row[0])) >= 0) return
      const place = row[6]
      const cavern = place[0] === 'cavern'
      const structure = {
        type: 'minecraft:jigsaw',
        start_pool: tm(row[1]),
        size: row[2],
        max_distance_from_center: row[3],
        step: row[4],
        terrain_adaptation: row[5],
        start_height: cavern
          ? { type: 'minecraft:uniform', min_inclusive: { absolute: place[1] }, max_inclusive: { absolute: place[2] } }
          : { absolute: place[1] },
        biomes: '#' + (cavern ? TM_SUNKEN_CAVERN_TAG : TM_SUNKEN_SEABED_TAG),
        use_expansion_hack: false,
        spawn_overrides: {}
      }
      if (!cavern) structure.project_start_to_heightmap = 'OCEAN_FLOOR_WG'
      event.json(`terramity:worldgen/structure/${row[0]}.json`, structure)
      moved++
    })

    // Church: Terramity's feature (rarity 1/2500 per chunk) needed grass below; the seabed is gravel/dirt.
    if (TM_SUNKEN_KEEP_ORIGINAL.indexOf('terramity:church_feature') < 0) {
      event.json('terramity:neoforge/biome_modifier/church_feature_biome_modifier.json', {
        type: 'neoforge:add_features',
        biomes: '#' + TM_SUNKEN_SEABED_TAG,
        features: 'terramity:church_feature',
        step: 'surface_structures'
      })
      event.json('terramity:worldgen/placed_feature/church_feature.json', {
        feature: 'terramity:church_feature',
        placement: [
          { type: 'minecraft:rarity_filter', chance: 2500 },
          { type: 'minecraft:in_square' },
          { type: 'minecraft:heightmap', heightmap: 'OCEAN_FLOOR_WG' },
          { type: 'minecraft:block_predicate_filter', predicate: { type: 'minecraft:solid', offset: [0, -1, 0] } },
          { type: 'minecraft:biome' }
        ]
      })
    }
    console.info(`[RR] Terramity: ${moved} of ${TM_SUNKEN_STRUCTURES.length} structures moved to the Sunken City`)
  })
}
