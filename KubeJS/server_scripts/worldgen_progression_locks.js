// Progression locks (2026-12-02, see migration/progression-locks-20261202/CHANGELOG.md)
// 1. Botania exploration structures and the Fargo's Talismans dungeon (Abominable Energy) no longer generate
//    naturally. Their biome tags are emptied; the structures stay registered (/place structure still works).
//    To use them in a later dimension, add that dimension's biomes to the tag values below.
// 2. Fargo Soul "X Enchantment" items (fargo_soul:*_soul) no longer drop from mobs or structure chests:
//    every loot table the mod's global loot modifiers add (fargo_soul:with/...) is replaced with an empty one.
//    They remain craftable through the mod's own recipes.
ServerEvents.generateData('after_mods', event => {
  const biomeTag = (id, values) => {
    const parts = id.split(':')
    event.json(`${parts[0]}:tags/worldgen/biome/${parts[1]}.json`, { replace: true, values: values })
  }
  biomeTag('botania:has_structure/exploration', [])
  biomeTag('fargostalismans:dungeon2_biomes', [])

  const FARGO_SOUL_ENTITIES = [
    'bee', 'blaze', 'breeze', 'cave_spider', 'creeper', 'drowned', 'enderman', 'evoker', 'ghast', 'hoglin',
    'iron_golem', 'magma_cube', 'phantom', 'piglin_brute', 'pillager', 'ravager', 'shulker', 'silverfish',
    'skeleton', 'spider', 'stray', 'turtle', 'vex', 'vindicator', 'warden', 'witch', 'wither_skeleton', 'wolf',
    'zombie', 'zombified_piglin'
  ]
  const FARGO_SOUL_CHESTS = [
    'abandoned_mineshaft', 'ancient_city', 'bastion_treasure', 'buried_treasure', 'desert_pyramid',
    'end_city_treasure', 'jungle_temple', 'nether_bridge', 'pillager_outpost', 'shipwreck_treasure',
    'simple_dungeon', 'stronghold_library', 'woodland_mansion', 'village/village_plains_house',
    'village/village_savanna_house', 'village/village_weaponsmith'
  ]
  const emptyTable = (path, type) =>
    event.json(`fargo_soul:loot_table/with/${path}.json`, { type: type, pools: [] })
  FARGO_SOUL_ENTITIES.forEach(e => emptyTable(`entities/${e}`, 'minecraft:entity'))
  FARGO_SOUL_CHESTS.forEach(c => emptyTable(`chests/${c}`, 'minecraft:chest'))
})
