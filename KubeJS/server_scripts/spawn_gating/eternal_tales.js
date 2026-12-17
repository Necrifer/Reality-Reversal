// Eternal Tales natural-spawn gate (2026-12-12, see migration/eternal-tales-20261212/CHANGES.md).
//
// Every eternal_tales:* entity type goes into #modpack:no_natural_spawn (shared gate in this folder):
//  - kubejs/data/modpack/neoforge/biome_modifier/rr_no_natural_spawn.json strips them from every biome spawn list
//    (ET's own dimensions included), and _spawn_gate.js cancels any NATURAL / CHUNK_GENERATION spawn that still arrives.
//  - Spawn eggs, /summon, spawner blocks, boss summoning items/altars and boss minions (MOB_SUMMONED) keep working.
// Extra code paths closed here:
//  - vanilla dungeon spawners: ET adds flower_zombie / sunflower_spider / tarantula to neoforge:monster_room_mobs.
//  - ET gamerules (set ONCE per world, see ET_GAMERULES below): lunar events (blood/blue/clown moon), Aftermath mob
//    spawning + Aftermath structures, Hyacinthum/Mucunfectio infection spread.
//  - feathered_serpent_segment natural spawn is disabled permanently (bug: headless segments spawn in every biome and
//    discard themselves on the next tick). The Feathered Serpent boss still spawns its own segments.
//
// HOW TO UNLOCK A MOB: add its id below, then RESTART the server/world (biome modifiers are only rebuilt at server
// start; /reload refreshes the tag and the spawn-type gate but not the biome spawn lists).
// Unlocking a mob restores ET's own add_spawns entry. Several of those target every biome of every dimension
// with weight 100-300 (infected_shrimp, infected_zombie, the lunar-moon mobs, slimefish ...); see ETERNAL_TALES.md §2.1
// and consider restricting that biome modifier when you unlock one of them.
const ET_SPAWN_ALLOW = [
  // 'eternal_tales:raccoon',
  // 'eternal_tales:white_raccoon',
]

// Gamerules applied once per world (marker key below in the server's KubeJS persistent data). Later changes made with
// /gamerule are kept. To re-apply, remove the marker (e.g. bump the key) or run the commands by hand.
// When you unlock lunar/aftermath/infection content, set the matching rule back to true with /gamerule.
const ET_GAMERULES = {
  lunarEventsRises: false,
  aftermathEntitySpawning: false,
  aftermathStructuresGeneration: false,
  doInfectionSpread: false
}
const ET_GAMERULE_MARKER = 'rr_et_gamerules_v1'

const ET_DUNGEON_SPAWNER_MOBS = ['eternal_tales:flower_zombie', 'eternal_tales:sunflower_spider', 'eternal_tales:tarantula']

if (Platform.isLoaded('eternal_tales')) {
  ServerEvents.tags('entity_type', event => {
    // '@eternal_tales' is KubeJS 7's namespace filter (TagEventFilter.Namespace): every registered eternal_tales entity
    // type. Projectiles are included too; that is harmless (they have no spawn-list entries and no natural spawn type).
    event.add('modpack:no_natural_spawn', '@eternal_tales')
    ET_SPAWN_ALLOW.forEach(id => event.remove('modpack:no_natural_spawn', id))
  })

  ServerEvents.generateData('after_mods', event => {
    // Remove the ET mobs from vanilla dungeon spawner rolls (NeoForge data map "remove" entries; other mods' entries stay).
    const removed = ET_DUNGEON_SPAWNER_MOBS.filter(id => ET_SPAWN_ALLOW.indexOf(id) < 0)
    if (removed.length > 0) event.json('neoforge:data_maps/entity_type/monster_room_mobs.json', { remove: removed })

    event.json('eternal_tales:neoforge/biome_modifier/feathered_serpent_segment_biome_modifier.json', { type: 'neoforge:none' })
  })

  ServerEvents.loaded(event => {
    const server = event.server
    const data = server.persistentData
    if (data.getBoolean(ET_GAMERULE_MARKER)) return
    Object.keys(ET_GAMERULES).forEach(rule => {
      server.runCommandSilent(`gamerule ${rule} ${ET_GAMERULES[rule]}`)
    })
    data.putBoolean(ET_GAMERULE_MARKER, true)
    console.info(`[RR] Eternal Tales gamerules applied once: ${JSON.stringify(ET_GAMERULES)}`)
  })
}
