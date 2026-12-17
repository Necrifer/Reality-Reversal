// Eternal Tales worldgen relocation and fixes (2026-12-12, relocation 2026-12-13; see
// migration/eternal-tales-20261212/CHANGES.md and migration/et-sunken-city-20261213/NOTES.md).
// Everything here is generated data (ServerEvents.generateData) and is read at world/server start:
// RESTART after changing it (/reload does not rebuild structures or biome modifiers).
//
// ET content that ET puts in the Overworld, Nether and End is moved to the Sunken City dimension (sunken_city:template,
// biome tag #sunken_city:has_et_content, defined in global_packs/required_data/sunken_city_dim). ET's own biomes
// (Mucunfectio, Geobstractsite, Bleeding Caverns, ...) are generated there by that datapack; rr_compat stops ET
// injecting them into the Overworld/Nether.
// 1. Jigsaw structures (/locate-able): each Overworld/Nether/End structure is re-emitted with "biomes" pointing at
//    #sunken_city:has_et_content.
// 2. Feature "structures" (NBT templates placed as features, not /locate-able): ET's own biome modifier for each one
//    (eternal_tales:<feature>_biome_modifier) is overridden to target #sunken_city:has_et_content.
// 3. Ores: same for ET's Overworld/Nether/End ore modifiers (ET_RELOCATED_ORES). Sunken City is stone with no deepslate
//    and no end stone, so cobalt and silver get an extra stone target (ET_ORE_STONE_TARGETS).
// 4. Decorative stone/soil blobs also generate in Sunken City (ET's own modifiers widened; they stay in the Overworld).
// 5. ET biomes are taken out of the vanilla has_structure biome tags (no fortresses/bastions/shipwrecks in Sunken City).
// 6. Fixes: ET's limestone / karst_stone / basalt_ore blobs used "neoforge:any" (every biome of every dimension, other
//    mods' dimensions included). The two Ultimate-World-only structure features also used "neoforge:any".
//
// Structures inside ET's own dimensions are kept there. Set ET_GATE_DIMENSION_JIGSAWS = true to block the
// ET-dimension jigsaws (boss temples, interdimensional structures) entirely.
//
// TO KEEP A STRUCTURE IN ITS ORIGINAL VANILLA DIMENSION instead of moving it: add its id below, then restart. Jigsaw ids
// are the /locate ids (eternal_tales:vivid_maze); feature ids are the placed-feature ids in ET_GATED_FEATURES.
const ET_STRUCTURE_ALLOW = [ // stays in the vanilla dimension
  // 'eternal_tales:vivid_maze',
  // 'eternal_tales:martyr_pyramid',
  // 'eternal_tales:skill_stone_str_digging_feature',
]
const ET_GATE_DIMENSION_JIGSAWS = false
const ET_RELOCATE_BIOMES = '#sunken_city:has_et_content'

