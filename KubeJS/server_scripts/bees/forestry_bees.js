// Custom Forestry bees that replace Productive Bees. Data: global.RRBeeTable (startup_scripts/bees/bee_table.js).
//   generateData : taxa (genera) + one bee_species JSON per bee (kubejs:<id>)
//   tags         : every kubejs:<id>_comb in #forestry:combs
//   recipes      : forestry:bee_mutation (how to get each bee), forestry:centrifuge + GT centrifuge (comb outputs)
// Tags (#c:...) in the table are resolved to one item when recipes load: AlmostUnified's preferred item first,
// otherwise the first item in the tag. A '[forestry_bees]' line in the server log lists anything that did not resolve.

// Genera made for these bees (Forestry taxonomy: kingdom ... family apidae -> genus) and the two bees each genus
// falls back to when a mutation has no Forestry parent (Productive Bees nest-only / item-crafted bees).
var RR_BEE_GENERA = {
  fabrapis:    ['forestry:industrious', 'forestry:diligent'],   // metals, alloys, tech mods
  elementapis: ['forestry:industrious', 'forestry:austere'],    // chemical elements
  gemmapis:    ['forestry:majestic', 'forestry:diligent'],      // gems
  arcanapis:   ['magicbees:mystical', 'magicbees:sorcerous'],   // magic mods
  peregrapis:  ['forestry:ended', 'forestry:demonic'],          // other dimensions
  vulgapis:    ['forestry:common', 'forestry:cultivated']       // everything else
}

ServerEvents.generateData('after_mods', function (event) {
  Object.keys(RR_BEE_GENERA).forEach(function (g) {
    event.json('kubejs:taxon/' + g + '.json', {parent: 'apidae', name: g, rank: 'genus'})
  })
  global.RRBeeTable.forEach(function (bee) {
    event.json('kubejs:bee_species/' + bee.id + '.json', {
      authority: 'Reality Reversal',
      dominant: false,
      genus: bee.g,
      species: bee.id,
      outline: bee.c1,
      body: bee.c2,
      products: [
        {item: 'forestry:honey_comb', chance: 0.1},
        {item: 'kubejs:' + bee.id + '_comb', chance: 0.15}
      ]
    })
  })
})

ServerEvents.tags('item', function (event) {
  event.add('forestry:combs', global.RRBeeTable.map(function (bee) { return 'kubejs:' + bee.id + '_comb' }))
})

