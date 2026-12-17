// Eternal Tales: no Eternal Town Spawner (2026-12-13, see migration/eternal-tales-20261213/NOTES.md).
// ET gives the first player in a world one eternal_tales:eternal_town_spawner on login while its world flag
// MapVariables.eternaltowngen == 2 (the default); the item places a premade town at the player's position.
//  1. remove its crafting recipe
//  2. on server load, set the flag to 1 (= already handed out) so ET never gives it
//  3. fallback: delete the item if it reaches a player's inventory anyway (old worlds, loot, the GUI's
//     "don't generate" button, which hands the item back)

var ET_TOWN_SPAWNER = 'eternal_tales:eternal_town_spawner'

ServerEvents.recipes(function (event) {
  event.remove({ output: ET_TOWN_SPAWNER })
})

ServerEvents.loaded(function (event) {
  try {
    var etTownMapVars = Java.loadClass('net.eternal_tales.network.EternalTalesModVariables$MapVariables')
    var level = event.server.overworld()
    var vars = etTownMapVars.get(level)
    if (vars.eternaltowngen != 1) {
      vars.eternaltowngen = 1
      vars.syncData(level)
      console.info('[no_town_spawner] eternaltowngen set to 1')
    }
  } catch (e) {
    console.warn('[no_town_spawner] could not set eternaltowngen: ' + e)
  }
})

PlayerEvents.inventoryChanged(ET_TOWN_SPAWNER, function (event) {
  event.item.setCount(0)
})