// [id, placed in Overworld/Nether/End?, step, terrain_adaptation, start_height (absolute or [min,max]), heightmap|null]
// All other fields are identical across ET's 38 structures (start_pool = id, size 1, max distance 64, no overrides).
const ET_JIGSAWS = [
  ['abyssaliels_arena', false, 'underground_structures', 'bury', [0, 128], null],
  ['amber_portal', false, 'surface_structures', 'none', [0, 128], null],
  ['arahulum_temple', true, 'surface_structures', 'beard_box', 0, 'WORLD_SURFACE_WG'],
  ['arla_temple', false, 'surface_structures', 'beard_thin', 0, 'WORLD_SURFACE_WG'],
  ['comets_flee_infested_ruins', false, 'surface_structures', 'beard_box', 0, 'WORLD_SURFACE_WG'],
  ['comets_interdimensional_structure', false, 'surface_structures', 'beard_box', 0, 'WORLD_SURFACE_WG'],
  ['comets_portal_structure', true, 'surface_structures', 'none', [80, 128], null],
  ['eden_dark_island', false, 'surface_structures', 'beard_thin', 0, 'WORLD_SURFACE_WG'],
  ['eden_sjinn_cage', false, 'surface_structures', 'beard_thin', 0, 'WORLD_SURFACE_WG'],
  ['eden_volcano', false, 'surface_structures', 'beard_thin', 0, 'MOTION_BLOCKING'],
  ['end_interdimensional_structure', true, 'surface_structures', 'beard_box', 0, 'WORLD_SURFACE_WG'],
  ['enicrih_temple', false, 'surface_structures', 'beard_thin', 0, 'WORLD_SURFACE_WG'],
  ['flying_island_comets_snowflake', false, 'surface_structures', 'none', [100, 200], null],
  ['gardens_of_eden_interdimensional_structure', false, 'surface_structures', 'beard_box', 0, 'WORLD_SURFACE_WG'],
  ['ghost_tower', false, 'surface_structures', 'beard_box', 0, 'WORLD_SURFACE_WG'],
  ['gulibeg_temple', false, 'surface_structures', 'beard_thin', 0, 'WORLD_SURFACE_WG'],
  ['haciru_temple', false, 'surface_structures', 'beard_thin', 0, 'WORLD_SURFACE_WG'],
  ['hirots_temple', false, 'surface_structures', 'beard_thin', 0, 'WORLD_SURFACE_WG'],
  ['ikkorh_temple', false, 'surface_structures', 'beard_thin', 0, 'WORLD_SURFACE_WG'],
  ['infected_shipwreck', true, 'underground_structures', 'beard_thin', 0, 'MOTION_BLOCKING'],
  ['khogachi_nest', false, 'surface_structures', 'beard_thin', 0, 'WORLD_SURFACE_WG'],
  ['kingdom_of_amber_interdimensional_structure', false, 'surface_structures', 'beard_box', 0, 'WORLD_SURFACE_WG'],
  ['lands_of_karvat_interdimensional_structure', false, 'surface_structures', 'beard_thin', 0, 'WORLD_SURFACE_WG'],
  ['martyr_pyramid', true, 'surface_structures', 'beard_thin', 0, 'WORLD_SURFACE_WG'],
  ['nether_interdimensional_structure', true, 'underground_decoration', 'beard_box', 0, 'OCEAN_FLOOR'],
  ['nether_spawner_big_infern', true, 'underground_structures', 'none', [0, 128], null],
  ['nyetet_fallen_tower', false, 'surface_structures', 'beard_box', 0, 'WORLD_SURFACE_WG'],
  ['overworld_interdimensional_structure', true, 'surface_structures', 'beard_box', 0, 'WORLD_SURFACE_WG'],
  ['purgatorium_interdimensional_structure', false, 'surface_structures', 'beard_thin', 0, 'WORLD_SURFACE_WG'],
  ['purgatorium_nightingale_portal', false, 'surface_structures', 'beard_thin', 0, 'WORLD_SURFACE_WG'],
  ['purgatorium_wolf_skeleton', false, 'underground_structures', 'bury', [-64, 30], null],
  ['rayana_interdimensional_structure', false, 'surface_structures', 'beard_box', 0, 'WORLD_SURFACE_WG'],
  ['scary_calvary', false, 'surface_structures', 'beard_box', 0, 'WORLD_SURFACE_WG'],
  ['unahzaal_interdimensional_structure', false, 'raw_generation', 'none', 0, 'OCEAN_FLOOR'],
  ['vivid_maze', true, 'surface_structures', 'beard_box', 0, 'WORLD_SURFACE_WG'],
  ['volcanech_interdimensional_structure', false, 'underground_decoration', 'beard_box', 0, 'OCEAN_FLOOR'],
  ['yasiden_house_1', false, 'surface_structures', 'beard_thin', 0, 'WORLD_SURFACE_WG'],
  ['yasiden_house_2', false, 'surface_structures', 'beard_thin', 0, 'WORLD_SURFACE_WG']
]

