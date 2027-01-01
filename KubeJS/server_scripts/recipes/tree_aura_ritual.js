// Nature's Aura recipes: Ritual of the Forest (tree ritual) and Altar of Birthing (animal spawner).
ServerEvents.recipes(event => {
  // treeritual(output, [up to 8 ingredients], sapling, time in ticks)
  function treeritual(output, inputs, sapling, time) {
    const name = String(Item.of(output).id).replace(':', '/')
    return event.recipes.naturesaura.tree_ritual(output, inputs, sapling, time).id('modpack:tree_ritual/' + name)
  }

  treeritual('mysticalagriculture:supremium_farmland', [
    'minecraft:dirt',
    'mysticalagriculture:supremium_essence',
    'twilightforest:wrought_iron_bar'
  ], 'minecraft:oak_sapling', 200)

  treeritual('mysticalagriculture:machine_frame', [
    'rftoolsbase:machine_frame',
    'enderio:vibrant_gear',
    'kubejs:law_ingot',
    'mysticalagriculture:supremium_essence',
    'bigreactors:blutonium_ingot'
  ], 'minecraft:oak_sapling', 200)

  treeritual('minecraft:creaking_heart', [
    'minecraft:pale_oak_log',
    'mysticalagriculture:soulium_ingot', // was malum:soulwood_log
    'dog:draconic_soul_fragment',
    'gtceu:taint_dust',
    'nuclearcraft:polonium_dust'
  ], 'minecraft:oak_sapling', 200)
  treeritual('minecraft:pale_oak_sapling', [
    'gtceu:taint_dust',
    'thaumaturge:greatwood',
    'dog:draconic_soul_fragment',
    'gtceu:taint_dust',
    'nuclearcraft:polonium_dust'
  ], 'spectrum:cyan_sapling', 200)

  // animal_spawner(entity, [ingredients], aura = 10000, time = 120)
  event.recipes.naturesaura.animal_spawner('minecraft:sulfur_cube', ['#c:dusts/sulfur', 'aether:life_shard']) // was malum:sacred_spirit
    .id('modpack:animal_spawner/sulfur_cube')
})
