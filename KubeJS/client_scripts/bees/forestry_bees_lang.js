// Names for the custom Forestry bees (startup_scripts/bees/bee_table.js). Comb names come from the item builder.
// Forestry looks up allele.forestry.bee_species.<namespace>.<path> for species that are not its own.
ClientEvents.lang('en_us', function (event) {
  global.RRBeeTable.forEach(function (bee) {
    event.add('allele.forestry.bee_species.kubejs.' + bee.id, bee.name)
  })
  var genera = {fabrapis: 'Fabrapis', elementapis: 'Elementapis', gemmapis: 'Gemmapis',
    arcanapis: 'Arcanapis', peregrapis: 'Peregrapis', vulgapis: 'Vulgapis'}
  Object.keys(genera).forEach(function (g) { event.add('for.genus.bees.' + g, genera[g]) })
})
