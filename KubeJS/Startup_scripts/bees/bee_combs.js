// One comb item per custom Forestry bee (kubejs:<bee>_comb), from global.RRBeeTable (bee_table.js).
// Uses Forestry's own 2-layer comb model, tinted with the old Productive Bees colours (layer 0 = c1, layer 1 = c2).
StartupEvents.registry('item', function (event) {
  global.RRBeeTable.forEach(function (bee) {
    event.create(bee.id + '_comb')
      .displayName(bee.name + ' Comb')
      .parentModel('forestry:item/bee_combs')
      .textures({layer0: 'forestry:item/bee_combs.0', layer1: 'forestry:item/bee_combs.1'})
      .color(0, bee.c1)
      .color(1, bee.c2)
  })
})