// Placed features (eternal_tales:<id>) that place NBT structures/dungeons/skill stones/portals/spawners/flying islands
// in Overworld, Nether and End biomes; all of them are moved to Sunken City. Not listed (left where ET puts them): pure
// decoration (berry bushes, flowering trees, ferbalic flowers, mucunfectio rocks, geobstractsite crystal, nettle, sculk
// jaw) and the Ultimate-World-only features. The ruby geode moves with the ores (ET_RELOCATED_ORES).
const ET_GATED_FEATURES = {
  overworld: [
    'abandoned_1_feature', 'abandoned_22_feature', 'abandoned_cave_feature', 'abandones_house_feature',
    'archaeology_skill_stone_deep_dark_feature', 'archaeology_skill_stone_flying_islands_feature',
    'archaeology_skill_stone_mucunfectio_feature', 'archery_skill_stone_overworld', 'arkemer_lock_ether_structure',
    'bank_feature', 'bar_structure_feature', 'bard_tent_feature', 'brimstone_temple_feature', 'cane_1_feature',
    'cane_2_feature', 'cane_3_feature', 'catching_skill_stone_overworld_feature', 'cave_dungeon_1_feature',
    'cave_dungeon_2_feature', 'cave_dungeon_3_feature', 'chocolate_house_feature', 'cloud_chest_feature',
    'cloud_islandiandg_feature', 'cloud_islnd_diamonds_feature', 'collector_house_feature',
    'deep_dark_sculk_trail_ruins', 'floating_island_basalt_feature', 'floating_island_crimson_feature',
    'floating_island_portal_nether_feature', 'floating_island_soul_feature', 'floating_island_warped_feature',
    'flying_island_biome_badlands_feature', 'flying_island_biome_brimstone_feature',
    'flying_island_biome_cherry_grove_feature', 'flying_island_biome_desert_feature',
    'flying_island_biome_hyacinthum_feature', 'flying_island_biome_jungle_feature',
    'flying_island_biome_mangrobe_swamp_feature', 'flying_island_biome_mucunfectio_feature',
    'flying_island_biome_mushroom_feature', 'flying_island_biome_snowy_feature', 'flying_island_geode_amethyst_feature',
    'flying_island_geode_ruby_feature', 'flying_island_ore_vein_chlorine_feature', 'flying_island_ore_vein_copper_feature',
    'flying_island_ore_vein_gold_feature', 'flying_island_ore_vein_iron_feature', 'flying_islang_biome_sculk_feature',
    'forester_home_feature', 'gold_coon_str_feature', 'ice_strange_feature', 'infected_dungeon_2_feature',
    'infected_dungeon_3_feature', 'infected_dungeon_feature', 'oaz_feature', 'obsidian_post_feature',
    'planetoid_ores_feature', 'present_red_str_feature', 'present_str_blue_feature', 'present_str_green_feature',
    'present_str_orange_feature', 'present_str_pink_feature', 'present_strange_feature', 'rayana_portal_feature',
    'rune_stone_desert_str_feature', 'rune_stone_mesa_str_feature', 'rune_stone_sculk_str_feature',
    'rune_stone_str_feature', 'skill_stone_sorcery_str_cold_feature', 'skill_stone_sorcery_str_desert_feature',
    'skill_stone_sorcery_str_sculk_feature', 'skill_stone_str_digging_feature', 'skill_stone_str_fishing_feature',
    'skill_stone_str_growing_feature', 'skill_stone_str_sorcery_feature', 'skill_stone_str_speech_feature',
    'slaying_skill_stone_overworld_feature', 'snow_dungeon_feature', 'spring_spawn_feature', 'squindine_spawn_feature',
    'strange_garden_feature', 'strange_post_unahzaal_feature', 'tarantula_spawner_feature',
    'trail_ruins_flying_islands_feature', 'trail_ruins_mucunfectio_feature', 'trophy_trader_house_feature',
    'unahzaal_post_acid_feature', 'unahzaal_post_book_feature', 'unahzaal_post_crystal_feature', 'vivid_kettle_feature'
  ],
  nether: [
    'archaeology_skill_stone_nether_feature', 'archery_skill_stone_nether', 'bleedwood_garden_feature',
    'catching_skill_stone_nether_feature', 'destroyed_portal_feature', 'hellish_dungeon_feature',
    'nether_cactus_garden_feature', 'nether_garden_feature', 'nether_shrine_feature', 'nether_spawner_butcher_feature',
    'nether_spawner_infern_feature', 'nether_spawner_melter_feature', 'nether_strange_str_feature',
    'piglins_clocktower_feature', 'purgatorium_portal_et_feature', 'rune_stone_nether_str_feature',
    'rune_stone_warped_str_feature', 'skill_stone_digging_str_nether_feature', 'skill_stone_fishing_str_nether_feature',
    'skill_stone_fishing_str_warped_feature', 'skill_stone_growing_str_nether_feature',
    'skill_stone_sorcery_str_nether_feature', 'slaying_skill_stone_nether_feature', 'trail_ruins_nether_feature'
  ],
  end: [
    'ancient_chorus_feature', 'archaeology_skill_stone_end_feature', 'archery_skill_stone_end', 'big_enchanted_island',
    'eden_portal_end_feature', 'enchanced_island_middle_feature', 'enchanced_island_small_feature', 'end_et_base_feature',
    'end_et_fat_tower_feature', 'end_et_stranger_feature', 'end_et_tower_feature', 'end_shrine_str_feature',
    'flying_island_end_silver_feature', 'phantom_spawner_feature', 'rune_stone_end_str_feature',
    'skill_stone_digging_str_arahulum_feature', 'skill_stone_digging_str_end_feature',
    'skill_stone_sorcery_str_end_feature', 'slaying_skill_stone_end_feature', 'trail_ruins_end_feature'
  ]
}

