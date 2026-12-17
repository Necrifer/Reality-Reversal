// Tensura natural-spawn gate + biome spawn-tag fix (2026-12-12, see migration/tensura-fixes-20261212/CHANGES.md).
//
// 2026-12-13: CHANGED TO A STAGE GATE. The hostile mobs below now go into #modpack:stage_spawn/tensura instead of
//    #modpack:no_natural_spawn: they keep their biome spawns, and _spawn_gate.js cancels a natural/chunk-generation spawn
//    unless the nearest player has the KubeJS stage 'tensura' (FTB Quests reward, chapter 2). RESTART after changing
//    (the biome lists come back at server start). The notes below describe the old blanket gate; the spawn-type rules
//    still apply (eggs, spawners, summons, events, conversions are never gated).
// 1) (old) Hostile mobs of Tensura and its addons went into #modpack:no_natural_spawn (shared gate in this folder):
//    - kubejs/data/modpack/neoforge/biome_modifier/rr_no_natural_spawn.json strips them from every biome spawn list
//      (vanilla, modded and Tensura's own Underworld / Miasmic Plains biomes),
//    - _spawn_gate.js cancels any NATURAL / CHUNK_GENERATION spawn that still arrives. That also closes Tensura's
//      code-driven variant spawns, which all use MobSpawnType.NATURAL: Kyoya -> Shizu / Hinata / otherworlder re-roll,
//      Orc -> Orc Lord (1/orcLordChance), and the black_spider / giant_ant nest and orc_village structure spawn lists.
//    Spawn eggs, /summon, spawners, summoning magic (MOB_SUMMONED/TRIGGERED), Charybdis Core and the Gazel boss arena
//    (EVENT), and evolutions (CONVERSION, e.g. Orc Lord -> Orc Disaster) keep working.
//    "Hostile" = attacks players unprovoked by default (decided from each entity's SmartBrainLib targeting, not only
//    from MobCategory: Tensura registers almost every mob, passive ones included, as MONSTER).
//    NOT tagged on purpose: tensura:elemental_colossus. It is hostile, but the Labyrinth handler (and /labyrinth)
//    spawns the boss with MobSpawnType.NATURAL, so the gate would delete the Labyrinth boss (Ogre evolution trial).
//
// 2) Tensura's biome spawn tags list 84 `c:` entries without '#' ({"id":"c:is_plains","required":false}): those are
//    biome ids, not tags, so they match nothing and modded biomes never get Tensura mobs. The matching #c: tags are
//    added below, so the non-hostile mobs also spawn in modded biomes. Hostile spawn tags are fixed too (harmless while
//    the mob is gated; correct if you unlock it later).
//
// HOW TO UNLOCK A MOB: uncomment its id in TENSURA_SPAWN_ALLOW, then RESTART the server/world (biome modifiers are only
// rebuilt at server start; /reload refreshes the tag and the spawn-type gate, not the biome spawn lists).

// Hostile by default, per namespace. Neutral/passive mobs that keep spawning are listed in CHANGES.md.
const TENSURA_HOSTILE = {
  tensura: [
    // wild animals / monsters (natural biome spawns)
    'armorsaurus', 'barghest', 'basilisk', 'black_spider', 'blade_tiger', 'direwolf', 'evil_centipede', 'giant_ant',
    'giant_bear', 'horned_bear', 'hound_dog', 'knight_spider', 'leech_lizard', 'phantaspore', 'tempest_serpent',
    // territorial sea mobs (attack anything within 6 blocks, in water or airborne)
    'megalodon', 'sissie', 'spear_toro',
    // daemons (Underworld biomes + rare natural; attack non-spiritual races)
    'lesser_daemon', 'greater_daemon', 'arch_daemon',
    // otherworlders: Kyoya is the natural spawner and re-rolls into the others (attack majin / non-human races >= 5k EP)
    'kyoya_tachibana', 'folgen', 'kirara_mizutani', 'mai_furuki', 'mark_lauren', 'shin_ryusei', 'shinji_tanimura',
    'shogo_taguchi', 'shizu', 'hinata_sakaguchi', 'falmuth_knight',
    // bosses / variants / summons with no own natural spawn (tagged so no future natural path can create them)
    'orc_lord', 'orc_disaster', 'charybdis', 'gazel_dwargo', 'ifrit_clone', 'skeleton', 'zombie'
  ],
  tensuramoreskills: [
    // bosses; only rituals/skills spawn them (MOB_SUMMONED/TRIGGERED), never naturally
    'feldway', 'feldway_angel', 'feldway_awakening', 'feldway_awakened', 'michael_manas', 'avalon_novari',
    'avalon_novari_transition', 'beretta'
  ]
  // tensura_bestiary, tensura_plundering, tensura_ftb, tensura_iron_spells, tensura_kubejs, tensura_skill_books and
  // tr_unique_monsters register no living entities.
}

// Allow-list: ids here are taken out of the gate again, i.e. spawn even before the 'tensura' stage (restart needed).
const TENSURA_SPAWN_ALLOW = [
  // 'tensura:direwolf',       // also gated by mobstages.js (stage 'adventure', overworld plains only)
  // 'tensura:giant_bear',
  // 'tensura:horned_bear',
  // 'tensura:blade_tiger',
  // 'tensura:sissie',
  // 'tensura:spear_toro',
  // 'tensura:kyoya_tachibana', // re-enables all otherworlders incl. Shizu (1/shizuChance) and Hinata (1/hinataChance)
  // 'tensura:orc_lord',        // 1 in orcLordChance natural orcs
]

