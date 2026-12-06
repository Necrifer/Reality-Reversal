// Environmental Tech void miner drops (replaces Void Miner Remastered, 2026-12-05).
// See migration/void-miner-to-envirotech-20261205/NOTES.md. Old VMR list: that folder's removed/void_miner.js.
//
// ET drops are recipes of type envirotech:void_miner_drops (ids envirotech:envirotech/void_miner_drops/<path>):
//   item      {"raw:item": id, count} or {"raw:item_tag": tag, count, selector: {type, values}}
//             selector types: first, first_preferred, first_whitelisted, first_with_blacklist, all,
//             all_whitelisted, all_with_blacklist (values = mod namespaces)
//   programs  envirotech:ore plus one of metallic_ore / gemstone_ore / mineral_ore / magical_ore
//             (also crystal, resource..., botanic... programs)
//   config    one entry per case: weight, optional focus (lens colour "envirotech:<colour>", ET uses 8x the
//             weight), tiers (1-8, Litherite..Xerothium; default all), dimensions/biomes (+ blacklist_* flags)
// VMR "minTier" N became ET tiers N..8. All drops from the VMR list work in any dimension.
(function () {
  var MAX_TIER = 8
  var MYSTICAL_MODS = ['mysticalagriculture', 'mysticalagradditions', 'mysticalcustomization', 'mysticalextendedtier', 'matc']

  function tiersFrom(min) {
    var t = []
    for (var i = min; i <= MAX_TIER; i++) t.push(i)
    return t
  }

  // '#tag' or 'mod:item'; extra = selector object or count.
  function itemJson(spec, count, selector) {
    var o = spec.charAt(0) === '#' ? {'raw:item_tag': spec.substring(1)} : {'raw:item': spec}
    o.count = count || 1
    if (selector) o.selector = selector
    return o
  }

  // [path, item, selector|null, sub-program, weight, lens colour, lens weight, min tier, count]
  // Path doubles as the recipe id (modpack:envirotech/<path>) and, for ET's own entries, the id replaced.
  // ET's own entries that were on the VMR list, without their dimension locks (weights unchanged).
  var UNLOCKED = [
    ['ore/overworld/coal', 'minecraft:coal_ore', null, 'mineral_ore', 1000, 'black', 8000, 1],
    ['ore/overworld/iron', 'minecraft:iron_ore', null, 'metallic_ore', 750, 'white', 6000, 1],
    ['ore/overworld/copper', '#c:ores/copper', {type: 'first_preferred', values: ['thermal', 'mekanism', 'create', 'immersiveengineering']}, 'metallic_ore', 584, 'orange', 4672, 1],
    ['ore/overworld/diamond', 'minecraft:diamond_ore', null, 'gemstone_ore', 218, 'cyan', 1696, 1],
    ['ore/overworld/redstone', 'minecraft:redstone_ore', null, 'mineral_ore', 515, 'red', 4120, 1],
    ['ore/overworld/lapis', 'minecraft:lapis_ore', null, 'gemstone_ore', 343, 'blue', 2744, 1],
    ['ore/overworld/gold', 'minecraft:gold_ore', null, 'metallic_ore', 311, 'yellow', 2488, 1],
    ['ore/overworld/emerald', 'minecraft:emerald_ore', null, 'gemstone_ore', 156, 'lime', 1248, 1],
    ['ore/nether/quartz', 'minecraft:nether_quartz_ore', null, 'gemstone_ore', 720, 'white', 5760, 1],
    ['ore/nether/ancient_debris', 'minecraft:ancient_debris', null, 'metallic_ore', 200, 'brown', 1600, 1],
    ['ore/overworld/de_draconium', 'draconicevolution:overworld_draconium_ore', null, 'mineral_ore', 142, 'purple', 1136, 1],
    ['ore/nether/big_r_anglesite', 'bigreactors:anglesite_ore', null, 'gemstone_ore', 216, 'orange', 1680, 1],
    ['ore/nether/big_r_benitoite', 'bigreactors:benitoite_ore', null, 'gemstone_ore', 311, 'blue', 2488, 1],
    ['ore/overworld/tin', '#c:ores/tin', {type: 'first_preferred', values: ['thermal', 'mekanism']}, 'metallic_ore', 602, 'gray', 4816, 1],
    ['ore/overworld/osmium', '#c:ores/osmium', {type: 'first_preferred', values: ['mekanism']}, 'metallic_ore', 750, 'light_blue', 6000, 1],
    ['ore/overworld/uranium', '#c:ores/uranium', {type: 'first_preferred', values: ['thermal', 'mekanism', 'create', 'immersiveengineering']}, 'metallic_ore', 140, 'green', 1120, 1],
    ['ore/overworld/fluorite', '#c:ores/fluorite', {type: 'first_preferred', values: ['mekanism']}, 'gemstone_ore', 800, 'pink', 6400, 1],
    ['ore/overworld/lead', '#c:ores/lead', {type: 'first_preferred', values: ['thermal', 'mekanism', 'immersiveengineering']}, 'metallic_ore', 500, 'purple', 4000, 1],
    ['ore/overworld/inferium', '#c:ores/inferium', {type: 'first'}, 'magical_ore', 190, 'green', 1520, 1],
    ['ore/nether/ma_soulium', '#c:ores/soulium', {type: 'first'}, 'magical_ore', 190, 'brown', 1520, 1],
    ['ore/overworld/nickel', '#c:ores/nickel', {type: 'first_preferred', values: ['thermal', 'immersiveengineering']}, 'metallic_ore', 232, 'gray', 1856, 1],
    ['ore/overworld/aluminum', '#c:ores/aluminum', {type: 'first_preferred', values: ['immersiveengineering']}, 'metallic_ore', 422, 'white', 3376, 1],
    ['ore/overworld/rft_dim_shard', 'rftoolsbase:dimensionalshard_overworld', null, 'gemstone_ore', 350, 'white', 2800, 1],
    // VMR minimum tier 2
    ['ore/overworld/malum_soulstone', 'malum:soulstone_ore', null, 'magical_ore', 150, 'purple', 1200, 2],
    ['ore/nether/malum_blazing_quartz', 'malum:blazing_quartz_ore', null, 'gemstone_ore', 150, 'orange', 1200, 2]
  ]

  // On the VMR list but not in ET: weight = 20x the VMR weight, lens weight 8x that.
  var ADDED = [
    ['ore/rr/netherite_scrap', 'minecraft:netherite_scrap', null, 'metallic_ore', 5, 'brown', 40, 1, 2],
    ['ore/rr/realmite', 'divinerpg:realmite_ore', null, 'metallic_ore', 180, 'light_gray', 1440, 1],
    ['ore/rr/bloodgem', 'divinerpg:bloodgem_ore', null, 'gemstone_ore', 180, 'red', 1440, 1],
    ['ore/rr/arlemite', 'divinerpg:arlemite_ore', null, 'metallic_ore', 220, 'lime', 1760, 1],
    ['ore/rr/rupee', 'divinerpg:rupee_ore', null, 'metallic_ore', 230, 'blue', 1840, 1],
    ['ore/rr/ambrosium', 'aether:ambrosium_ore', null, 'mineral_ore', 220, 'yellow', 1760, 1],
    ['ore/rr/zanite', 'aether:zanite_ore', null, 'gemstone_ore', 220, 'purple', 1760, 2],
    ['ore/rr/gravitite', 'aether:gravitite_ore', null, 'magical_ore', 220, 'pink', 1760, 2],
    ['ore/rr/anthracite', 'divinerpg:anthracite_ore', null, 'mineral_ore', 180, 'black', 1440, 2],
    ['ore/rr/oxdrite', 'divinerpg:oxdrite_ore', null, 'metallic_ore', 180, 'cyan', 1440, 2],
    ['ore/rr/cthonic_gold', 'malum:cthonic_gold_ore', null, 'magical_ore', 180, 'yellow', 1440, 2]
  ]

  // ET's crafting recipes for Litherite Crystals: removed like VMR's Rubetine recipe was. Litherite comes from
  // the Extended Crafting table (extended_crafting.js) and, after the first miner, the Spectrum recipe.
  var LITHERITE_RECIPES = ['envirocore:items/ct_litherite2', 'envirocore:items/ct_litherite4',
    'envirocore:items/ct_litherite6', 'envirocore:items/ct_litherite8']

  ServerEvents.recipes(function (event) {
    function add(row, replacesOwn) {
      var path = row[0], spec = row[1]
      if (replacesOwn) event.remove({id: 'envirotech:envirotech/void_miner_drops/' + path})
      if (spec.charAt(0) !== '#' && !Item.exists(spec)) return
      var tiers = tiersFrom(row[7])
      event.custom({
        type: 'envirotech:void_miner_drops',
        programs: ['envirotech:ore', 'envirotech:' + row[3]],
        item: itemJson(spec, row[8], row[2]),
        config: [
          {weight: row[4], tiers: tiers},
          {focus: 'envirotech:' + row[5], weight: row[6], tiers: tiers}
        ]
      }).id('modpack:envirotech/' + path)
    }

    UNLOCKED.forEach(function (row) { add(row, true) })
    ADDED.forEach(function (row) { add(row, false) })

    // Botanic seeds: every #c:seeds item except Mystical Agriculture (and add-on) seeds. Same weights as ET.
    event.remove({id: 'envirotech:envirotech/void_miner_drops/botanic/seeds'})
    event.custom({
      type: 'envirotech:void_miner_drops',
      programs: ['envirotech:botanic', 'envirotech:garden_botanic'],
      item: itemJson('#c:seeds', 1, {type: 'all_with_blacklist', values: MYSTICAL_MODS}),
      config: [{weight: 30}, {focus: 'envirotech:seeds', weight: 240}]
    }).id('modpack:envirotech/botanic/seeds')

    LITHERITE_RECIPES.forEach(function (id) { event.remove({id: id}) })
  })
})()