// Generation step of each feature in ET_GATED_FEATURES (from ET's biome modifiers); anything not listed is
// surface_structures.
const ET_FEATURE_STEPS = {
  raw_generation: [
    'archaeology_skill_stone_end_feature', 'archaeology_skill_stone_flying_islands_feature',
    'arkemer_lock_ether_structure', 'big_enchanted_island', 'cloud_chest_feature', 'cloud_islandiandg_feature',
    'cloud_islnd_diamonds_feature', 'enchanced_island_middle_feature', 'enchanced_island_small_feature',
    'end_shrine_str_feature', 'floating_island_basalt_feature', 'floating_island_crimson_feature',
    'floating_island_portal_nether_feature', 'floating_island_soul_feature', 'floating_island_warped_feature',
    'flying_island_biome_badlands_feature', 'flying_island_biome_brimstone_feature',
    'flying_island_biome_cherry_grove_feature', 'flying_island_biome_desert_feature',
    'flying_island_biome_hyacinthum_feature', 'flying_island_biome_jungle_feature',
    'flying_island_biome_mangrobe_swamp_feature', 'flying_island_biome_mucunfectio_feature',
    'flying_island_biome_mushroom_feature', 'flying_island_biome_snowy_feature', 'flying_island_end_silver_feature',
    'flying_island_geode_amethyst_feature', 'flying_island_geode_ruby_feature',
    'flying_island_ore_vein_chlorine_feature', 'flying_island_ore_vein_copper_feature',
    'flying_island_ore_vein_gold_feature', 'flying_island_ore_vein_iron_feature',
    'flying_islang_biome_sculk_feature', 'gold_coon_str_feature', 'nether_shrine_feature', 'phantom_spawner_feature',
    'planetoid_ores_feature', 'rune_stone_end_str_feature', 'skill_stone_digging_str_arahulum_feature',
    'skill_stone_sorcery_str_cold_feature', 'skill_stone_sorcery_str_desert_feature',
    'skill_stone_sorcery_str_end_feature', 'skill_stone_str_sorcery_feature', 'strange_post_unahzaal_feature',
    'trail_ruins_flying_islands_feature', 'unahzaal_post_acid_feature', 'unahzaal_post_book_feature',
    'unahzaal_post_crystal_feature'
  ],
  underground_structures: [
    'abandoned_cave_feature', 'archaeology_skill_stone_deep_dark_feature', 'archaeology_skill_stone_nether_feature',
    'archery_skill_stone_nether', 'bleedwood_garden_feature', 'brimstone_temple_feature',
    'catching_skill_stone_nether_feature', 'cave_dungeon_1_feature', 'cave_dungeon_2_feature',
    'cave_dungeon_3_feature', 'deep_dark_sculk_trail_ruins', 'destroyed_portal_feature', 'hellish_dungeon_feature',
    'nether_cactus_garden_feature', 'nether_garden_feature', 'nether_spawner_infern_feature',
    'nether_strange_str_feature', 'piglins_clocktower_feature', 'purgatorium_portal_et_feature',
    'rune_stone_nether_str_feature', 'rune_stone_sculk_str_feature', 'rune_stone_warped_str_feature',
    'skill_stone_digging_str_end_feature', 'skill_stone_digging_str_nether_feature',
    'skill_stone_fishing_str_warped_feature', 'skill_stone_growing_str_nether_feature',
    'skill_stone_sorcery_str_nether_feature', 'skill_stone_str_digging_feature',
    'slaying_skill_stone_nether_feature', 'tarantula_spawner_feature', 'trail_ruins_mucunfectio_feature',
    'trail_ruins_nether_feature'
  ]
}
// Underwater placement in Sunken City (sea level 100; the theme is a drowned world). Each moved feature structure gets a
// new placed feature built from its group and ET's own rarity (1 in N chunks):
//  surface:     on the seabed (water at the spot, solid block below); ET's "grass/sand below" checks are dropped.
//  sky:         floating islands/shrines sit in open water instead: y 45-85, 8-60 above the seabed, water at the spot
//               and 10 blocks up.
//  underground: below the ground as before, capped at y 90 so none end up inside hills above sea level.
// Structures kept in their vanilla dimension (ET_STRUCTURE_ALLOW) keep ET's placement.
const ET_SEA_PLACEMENT = {
  surface: {
    abandoned_1_feature: 2000, abandoned_22_feature: 2000, abandones_house_feature: 2000,
    ancient_chorus_feature: 10000, archaeology_skill_stone_mucunfectio_feature: 500, archery_skill_stone_end: 500,
    archery_skill_stone_overworld: 2000, bank_feature: 2000, bar_structure_feature: 2000, bard_tent_feature: 2000,
    cane_1_feature: 100, cane_2_feature: 100, cane_3_feature: 100, catching_skill_stone_overworld_feature: 500,
    chocolate_house_feature: 500, collector_house_feature: 400, eden_portal_end_feature: 100,
    end_et_base_feature: 1000, end_et_fat_tower_feature: 2000, end_et_stranger_feature: 10000,
    end_et_tower_feature: 1000, forester_home_feature: 2000, ice_strange_feature: 10000,
    infected_dungeon_2_feature: 33, infected_dungeon_3_feature: 33, infected_dungeon_feature: 10,
    nether_spawner_butcher_feature: 100, nether_spawner_melter_feature: 100, oaz_feature: 667,
    obsidian_post_feature: 10000, present_red_str_feature: 1667, present_str_blue_feature: 1667,
    present_str_green_feature: 1667, present_str_orange_feature: 1667, present_str_pink_feature: 1667,
    present_strange_feature: 10000, rayana_portal_feature: 200, rune_stone_desert_str_feature: 400,
    rune_stone_mesa_str_feature: 400, rune_stone_str_feature: 400, skill_stone_fishing_str_nether_feature: 500,
    skill_stone_sorcery_str_sculk_feature: 1333, skill_stone_str_fishing_feature: 500,
    skill_stone_str_growing_feature: 500, skill_stone_str_speech_feature: 500, slaying_skill_stone_end_feature: 500,
    slaying_skill_stone_overworld_feature: 2000, snow_dungeon_feature: 400, spring_spawn_feature: 667,
    squindine_spawn_feature: 10000, strange_garden_feature: 10000, trail_ruins_end_feature: 1000,
    trophy_trader_house_feature: 2000, vivid_kettle_feature: 1000000
  },
  sky: {
    archaeology_skill_stone_end_feature: 500, archaeology_skill_stone_flying_islands_feature: 2000,
    arkemer_lock_ether_structure: 1000, big_enchanted_island: 2000, cloud_chest_feature: 1000,
    cloud_islandiandg_feature: 1000, cloud_islnd_diamonds_feature: 20000, enchanced_island_middle_feature: 1000,
    enchanced_island_small_feature: 500, end_shrine_str_feature: 1000000, floating_island_basalt_feature: 10000,
    floating_island_crimson_feature: 10000, floating_island_portal_nether_feature: 50000,
    floating_island_soul_feature: 10000, floating_island_warped_feature: 10000,
    flying_island_biome_badlands_feature: 833, flying_island_biome_brimstone_feature: 1429,
    flying_island_biome_cherry_grove_feature: 500, flying_island_biome_desert_feature: 833,
    flying_island_biome_hyacinthum_feature: 3333, flying_island_biome_jungle_feature: 833,
    flying_island_biome_mangrobe_swamp_feature: 833, flying_island_biome_mucunfectio_feature: 833,
    flying_island_biome_mushroom_feature: 833, flying_island_biome_snowy_feature: 833,
    flying_island_end_silver_feature: 833, flying_island_geode_amethyst_feature: 3571,
    flying_island_geode_ruby_feature: 4000, flying_island_ore_vein_chlorine_feature: 3333,
    flying_island_ore_vein_copper_feature: 3333, flying_island_ore_vein_gold_feature: 3333,
    flying_island_ore_vein_iron_feature: 3448, flying_islang_biome_sculk_feature: 833,
    gold_coon_str_feature: 1000000, nether_shrine_feature: 1000000, phantom_spawner_feature: 1000,
    planetoid_ores_feature: 4000, rune_stone_end_str_feature: 1333, skill_stone_digging_str_arahulum_feature: 27,
    skill_stone_sorcery_str_cold_feature: 1333, skill_stone_sorcery_str_desert_feature: 1333,
    skill_stone_sorcery_str_end_feature: 1333, skill_stone_str_sorcery_feature: 1333,
    strange_post_unahzaal_feature: 20000, trail_ruins_flying_islands_feature: 2000, unahzaal_post_acid_feature: 1000,
    unahzaal_post_book_feature: 1000, unahzaal_post_crystal_feature: 1000
  },
  underground: {
    abandoned_cave_feature: 100, archaeology_skill_stone_deep_dark_feature: 13,
    archaeology_skill_stone_nether_feature: 100, archery_skill_stone_nether: 500, bleedwood_garden_feature: 100,
    brimstone_temple_feature: 10, catching_skill_stone_nether_feature: 500, cave_dungeon_1_feature: 13,
    cave_dungeon_2_feature: 27, cave_dungeon_3_feature: 27, deep_dark_sculk_trail_ruins: 10,
    destroyed_portal_feature: 1000, hellish_dungeon_feature: 100, nether_cactus_garden_feature: 100,
    nether_garden_feature: 1000, nether_spawner_infern_feature: 100, nether_strange_str_feature: 1000000,
    piglins_clocktower_feature: 500, purgatorium_portal_et_feature: 100, rune_stone_nether_str_feature: 10,
    rune_stone_sculk_str_feature: 10, rune_stone_warped_str_feature: 10, skill_stone_digging_str_end_feature: 27,
    skill_stone_digging_str_nether_feature: 27, skill_stone_fishing_str_warped_feature: 500,
    skill_stone_growing_str_nether_feature: 500, skill_stone_sorcery_str_nether_feature: 1333,
    skill_stone_str_digging_feature: 27, slaying_skill_stone_nether_feature: 500, tarantula_spawner_feature: 10,
    trail_ruins_mucunfectio_feature: 1, trail_ruins_nether_feature: 100
  }
}
const ET_SEA_MAX_Y = 85 // highest y for open-water and jigsaw placements
// Sunken City has a Nether-style cavern band from y -96 to 32 (lava below -54). Features that ET placed in the Nether
// (ET_GATED_FEATURES.nether) go there instead of the sea: floating ones in open cavern air, the rest on cavern floors.
const ET_CAVERN_Y = [-50, 20]
const ET_CAVERN_JIGSAWS = ['nether_interdimensional_structure', 'nether_spawner_big_infern']
// Kept on dry land (above sea level) instead of the sea; the Ether Arkemer Lock pastes a 48x27x48 base around the
// player, which must not be underwater.
const ET_LAND_FEATURES = ['arkemer_lock_ether_structure']
// Blazing Wastes crystalized glowstone (ET: count_on_every_layer 40 each, which filled every cavern and structure room).
// [feature, layers count, rarity 1-in-N (1 = every time), step]. Pillars/rocks run in local_modifications, before
// structures are placed (surface_structures), so structures overwrite them instead of having them grow inside.
const ET_GLOWSTONE_FEATURES = [
  ['crystalized_glowstone_column', 2, 1, 'local_modifications'],
  ['crystalized_glowstone_rock', 1, 4, 'local_modifications'],
  ['crystalized_glowstone_feature', 4, 1, 'vegetal_decoration']
]
const ET_GLOWSTONE_CLUSTER_TRIES = 16 // crystalized_glowstone_feature random_patch tries (ET: 50)
// Ore placed features moved to Sunken City whose height range missed its stone layer (y 32 up to the seabed):
// [placed feature, count, min y, max y].
const ET_ORE_HEIGHTS = [
  ['deepslate_cobalt_ore', 10, 32, 100], ['chlorine_ore', 18, 32, 110], ['quinine_ore', 24, 32, 80], ['silver_ore', 10, 32, 120]
]

