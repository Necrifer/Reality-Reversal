// Eternal Tales convention tags (2026-12-12, see migration/eternal-tales-20261212/CHANGES.md).
// ET ships c:ores/<x>, c:ingots/<x>, c:gems/<x> for some materials, but no c:raw_materials, no c:storage_blocks
// (it uses the non-standard c:blocks/<x>), no c:dusts, never fills the parent tags, and leaves several mined metals
// untagged. This adds the 1.21 convention tags so other mods' machines can see ET materials.
// /reload is enough to apply tag changes.
//
// Not tagged on purpose:
//  - basalt (ET's "Basalt" metal): the name collides with vanilla basalt stone in c: tag space.
//  - tungsten, adamantite: no ore in ET (loot/drops only); c:ingots/tungsten would let ET loot feed GregTech recipes.
//  - ET-only alloys (venetium, truadamantite, lunarite, sanguinite, lapsidian, aerolite, pyronzyte, arkemer brass,
//    hyacinthum gold, charged fotium): no other mod uses them, and new c: materials can make JAOPCA/AlmostUnified act.

// metal: [raw item, raw storage block, ingot, nugget, storage block, [ore blocks]]  (null = ET has none)
var ET_METALS = {
  cobalt: ['raw_cobalt', 'raw_cobalt_block', 'cobaltingot', 'cobalt_nugget', 'cobaltoreblock', ['cobaltore', 'deepslate_cobalt_ore']],
  silver: ['raw_silver', 'raw_silver_block', 'silver_ingot', 'silver_nugget', 'silver_block', ['silver_ore']],
  tin: ['raw_tin', 'raw_tin_block', 'tin_ingot', 'tin_nugget', 'tin_block', ['karvat_tin_ore']],
  uranium: ['raw_uranium', 'raw_uranium_block', 'uranium', 'uranium_nugget', 'uranium_block', ['uranium_ore']],
  chlorine: ['raw_chlorine', 'raw_chlorine_block', null, null, 'chlorine_block', ['chlorine_ore', 'deepslate_chlorine_ore']],
  quinine: ['raw_quinine', 'raw_quinine_block', null, 'quinine_nugget', 'quinine_block', ['quinine_ore', 'deepslate_quinine_ore']],
  ancienzyte: ['raw_ancienzyte', 'raw_ancienzyte_block', 'ancienzyte_ingot', 'ancienzyte_nugget', 'ancienzyte_block',
    ['ancienzyte_ore', 'basalt_ancienzyte_ore', 'blackstone_ancienzyte_ore', 'volcanic_ancienzyte_ore']],
  aragotium: ['raw_aragotium', 'raw_aragotium_block', 'aragotium_ingot', 'aragotium_nugget', 'aragotium_block', ['aragotium_ore']],
  fotium: ['raw_fotium', 'raw_fotium_block', 'fotium_ingot', 'fotium_nugget', 'fotium_block', ['fotium_ore']],
  skylite: ['raw_skylite', 'raw_skylite_block', 'skylite_ingot', 'skylite_nugget_e', 'skylite_ore_block', ['skylite_ore']],
  daredian: ['raw_daredian_ore', 'raw_daredian_ore_block', 'keybekium_ingot', 'daredian_metal_nugget', 'keybekium_block',
    ['daredian_ore', 'keybekium_ore', 'ancient_daredian_ore']]
}
// gem: [gem item, storage block, [ore blocks]]
var ET_GEMS = {
  amber: ['amber', 'amber_block', ['amber_ore', 'amber_sand_ore']],
  bloodstone: ['blood_stone', 'blood_stone_block', []],
  corundum: ['corundum', 'corundum_block', ['karvat_corundum_ore']],
  garnet: ['garnet', 'garnet_block', ['karvat_garnet_ore']],
  topaz: ['topaz', 'topaz_block', ['topaz_ore']],
  turquoise: ['turquoise', 'turquoise_block', ['turquoise_ore']],
  ruby: ['rubygem', 'rubyoreblock', ['outlands_ruby_ore']],
  fobastone: ['fobastone_gem', 'fobastone_block', ['fobastone_ore']],
  apatite: ['apatite', 'apatite_block', []]
}
var ET_DUSTS = { chlorine: 'chlorine_dust' }

// ET's non-standard tool/food tags -> the tags 1.21 mods actually read. [target tag, ET tag]
var ET_TAG_ALIASES = [
  ['minecraft:axes', '#c:axes'],
  ['minecraft:shovels', '#c:shovel'],
  ['c:tools/shear', '#c:shears'],
  ['c:tools/shield', '#c:shields'],
  ['c:mushrooms', '#c:mushooms'],
  // ET's Ram and Spikes enchantments only accept #forge:shields; let them apply to every mod's shield.
  ['forge:shields', '#c:tools/shield']
]

if (Platform.isLoaded('eternal_tales')) {

  // Adds eternal_tales:<id> to each tag, skipping ids that don't exist in this registry (e.g. a block without an item).
  var tagger = event => {
    // event.getElementIds() came back without Eternal Tales entries, so read the built-in registry directly.
    var ET_BuiltIn = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
    var registry = String(event.getType()) == 'minecraft:block' ? ET_BuiltIn.BLOCK : ET_BuiltIn.ITEM
    var known = {}, count = 0
    registry.keySet().forEach(rl => { var s = String(rl); if (s.indexOf('eternal_tales:') == 0) { known[s] = true; count++ } })
    console.info(`[RR] Eternal Tales tags: ${count} eternal_tales entries in ${event.getType()}`)
    return (tags, id) => {
      if (id == null) return
      var full = `eternal_tales:${id}`
      if (!known[full]) {
        console.warn(`[RR] Eternal Tales tags: ${full} not found in ${event.getType()}, skipped`)
        return
      }
      tags.forEach(tag => event.add(tag, full))
    }
  }

  // Shared by item and block tags: ores and storage blocks exist in both registries.
  var addBlockLike = (add, metalOrGem, storage, ores, rawStorage) => {
    add([`c:storage_blocks/${metalOrGem}`, 'c:storage_blocks'], storage)
    if (rawStorage) add([`c:storage_blocks/raw_${metalOrGem}`, 'c:storage_blocks'], rawStorage)
    ores.forEach(ore => add([`c:ores/${metalOrGem}`, 'c:ores'], ore))
  }

  ServerEvents.tags('item', event => {
    var add = tagger(event)
    Object.keys(ET_METALS).forEach(m => {
      var d = ET_METALS[m]
      add([`c:raw_materials/${m}`, 'c:raw_materials'], d[0])
      add([`c:ingots/${m}`, 'c:ingots'], d[2])
      add([`c:nuggets/${m}`, 'c:nuggets'], d[3])
      addBlockLike(add, m, d[4], d[5], d[1])
    })
    Object.keys(ET_GEMS).forEach(g => {
      var d = ET_GEMS[g]
      add([`c:gems/${g}`, 'c:gems'], d[0])
      addBlockLike(add, g, d[1], d[2], null)
    })
    Object.keys(ET_DUSTS).forEach(m => add([`c:dusts/${m}`, 'c:dusts'], ET_DUSTS[m]))
    ET_TAG_ALIASES.forEach(pair => event.add(pair[0], pair[1]))
  })

  ServerEvents.tags('block', event => {
    var add = tagger(event)
    Object.keys(ET_METALS).forEach(m => addBlockLike(add, m, ET_METALS[m][4], ET_METALS[m][5], ET_METALS[m][1]))
    Object.keys(ET_GEMS).forEach(g => addBlockLike(add, g, ET_GEMS[g][1], ET_GEMS[g][2], null))
  })
}