ServerEvents.recipes(function (event) {
  var BlockItem = Java.loadClass('net.minecraft.world.item.BlockItem')
  var BlockRegistry = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries').BLOCK
  var missing = []

  // An empty tag comes back as one Barrier (NeoForge), which must not count as an item.
  function tagStacks(tag) {
    try {
      return Ingredient.of('#' + tag).getStackArray().filter(function (s) { return String(s.id) !== 'minecraft:barrier' })
    } catch (e) { return [] }
  }
  function auTarget(tag) {
    try {
      var s = AlmostUnified.getTagTargetItem(tag)
      return s && !s.isEmpty() ? String(s.id) : null
    } catch (e) { return null }
  }
  function hasItems(tag) { return auTarget(tag) !== null || tagStacks(tag).length > 0 }
  // '#tag' or 'mod:item' -> an item id that exists, or null.
  function itemOf(ref) {
    if (ref.charAt(0) !== '#') return Item.exists(ref) ? ref : null
    var tag = ref.slice(1), target = auTarget(tag)
    if (target) return target
    var stacks = tagStacks(tag)
    return stacks.length ? String(stacks[0].id) : null
  }
  // Candidates ['#tag' | 'mod:item', ...] -> the first one that is (or tags) a block item: that block's id, or null.
  // The block id comes from the block registry (cocoa_beans places minecraft:cocoa).
  function blockOf(refs) {
    for (var r = 0; r < refs.length; r++) {
      var ref = refs[r]
      var ids = ref.charAt(0) === '#'
        ? tagStacks(ref.slice(1)).map(function (s) { return String(s.id) })
        : (Item.exists(ref) ? [ref] : [])
      for (var i = 0; i < ids.length; i++) {
        var item = Item.of(ids[i]).item
        if (item instanceof BlockItem) return String(BlockRegistry.getKey(item.getBlock()))
      }
    }
    return null
  }
  // Outputs of a variant that resolve to an item: [{item, count (max 64), chance}].
  function outputsOf(name, v) {
    var outs = []
    v.o.forEach(function (o) {
      var item = itemOf(o[0])
      if (!item) { missing.push(name + ' output ' + o[0]); return }
      outs.push({item: item, count: Math.min(64, Math.max(1, Math.round((o[2] + o[3]) / 2))), chance: Math.min(1, o[1])})
    })
    return outs
  }
  function hasFluid(v) { return !!(v.f && v.f[0] && Fluid.exists(v.f[0])) }
  // First variant whose tag conditions hold (same rule as the Productive Bees recipe conditions) and that has an
  // output which resolves (gas bees only have a fluid, for the GT centrifuge); the generator always puts the inferred material variants last as the fallback.
  function variantOf(name, entry) {
    for (var i = 0; i < entry.o.length; i++) {
      var v = entry.o[i]
      if (!v.w.every(function (w) { return (hasItems(w[0]) ? 1 : 0) === w[1] })) continue
      var outs = outputsOf(name, v)
      if (outs.length || hasFluid(v)) return {v: v, outs: outs}
    }
    return null
  }

  global.RRBeeTable.forEach(function (bee) {
    var result = 'kubejs:' + bee.id, comb = result + '_comb', base = RR_BEE_GENERA[bee.g]

    // How to get the bee: Productive Bees breeding / conversion / crafting, as Forestry mutations.
    bee.m.forEach(function (m, n) {
      var first = m[0] || base[0]
      var second = m[1] || (m[0] ? base[0] : base[1])
      if (second === first) second = base[1] === first ? base[0] : base[1]
      var id = 'kubejs:bee_mutation/' + bee.id + '_' + (n + 1)
      var json = {type: 'forestry:bee_mutation', id: id, first: first, second: second, result: result, chance: m[2]}
      var block = blockOf(m[3])
      if (m[3].length && !block) missing.push(bee.id + ' mutation block ' + m[3].join('|'))
      if (block) json.conditions = [{type: 'forestry:requires_resource', blocks: [{Name: block}]}]
      event.custom(json).id(id)
    })

    // What the comb gives.
    centrifuges(bee.id + '_comb', comb, bee, true)
  })

  // MagicBees ore fragments: the old Productive Bees comb outputs of that metal (no wax / honey).
  global.RRBeeOrePartTable.forEach(function (part) {
    if (Item.exists('magicbees:' + part.id)) centrifuges(part.id, 'magicbees:' + part.id, part, false)
  })

  // Forestry centrifuge + GT centrifuge for one input, outputs from the entry's first matching variant.
  function centrifuges(name, input, entry, comb) {
    var found = variantOf(name, entry)
    if (!found) { if (entry.o.length) missing.push(name + ' has no output'); return }
    var v = found.v, outs = found.outs

    var fid = 'kubejs:centrifuge/' + name
    var extras = comb ? [{item: 'forestry:beeswax', chance: 0.5}, {item: 'forestry:honey_drop', chance: 0.6}] : []
    event.custom({type: 'forestry:centrifuge', id: fid, input: {item: input}, time: 20, products: extras.concat(outs)}).id(fid)

    var gtOutputs = {item: outs.map(function (o) { return gtItem(o.item, o.count, Math.round(o.chance * 10000)) })}
    if (comb) gtOutputs.item.unshift(gtItem('forestry:beeswax', 1, 5000))
    if (hasFluid(v)) gtOutputs.fluid = [gtContent({amount: v.f[1], value: [{fluid: v.f[0]}]}, 10000)]
    event.custom({
      type: 'gtceu:centrifuge',
      duration: 160,
      inputs: {item: [gtItem(input, 1, 10000)]},
      outputs: gtOutputs,
      tickInputs: {eu: [gtContent(16, 10000)]}
    }).id('kubejs:centrifuge/bees/' + name)
  }

  // GregTech 7.5.3 recipe JSON parts (its KubeJS support does not work with KubeJS 7); chance is out of 10000.
  function gtContent(content, chance) {
    return {content: content, chance: chance, maxChance: 10000, tierChanceBoost: 0}
  }
  function gtItem(id, count, chance) {
    return gtContent({type: 'gtceu:sized', count: count, ingredient: {item: id}}, chance)
  }

  if (missing.length) console.warn('[forestry_bees] unresolved (' + missing.length + '): ' + missing.join('; '))
  console.info('[forestry_bees] ' + global.RRBeeTable.length + ' custom bees loaded')
})