// ET ore placed features moved from the Overworld/Nether/End to Sunken City: [feature, step].
const ET_RELOCATED_ORES = [
  ['deepslate_cobalt_ore', 'underground_ores'], ['chlorine_ore', 'underground_ores'],
  ['deepslate_chlorine_ore', 'underground_ores'], ['quinine_ore', 'underground_ores'],
  ['deepslate_quinine_ore', 'underground_ores'], ['ruby_geode_feature', 'underground_structures'],
  ['silver_ore', 'underground_ores'], ['ancienzyte_ore', 'underground_ores'],
  ['basalt_ancienzyte_ore', 'underground_ores'], ['blackstone_ancienzyte_ore', 'underground_ores']
]
// Extra ore targets so these ores also place in Sunken City's plain stone: [configured feature, original target block,
// size, [[extra target block, ore block], ...]]. Silver keeps its end-stone texture.
const ET_ORE_STONE_TARGETS = [
  ['deepslate_cobalt_ore', [['minecraft:deepslate', 'eternal_tales:deepslate_cobalt_ore'], ['minecraft:stone', 'eternal_tales:cobaltore']], 5],
  ['silver_ore', [['minecraft:end_stone', 'eternal_tales:silver_ore'], ['minecraft:stone', 'eternal_tales:silver_ore']], 7]
]
// Decorative ET stone/soil blobs (Overworld ones) that also generate in Sunken City. ET's own biome modifier for each
// is widened to Overworld + Sunken City (one modifier for both keeps the feature order identical in every biome;
// a separate list in another order caused a "Feature order cycle" crash). limestone/karst_stone get Sunken City
// through #modpack:et_overworld_stone_biomes instead.
const ET_SUNKEN_BLOBS = ['latit', 'pyroxenite', 'salt_block', 'petrified_log', 'brown_clay', 'andesite_dirt',
  'diorite_dirt', 'granite_dirt']
