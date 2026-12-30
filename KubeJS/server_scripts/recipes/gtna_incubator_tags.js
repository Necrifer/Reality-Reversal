// Nexus' Incubator recipes ask for "any ore block of X, or raw X" for up to four ores. GregTech's recipe search stores
// every combination of the single items: 6.2 million entries, 99.7% of all its recipes (2026-12-26).
// Each such input becomes one tag, #modpack:incubator_sample/<ore>, that holds the same items, so the recipes accept
// exactly what they did and need one entry each.
// An input that does not match its tag below is left as it was and listed in the server log ('[gtna_incubator]').
;(function () {
  if (!Platform.isLoaded('gtna')) return

  var TAG = 'modpack:incubator_sample/'
  // every ore Nexus uses in GTNAVoidVeins (0.5.2)
  var ORES = [
    'almandine', 'aluminium', 'alunite', 'amethyst', 'apatite', 'asbestos', 'barite', 'basaltic_mineral_sand', 'bastnasite',
    'bauxite', 'bentonite', 'beryllium', 'blue_topaz', 'bornite', 'calcite', 'cassiterite', 'cassiterite_sand',
    'certus_quartz', 'chalcocite', 'chalcopyrite', 'chromite', 'cinnabar', 'coal', 'cobaltite', 'cooperite', 'copper',
    'diamond', 'diatomite', 'electrotine', 'emerald', 'fullers_earth', 'galena', 'garnet_sand', 'garnierite',
    'glauconite_sand', 'goethite', 'gold', 'granitic_mineral_sand', 'graphite', 'green_sapphire', 'grossular', 'gypsum',
    'hematite', 'ilmenite', 'iron', 'kyanite', 'lapis', 'lazurite', 'lead', 'lepidolite', 'lithium', 'magnetite',
    'malachite', 'mica', 'molybdenite', 'molybdenum', 'naquadah', 'neodymium', 'nether_quartz', 'nickel', 'oilsands',
    'olivine', 'opal', 'palladium', 'pentlandite', 'pitchblende', 'platinum', 'plutonium', 'pollucite', 'powellite',
    'pyrite', 'pyrochlore', 'pyrolusite', 'pyrope', 'quartzite', 'realgar', 'red_garnet', 'redstone', 'rock_salt', 'ruby',
    'salt', 'saltpeter', 'sapphire', 'scheelite', 'silver', 'soapstone', 'sodalite', 'spessartine', 'sphalerite',
    'spodumene', 'stibnite', 'sulfur', 'talc', 'tantalite', 'tetrahedrite', 'tin', 'topaz', 'tricalcium_phosphate',
    'tungstate', 'uraninite', 'vanadium_magnetite', 'wulfenite', 'yellow_garnet', 'yellow_limonite', 'zeolite'
  ]

  // The raw item Nexus adds next to the ore tag: the raw ore, or the dust when there is none.
  function rawItem(ore) {
    var ids = ['gtceu:raw_' + ore, 'minecraft:raw_' + ore, 'gtceu:' + ore + '_dust']
    for (var i = 0; i < ids.length; i++) if (Item.exists(ids[i])) return ids[i]
    return null
  }

  ServerEvents.generateData('after_mods', function (event) {
    ORES.forEach(function (ore) {
      var raw = rawItem(ore)
      if (raw === null) return
      event.json(TAG.replace(':', ':tags/item/') + ore + '.json', { values: [{ id: '#c:ores/' + ore, required: false }, raw] })
    })
  })

  // The tag for [{tag: 'c:ores/x'}, {item: raw x}], or null when the ingredient is something else.
  function tagFor(ingredient) {
    if (!Array.isArray(ingredient) || ingredient.length !== 2) return null
    var tag = null, item = null
    ingredient.forEach(function (value) {
      if (value.tag) tag = String(value.tag)
      if (value.item) item = String(value.item)
    })
    if (tag === null || item === null || tag.indexOf('c:ores/') !== 0) return null
    var ore = tag.substring('c:ores/'.length)
    if (ORES.indexOf(ore) < 0 || rawItem(ore) !== item) return null
    return TAG + ore
  }

  ServerEvents.recipes(function (event) {
    var found = []
    event.forEachRecipe(/^gtceu:incubator\/.*/, function (recipe) {
      found.push({ id: String(recipe.getId()), json: String(recipe.json) })
    })
    var changed = 0, inputs = 0, left = []
    found.forEach(function (entry) {
      try {
        var json = JSON.parse(entry.json)
        var before = inputs
        ;((json.inputs && json.inputs.item) || []).forEach(function (part) {
          var content = part.content
          if (!content || !Array.isArray(content.ingredient)) return
          var tag = tagFor(content.ingredient)
          if (tag === null) {
            left.push(entry.id + ' ' + JSON.stringify(content.ingredient))
            return
          }
          content.ingredient = { tag: tag }
          inputs++
        })
        if (inputs === before) return
        event.custom(json).id(entry.id)
        changed++
      } catch (error) {
        console.error('[gtna_incubator] ' + entry.id + ' was left as it was: ' + error)
      }
    })
    console.info('[gtna_incubator] ' + changed + ' of ' + found.length + ' Incubator recipes now use one tag per ore (' + inputs + ' inputs)')
    if (left.length) console.warn('[gtna_incubator] ' + left.length + ' inputs left as they were: ' + left.join('; '))
  })
})()