// Tensura biome tags whose `c:` entries are missing '#'. Read from tensura-neoforge-2.0.1.5's
// data/tensura/tags/worldgen/biome; every #c: tag below exists in NeoForge 21.1.
const TENSURA_BIOME_TAG_FIX = {
  aqua_frog_spawn: ['is_stony_shores'],
  armorsaurus_spawn: ['is_badlands'],
  barghest_spawn: ['is_plains'],
  basilisk_spawn: ['is_savanna', 'is_mountain'],
  beast_gnome_spawn: ['is_badlands'],
  blade_tiger_spawn: ['is_forest'],
  cattledeer_spawn: ['is_plains', 'is_forest', 'is_savanna', 'is_taiga'],
  direwolf_spawn: ['is_plains', 'is_forest', 'is_savanna', 'is_taiga', 'is_badlands', 'is_mountain'],
  dragon_peacock_spawn: ['is_jungle', 'is_savanna', 'is_forest'],
  evil_centipede_spawn: ['is_jungle', 'is_taiga'],
  feathered_serpent_spawn: ['is_mountain'],
  giant_ant_spawn: ['is_savanna', 'is_forest'],
  giant_bat_spawn: ['is_mountain', 'is_badlands'],
  giant_bear_spawn: ['is_taiga', 'is_forest'],
  giant_cod_spawn: ['is_river', 'is_ocean'],
  giant_salmon_spawn: ['is_river', 'is_ocean'],
  horned_bear_spawn: ['is_taiga'],
  horned_rabbit_spawn: ['is_taiga'],
  hound_dog_spawn: ['is_plains', 'is_forest'],
  knight_spider_spawn: ['is_desert', 'is_badlands'],
  landfish_spawn: ['is_river', 'is_beach'],
  leech_lizard_spawn: ['is_forest', 'is_taiga', 'is_plains'],
  one_eyed_owl_spawn: ['is_forest'],
  orc_spawn: ['is_desert', 'is_badlands'],
  otherworlder_spawn: ['is_plains', 'is_desert', 'is_savanna', 'is_badlands', 'is_mountain'],
  pegasus_spawn: ['is_mountain'],
  phantaspore_spawn: ['is_forest', 'is_mushroom'],
  salamander_spawn: ['is_hot/nether'],
  sissie_spawn: ['is_deep_ocean'],
  slime_spawn: ['is_plains', 'is_desert', 'is_savanna', 'is_badlands', 'is_mountain', 'is_forest', 'is_taiga'],
  spear_toro_spawn: ['is_ocean'],
  unicorn_spawn: ['is_mountain'],
  winged_cat_spawn: ['is_jungle', 'is_outer_end_island'],
  // helper tags referenced by the spawn tags above (slime_spawn uses #tensura:is_cave / #tensura:is_swamp, ...)
  is_cave: ['is_cave'],
  is_cold: ['is_cold'],
  is_desert: ['is_desert'],
  is_flat_land: ['is_plains', 'is_snowy_plains'],
  is_swamp: ['is_swamp']
}

// Same bug in Tensura's structure biome tags. Fixing them lets goblin/orc/dwarf villages and plains warp-pad ruins
// generate in modded biomes too (new chunks only). Off by default because it changes world generation.
const TENSURA_FIX_STRUCTURE_TAGS = false
const TENSURA_STRUCTURE_TAG_FIX = {
  'has_structure/dwarf_village': ['is_mountain/slope'],
  'has_structure/goblin_village_acacia': ['is_savanna'],
  'has_structure/goblin_village_birch': ['is_birch_forest'],
  'has_structure/goblin_village_jungle': ['is_jungle'],
  'has_structure/goblin_village_oak': ['is_forest'],
  'has_structure/goblin_village_palm': ['is_plains'],
  'has_structure/goblin_village_spruce': ['is_taiga'],
  'has_structure/orc_village': ['is_desert'],
  'has_structure/ruin/plains_warp_pad': ['is_plains', 'is_forest']
}

ServerEvents.tags('entity_type', event => {
  Object.keys(TENSURA_HOSTILE).forEach(namespace => {
    if (!Platform.isLoaded(namespace)) return
    TENSURA_HOSTILE[namespace].forEach(path => {
      const id = namespace + ':' + path
      if (TENSURA_SPAWN_ALLOW.indexOf(id) < 0) event.add('modpack:stage_spawn/tensura', id)
    })
  })
})

if (Platform.isLoaded('tensura')) {
  ServerEvents.tags('worldgen/biome', event => {
    const addCommonTags = fixes => Object.keys(fixes).forEach(tag => {
      fixes[tag].forEach(common => event.add('tensura:' + tag, '#c:' + common))
    })
    addCommonTags(TENSURA_BIOME_TAG_FIX)
    if (TENSURA_FIX_STRUCTURE_TAGS) addCommonTags(TENSURA_STRUCTURE_TAG_FIX)
  })
}