// Vanilla structure biome tags ET adds its biomes to; those biomes are removed from them.
const ET_VANILLA_STRUCTURE_TAGS = ['bastion_remnant', 'buried_treasure', 'mineshaft', 'nether_fortress',
  'ocean_ruin_warm', 'ruined_portal_nether', 'ruined_portal_ocean', 'shipwreck']
const ET_SUNKEN_BIOMES = ['mucunfectio_beach', 'mucunfectio_abyss', 'mucunfectio_cliffs', 'mucunfectio_caves',
  'geobstractsite_biome', 'bleeding_caverns', 'blazing_wastes', 'profaned_forest', 'nether_ferboterum']

// Biomes whose stone the ET stone/ore blobs are meant for. Rayana's stone (rajiit) is a limestone/karst target and
// Volcanech's volcanite/ash are basalt_ore targets; ET's Ultimate World reuses these biomes, so it keeps them too.
const ET_RAYANA_BIOMES = ['daredian_village', 'rayana_cliffs', 'rayana_desert', 'rayana_forest', 'rayana_mesa',
  'rayana_mushroom_fields', 'rayana_reed_grove', 'rayana_tropic_mesa']
const ET_VOLCANECH_BIOMES = ['ancient_battlefields', 'ash_dunes', 'melting_rocks', 'volcanech_rocks', 'volcanech_void']
// [ET biome modifier, feature, step, biome tag it is restricted to]
const ET_BIOME_RESTRICTIONS = [
  ['limestone_biome_modifier', 'limestone', 'underground_ores', '#modpack:et_overworld_stone_biomes'],
  ['karst_stone_biome_modifier', 'karst_stone', 'underground_ores', '#modpack:et_overworld_stone_biomes'],
  ['basalt_ore_biome_modifier', 'basalt_ore', 'underground_ores', '#modpack:et_nether_stone_biomes'],
  ['the_ultimate_two_crafter_structure_biome_modifier', 'the_ultimate_two_crafter_structure', 'surface_structures',
    '#eternal_tales:ultimate_world_biomes'],
  ['interdimensional_structure_ultimate_world_biome_modifier', 'interdimensional_structure_ultimate_world',
    'surface_structures', '#eternal_tales:ultimate_world_biomes']
]

