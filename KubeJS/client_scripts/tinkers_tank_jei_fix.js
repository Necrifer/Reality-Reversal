// Keeps the empty Tinkers' tanks, gauges and lanterns listed in JEI.
// Tinkers looks for the 1.20 fluid data (tank.FluidName), but Legacy Connector saves the 1.21 form (tank.id).
// JEI then sees filled and empty tanks as the same item, and hiding a tank with a hidden fluid hides the empty one too.
// This compares them by their saved data instead. KubeJS registers before Tinkers, and JEI keeps the first one.
// Tinkers then logs "An interpreter is already registered for this" once per item. That is harmless.
(function () {
  if (!Platform.isLoaded('tconstruct')) return

  var TTJ_IDS = []
  ;['seared', 'scorched'].forEach(kind => {
    ;['fuel_tank', 'fuel_gauge', 'ingot_tank', 'ingot_gauge', 'lantern'].forEach(part => {
      TTJ_IDS.push('tconstruct:' + kind + '_' + part)
    })
  })

  RecipeViewerEvents.registerSubtypes('item', event => {
    var ids = TTJ_IDS.filter(id => Item.exists(id))
    if (ids.length == 0) return
    event.useComponents(ids, ['minecraft:custom_data'])
    console.info('[Tinkers JEI] ' + ids.length + ' of ' + TTJ_IDS.length + ' tanks are compared by contents')
  })
})()
