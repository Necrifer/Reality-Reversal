ServerEvents.tags('item', event => {
  event.remove('twilightforest:portal/activator', '#c:gems/diamond')
  event.add('c:gems/moonstone', 'excessive_utilities:moon_stone')
  event.add('c:gems/moonstone', 'gaiadimension:moonstone')
  // Cyclic's amber joins Thaumaturge's, so Avaritia's Amber singularity (Re:JAOPCA, #c:gems/amber) accepts it.
  event.add('c:gems/amber', 'cyclic:gem_amber')
  event.add('c:sandstone/venus_sandstone', 'ad_astra:venus_sandstone')
  event.add('c:fluids/sulfuric_acid', 'mekanism:sulfuric_acid')
  event.add('c:fluids/sulfuric_acid', 'nuclearcraft:sulfuric_acid')
  event.add('c:ingots/cobalt', 'valoria:cobalt_ingot')
  event.add('c:ores/cobalt', 'valoria:cobalt_ore')
  event.add('c:ores/cobalt', 'valoria:deepslate_cobalt_ore')
  event.add('c:ingots/quicksilver', 'mna:transmuted_silver')
  event.add('c:ingots/law', 'kubejs:law_ingot')
  event.add('c:ingots/stellarium', 'kubejs:stellarium_ingot')
  event.add('c:ingots/sol_astral', 'kubejs:sol_astral_ingot')
  event.add('c:ingots/modular', 'kubejs:modular_ingot')
  event.add('c:ingots/enchanted', 'excessive_utilities:enchanted_ingot')
  event.add('c:singularity_materials/quicksilver', 'mna:transmuted_silver')
  event.add('c:singularity_materials/onyx', 'spectrum:onyx_shard')
  event.add('c:singularity_materials/moonstone', 'spectrum:moonstone_shard')
  event.add('c:singularity_materials/enderium', 'oritech:enderic_compound')
  event.add('c:singularity_materials/citrine', 'spectrum:citrine_shard')
  event.add('c:singularity_materials/azurite', 'spectrum:refined_azurite')

  // Terramity's, AoA's and Ice and Fire's gems join the shared tags, so Almost Unified turns them into GregTech's.
  const terramityGems = ['ruby', 'sapphire', 'topaz']
  terramityGems.forEach(gem => {
    event.add(`c:gems/${gem}`, `terramity:${gem}`)
    event.add(`c:storage_blocks/${gem}`, `terramity:${gem}_block`)
    // Terramity has no ruby ore
    if (gem !== 'ruby') event.add(`c:ores/${gem}`, [`terramity:${gem}_ore`, `terramity:deepslate_${gem}_ore`])
  })
  event.add('c:storage_blocks/sapphire', ['aoa3:sapphire_block', 'iceandfire:sapphire_block'])

  // "aluminium" and "aluminum" hold the same items (Almost Unified keeps GregTech's).
  const aluminiumForms = {
    'dusts': ['gtceu:aluminium_dust', 'immersiveengineering:dust_aluminum', 'nuclearcraft:aluminum_dust'],
    'gears': ['gtceu:aluminium_gear'],
    'ingots': ['gtceu:aluminium_ingot', 'galacticraftcore:aluminum_ingot', 'immersiveengineering:ingot_aluminum', 'nuclearcraft:aluminum_ingot', 'theoreticalsciences:aluminium_ingot'],
    'nuggets': ['gtceu:aluminium_nugget', 'immersiveengineering:nugget_aluminum', 'nuclearcraft:aluminum_nugget'],
    'plates': ['gtceu:aluminium_plate', 'immersiveengineering:plate_aluminum', 'nuclearcraft:aluminum_plate'],
    'raw_materials': ['gtceu:raw_aluminium', 'immersiveengineering:raw_aluminum'],
    'rods': ['gtceu:aluminium_rod', 'immersiveengineering:stick_aluminum'],
    'storage_blocks': ['gtceu:aluminium_block', 'galacticraftcore:aluminum_block', 'immersiveengineering:storage_aluminum', 'nuclearcraft:aluminum_block', 'theoreticalsciences:aluminium_block'],
    'wires': ['immersiveengineering:wire_aluminum']
  }
  Object.keys(aluminiumForms).forEach(form => {
    event.add(`c:${form}/aluminium`, aluminiumForms[form])
    event.add(`c:${form}/aluminum`, aluminiumForms[form])
  })
  const rawAluminiumBlocks = ['gtceu:raw_aluminium_block', 'immersiveengineering:raw_block_aluminum']
  event.add('c:storage_blocks/raw_aluminium', rawAluminiumBlocks)
  event.add('c:storage_blocks/raw_aluminum', rawAluminiumBlocks)
})
ServerEvents.tags('block', event => {
  
  event.add('minecraft:mineable/pickaxe', 'dimdoors:unravelled_fabric')

  const nullBlack = 'voidscape:null_black'
  const nullWhite = 'voidscape:null_white'
  event.add('minecraft:mineable/pickaxe', nullWhite)
  event.add('minecraft:needs_diamond_tool', nullWhite)
  event.add('minecraft:mineable/pickaxe', nullBlack)
  event.add('minecraft:needs_diamond_tool', nullBlack)
})