if (Platform.isLoaded('eternal_tales')) {
  ServerEvents.generateData('after_mods', event => {
    const et = id => `eternal_tales:${id}`
    const allowed = id => ET_STRUCTURE_ALLOW.indexOf(et(id)) >= 0
    const biomeTag = (id, values) => {
      const parts = id.split(':')
      event.json(`${parts[0]}:tags/worldgen/biome/${parts[1]}.json`, { replace: true, values: values })
    }

    // 1. jigsaw structures
    biomeTag('modpack:et_gated_structure_biomes', [])
    let jigsaws = 0
    ET_JIGSAWS.forEach(row => {
      const id = row[0]
      if (allowed(id) || !(row[1] || ET_GATE_DIMENSION_JIGSAWS)) return
      // Overworld/Nether/End jigsaws move to Sunken City; ET-dimension ones (only with the flag) are blocked.
      const target = row[1] ? ET_RELOCATE_BIOMES : '#modpack:et_gated_structure_biomes'
      // moved ones go under the sea: seabed heightmap, fixed-height ones capped at ET_SEA_MAX_Y
      const cavern = row[1] && ET_CAVERN_JIGSAWS.indexOf(id) >= 0
      let lo = Array.isArray(row[4]) ? (row[1] ? Math.min(row[4][0], 40) : row[4][0]) : 0
      let hi = Array.isArray(row[4]) ? (row[1] ? ET_SEA_MAX_Y : row[4][1]) : 0
      if (cavern) { lo = ET_CAVERN_Y[0]; hi = 0 }
      const structure = {
        type: 'minecraft:jigsaw',
        start_pool: et(id),
        size: 1,
        max_distance_from_center: 64,
        spawn_overrides: {},
        step: row[2],
        terrain_adaptation: row[3],
        start_height: cavern || Array.isArray(row[4])
          ? { type: 'minecraft:uniform', min_inclusive: { absolute: lo }, max_inclusive: { absolute: hi } }
          : { absolute: row[4] },
        biomes: target,
        use_expansion_hack: false
      }
      if (row[5] != null && !cavern) structure.project_start_to_heightmap = row[1] ? 'OCEAN_FLOOR_WG' : row[5]
      event.json(`eternal_tales:worldgen/structure/${id}.json`, structure)
      jigsaws++
    })

    // 2. feature structures: ET's own modifier for each one now targets Sunken City
    const stepOf = id => {
      let step = 'surface_structures'
      Object.keys(ET_FEATURE_STEPS).forEach(s => { if (ET_FEATURE_STEPS[s].indexOf(id) >= 0) step = s })
      return step
    }
    const redirect = (id, step) => event.json(`eternal_tales:neoforge/biome_modifier/${id}_biome_modifier.json`,
      { type: 'neoforge:add_features', biomes: ET_RELOCATE_BIOMES, features: et(id), step: step })
    const water = dy => ({ type: 'minecraft:matching_fluids', fluids: 'minecraft:water', offset: [0, dy, 0] })
    const solidBelow = { type: 'minecraft:solid', offset: [0, -1, 0] }
    const filter = list => ({ type: 'minecraft:block_predicate_filter', predicate: { type: 'minecraft:all_of', predicates: list } })
    const seaRules = {
      surface: () => [{ type: 'minecraft:heightmap', heightmap: 'OCEAN_FLOOR_WG' }, filter([water(0), solidBelow])],
      sky: () => [
        { type: 'minecraft:height_range', height: { type: 'minecraft:uniform', min_inclusive: { absolute: 45 }, max_inclusive: { absolute: ET_SEA_MAX_Y } } },
        { type: 'minecraft:surface_relative_threshold_filter', heightmap: 'OCEAN_FLOOR_WG', min_inclusive: 8, max_inclusive: 60 },
        filter([water(0), water(10)])
      ],
      underground: () => [
        { type: 'minecraft:height_range', height: { type: 'minecraft:uniform', min_inclusive: { above_bottom: 8 }, max_inclusive: { absolute: 90 } } },
        { type: 'minecraft:surface_relative_threshold_filter', heightmap: 'OCEAN_FLOOR_WG', min_inclusive: -192, max_inclusive: -8 },
        filter([solidBelow])
      ]
    }
    const notFluid = dy => ({ type: 'minecraft:matching_blocks', blocks: ['minecraft:air', 'minecraft:cave_air'], offset: [0, dy, 0] })
    const cavernRange = () => ({ type: 'minecraft:height_range', height: { type: 'minecraft:uniform', min_inclusive: { absolute: ET_CAVERN_Y[0] }, max_inclusive: { absolute: ET_CAVERN_Y[1] } } })
    seaRules.cavernFloor = () => [
      cavernRange(),
      { type: 'minecraft:environment_scan', direction_of_search: 'down', max_steps: 32,
        target_condition: { type: 'minecraft:solid' }, allowed_search_condition: notFluid(0) },
      { type: 'minecraft:random_offset', xz_spread: 0, y_spread: 1 },
      filter([notFluid(0), solidBelow])
    ]
    seaRules.cavernAir = () => [cavernRange(), filter([notFluid(0), notFluid(10)])]
    seaRules.land = () => [
      { type: 'minecraft:height_range', height: { type: 'minecraft:uniform', min_inclusive: { absolute: 116 }, max_inclusive: { absolute: 140 } } },
      { type: 'minecraft:surface_relative_threshold_filter', heightmap: 'OCEAN_FLOOR_WG', min_inclusive: 8, max_inclusive: 16 },
      filter([notFluid(0)])
    ]
    const seaPlace = id => {
      let group = null
      Object.keys(ET_SEA_PLACEMENT).forEach(g => { if (ET_SEA_PLACEMENT[g][id] != null) group = g })
      if (group == null) return
      let rule = group
      if (ET_LAND_FEATURES.indexOf(id) >= 0) rule = 'land'
      else if (ET_GATED_FEATURES.nether.indexOf(id) >= 0) rule = group == 'sky' ? 'cavernAir' : 'cavernFloor'
      event.json(`eternal_tales:worldgen/placed_feature/${id}.json`, {
        feature: et(id),
        placement: [{ type: 'minecraft:rarity_filter', chance: ET_SEA_PLACEMENT[group][id] }, { type: 'minecraft:in_square' }]
          .concat(seaRules[rule]()).concat([{ type: 'minecraft:biome' }])
      })
    }
    let features = 0
    Object.keys(ET_GATED_FEATURES).forEach(dim => {
      ET_GATED_FEATURES[dim].forEach(id => { if (!allowed(id)) { redirect(id, stepOf(id)); seaPlace(id); features++ } })
    })

    // 3a. ores
    ET_RELOCATED_ORES.forEach(row => redirect(row[0], row[1]))
    ET_ORE_STONE_TARGETS.forEach(row => {
      event.json(`eternal_tales:worldgen/configured_feature/${row[0]}.json`, {
        type: 'minecraft:ore',
        config: {
          size: row[2],
          discard_chance_on_air_exposure: 0.0,
          targets: row[1].map(t => ({ target: { predicate_type: 'minecraft:block_match', block: t[0] }, state: { Name: t[1] } }))
        }
      })
    })
    ET_ORE_HEIGHTS.forEach(row => event.json(`eternal_tales:worldgen/placed_feature/${row[0]}.json`, {
      feature: et(row[0]),
      placement: [{ type: 'minecraft:count', count: row[1] }, { type: 'minecraft:in_square' },
        { type: 'minecraft:height_range', height: { type: 'minecraft:uniform', min_inclusive: { absolute: row[2] }, max_inclusive: { absolute: row[3] } } },
        { type: 'minecraft:biome' }]
    }))
    // 3b. decorative blobs: Overworld (as before) + Sunken City, from ET's own modifier
    ET_SUNKEN_BLOBS.forEach(id => event.json(`eternal_tales:neoforge/biome_modifier/${id}_biome_modifier.json`, {
      type: 'neoforge:add_features',
      biomes: { type: 'neoforge:or', values: ['#minecraft:is_overworld', ET_RELOCATE_BIOMES] },
      features: et(id),
      step: 'underground_ores'
    }))

    // 3c. Blazing Wastes glowstone: lower density, pillars/rocks before structures
    ET_GLOWSTONE_FEATURES.forEach(row => {
      const placement = [{ type: 'minecraft:count_on_every_layer', count: row[1] }]
      if (row[2] > 1) placement.push({ type: 'minecraft:rarity_filter', chance: row[2] })
      placement.push({ type: 'minecraft:biome' })
      event.json(`eternal_tales:worldgen/placed_feature/${row[0]}.json`, { feature: et(row[0]), placement: placement })
      event.json(`eternal_tales:neoforge/biome_modifier/${row[0]}_biome_modifier.json`, {
        type: 'neoforge:add_features', biomes: et('blazing_wastes'), features: et(row[0]), step: row[3]
      })
    })
    const glowOnNylium = ['eternal_tales:blazing_nylium', 'eternal_tales:crystalized_glowstone_block']
    event.json('eternal_tales:worldgen/configured_feature/crystalized_glowstone_feature.json', {
      type: 'minecraft:random_patch',
      config: {
        tries: ET_GLOWSTONE_CLUSTER_TRIES, xz_spread: 16, y_spread: 3,
        feature: {
          feature: { type: 'minecraft:simple_block', config: { to_place: { type: 'minecraft:simple_state_provider', state: { Name: 'eternal_tales:crystalized_glowstone_generated' } } } },
          placement: [{ type: 'minecraft:block_predicate_filter', predicate: { type: 'minecraft:all_of', predicates: [
            { type: 'minecraft:matching_blocks', blocks: 'minecraft:air' },
            { type: 'minecraft:matching_blocks', blocks: glowOnNylium, offset: [0, -1, 0] },
            { type: 'minecraft:not', predicate: { type: 'minecraft:matching_blocks', blocks: glowOnNylium, offset: [0, 1, 0] } }
          ] } }]
        }
      }
    })

    // 3. biome restrictions for ET's "neoforge:any" feature modifiers
    biomeTag('modpack:et_overworld_stone_biomes', ['#minecraft:is_overworld', ET_RELOCATE_BIOMES].concat(ET_RAYANA_BIOMES.map(et)))
    biomeTag('modpack:et_nether_stone_biomes', ['#minecraft:is_nether'].concat(ET_VOLCANECH_BIOMES.map(et)))
    ET_BIOME_RESTRICTIONS.forEach(row => {
      event.json(`eternal_tales:neoforge/biome_modifier/${row[0]}.json`, {
        type: 'neoforge:add_features',
        biomes: row[3],
        features: et(row[1]),
        step: row[2]
      })
    })

    console.info(`[RR] Eternal Tales worldgen: ${jigsaws} jigsaw structures and ${features} feature structures moved to Sunken City, ${ET_RELOCATED_ORES.length} ore features moved`)
  })

  // 5. no vanilla fortresses/bastions/shipwrecks/... in the ET biomes (they now live in Sunken City)
  ServerEvents.tags('worldgen/biome', event => {
    ET_VANILLA_STRUCTURE_TAGS.forEach(tag => {
      ET_SUNKEN_BIOMES.forEach(b => event.remove(`minecraft:has_structure/${tag}`, `eternal_tales:${b}`))
    })
  })
}
