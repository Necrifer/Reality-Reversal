ServerEvents.recipes(event => {
  event.remove({id: 'nuclearcraft:fluid_enricher/technical_water'})
  event.remove({id: 'nuclearcraft:crystallizer/salt'})
  const replace = (result, oldin, newin) => {event.replaceInput({output:Item.of(result)}, oldin, newin)}
  replace('nuclearcraft:heat_exchanger_controller', 'bucket', 'barrier' )
  //NuclearCraft reads tags as {tag, amount}, and items as {id, amount}
  //Because why make things easy, right?
  function idRemoval(idremove) {return event.remove({id: idremove})}
  function nuclearfluid (id, vol) {
    return (String(id).startsWith('#')) ? {tag: id.slice(1), amount: vol} : {fluid: id, amount: vol}}
  function nuclearitem (id, count) {
    return (String(id).startsWith('#')) ? {tag: id.slice(1), count: count} : {item: id, count: count}
  }
  function chemreactor (input, volin, input2, volin2, output, time, rf) {
    return event.custom({
      type: 'nuclearcraft:chemical_reactor',
      fluid_inputs: [nuclearfluid(input, volin), nuclearfluid(input2, volin2)],
      fluid_outputs: output.map(([id, vol]) => nuclearfluid(id, vol)),
      process_time: time,
      energy_per_tick: rf
    })
  }
  function melter(itemin, countin, out1, vol1){
    return event.custom({
      type: 'nuclearcraft:melter',
      item_inputs: [nuclearitem(itemin, countin)],
      fluid_outputs: [nuclearfluid(out1, vol1)],
      process_time: 600,
      energy_per_tick: 200
    })
  }
  
  function fluidinfuse(fluidin, volin, itemin, countin, itemout, countout) {
    return event.custom({
      type: 'nuclearcraft:fluid_infuser',
      fluid_inputs: [nuclearfluid(fluidin, volin)],
      item_inputs: [nuclearitem(itemin, countin)],
      item_outputs: [nuclearitem(itemout,countout)],
      process_time: 600,
      energy_per_tick: 200
    })
  }
  function fluidenrich(fluidin, volin, itemin, countin, fluidout, volout) {
    return event.custom({
      type: 'nuclearcraft:fluid_enricher',
      fluid_inputs: [nuclearfluid(fluidin, volin)],
      item_inputs: [nuclearitem(itemin, countin)],
      fluid_outputs: [nuclearfluid(fluidout, volout)],
      process_time: 600,
      energy_per_tick: 200
    })
  }
  function pressuriser(input, count1, output, count2) {
    return event.custom({
      type: 'nuclearcraft:pressurizer',
      item_inputs: [nuclearitem(input, count1)],
      item_outputs: [nuclearitem(output, count2)],
      process_time: 200,
      energy_per_tick: 50
    })
  }
  function fusionreact(energy, reactant1,volin1,reactant2,volin2, temp, liq1,vol1,liq2,vol2,liq3,vol3,liq4,vol4, time){
    return event.custom({
      type: 'nuclearcraft:fusion_reactor',
      energy: energy,
      input_a: nuclearfluid(reactant1, volin1),
      input_b: nuclearfluid(reactant2, volin2),
      optimal_temperature: temp,
      outputs: [nuclearfluid(liq1, vol1), nuclearfluid(liq2, vol2), nuclearfluid(liq3, vol3), nuclearfluid(liq4, vol4)],
      process_time: time
    })
  }
  function alloysmelt(input1, count1, input2, count2, output, count3) {
    return event.custom({
      type: 'nuclearcraft:alloy_smelter',
      item_inputs: [nuclearitem(input1, count1),nuclearitem(input2, count2)],
      item_outputs: [nuclearitem(output, count3)],
      process_time: 200,
      energy_per_tick: 50
    })
  }
  function extractor(input1, count1, output1, count2, output2, count3) {
    return event.custom({
      type: 'nuclearcraft:extractor',
      item_inputs: [nuclearitem(input1, count1)],
      item_outputs: [nuclearitem(output1, count2)],
      fluid_outputs: [nuclearfluid(output2, count3)],
      process_time: 200,
      energy_per_tick: 50
    })
  }
  function assembler(input, output, count) {
    return event.custom({
      type: 'nuclearcraft:assembler',
      // .map function is used here as it accepts up to 6 inputs.
      // nuclearitem function can only take one at a time.
      item_inputs: input.map(([id, int]) => nuclearitem(id, int)),
      item_outputs: [nuclearitem(output, count)],
      process_time: 200,
      energy_per_tick: 50
    })
  }
  function manufactory(input1, count1, output, count2) {
    return event.custom({
      type: 'nuclearcraft:manufactory',
      item_inputs: [nuclearitem(input1, count1)],
      item_outputs: [nuclearitem(output, count2)],
      process_time: 200,
      energy_per_tick: 50
    })
  }
  function ingotform(fluid, amt, output, count) {
    return event.custom({
      type: 'nuclearcraft:ingot_former', 
      fluid_inputs: [nuclearfluid(fluid, amt)],
      item_outputs: [nuclearitem(output, count)],
      process_time: 300,
      energy_per_tick: 100
    })
  }
  fusionreact(15000000, '#c:tritium', 2500, 'nuclearcraft:molten_europium_155', 5, 1.6883E10, 'kubejs:instability', 2500, 'nuclearcraft:irradiated_boron', 1500, 'nuclearcraft:molten_polonium', 1500, 'nuclearcraft:helium_3', 2500, 2000)
  fusionreact(25000000, 'kubejs:eden_fluid', 500, '#c:hydrogen', 5000, 1.6883E10, 'kubejs:faint_arcane', 500, 'nuclearcraft:irradiated_lithium', 1500, 'nuclearcraft:molten_curium_243', 10, 'nuclearcraft:molten_curium_245', 5, 2000)
  idRemoval('nuclearcraft:fusion_reactor_casing')
  idRemoval('nuclearcraft:irradiator/platinum_to_neutronium')
  idRemoval('nuclearcraft:basic_rf_amplifier')
  idRemoval('nuclearcraft:basic_electromagnet')
  idRemoval('nuclearcraft:fusion_reactor_connector')
  // double square brackets used here due to .map function used to map output to each array element.
  // without it .map will try to treat the fluidID and volume as separate arguments, resulting in an error.
  chemreactor('#c:sulfuric_acid', 1200, '#c:oxygen', 1000, [['nuclearcraft:sulfur_dioxide', 1000,]], 350, 150)
  melter('auroral:aurora_shard', 9, 'kubejs:aurorial_call', 5)
  melter('divinerpg:frosted_allure', 1, 'nuclearcraft:cryotheum', 2000)
  fluidenrich('kubejs:aurorial_call', 1000, 'twilightforest:aurora_block', 32, 'kubejs:aurorial_call', 1100)
  fluidenrich('water', 3000, 'astralsorcery:resonating_gem', 1, 'nuclearcraft:technical_water', 200)
  fluidenrich('nuclearcraft:technical_water', 500, 'witherstormmod:withered_flesh', 2, 'gaiadimension:mineral_water_still', 250)
  fluidinfuse('kubejs:aurorial_call', 1500,'enderio:dark_steel_ingot', 5,  'auroral:shimmersteel_ingot', 1)
  fluidinfuse('kubejs:aurorial_call', 400,'botania:black_lotus', 5,  'auroral:aurora_shard', 1)
  fluidinfuse('kubejs:aurorial_call', 400, 'auroral:woven_leather', 5, 'auroral:shimmerweave_fabric', 1)
  fluidinfuse('nuclearcraft:cryotheum', 144, '#c:stones', 1, 'divinerpg:frozen_stone', 1)
  fluidinfuse('nuclearcraft:oxygen', 1200,'#c:ingots/copper', 1,  'gtceu:annealed_copper_ingot', 1)
  fluidinfuse('nuclearcraft:technical_water', 200, 'gtceu:chaos_infused_block', 1,  'gtceu:chaos_infused_ingot', 9)
  fluidinfuse('nuclearcraft:cryotheum', 1200, 'ad_astra:mars_stone', 1, 'ad_astra:mars_ice_shard_ore', 1)
  fluidinfuse('nuclearcraft:cryotheum', 1200, 'botania:bifrost_dirt', 1, 'gtceu:chaos_infused_ingot', 9)
  ingotform('bigreactors:magentite', 144, 'bigreactors:magentite_ingot', 1)
  ingotform('bigreactors:cyanite', 144, 'bigreactors:cyanite_ingot', 1)
  pressuriser('oritech:plutonium_dust', 9, 'mekanism:pellet_plutonium', 1)
  pressuriser('gtceu:hematite_dust', 9, 'gaiadimension:hematite', 1)
  pressuriser('gtceu:chaos_infused_ingot', 1, 'gtceu:chaos_infused_plate', 1)
  alloysmelt('ae2:charged_certus_quartz_crystal', 4, 'botania:terrasteel_ingot', 2, 'extendedcrafting:crystaltine_ingot', 4)
  extractor('ad_astra:moon_stone', 1, 'air', 1,'nuclearcraft:deuterium', 1200)
  extractor('ad_astra:moon_sand', 1, 'air', 1, 'nuclearcraft:deuterium', 1200)
  //Remember assembler has 6 input slots!
  // Same reason as chemical reactor for the double square brackets.
  assembler([['gtceu:hv_machine_hull', 1], ['enderio:fluid_tank', 1], ['mmcr:fluid_output_hatch_tiny', 1]], 'gtceu:hv_output_hatch', 1)
  assembler([['gtceu:hv_machine_hull', 1], ['enderio:fluid_tank', 1], ['mmcr:item_input_bus_tiny', 1]], 'gtceu:hv_input_bus', 1)
  assembler([['gtceu:hv_machine_hull', 1], ['mekanism:ultimate_universal_cable', 5], ['kubejs:stellarium_ingot', 3], ['mmcr:energy_input_hatch_tiny', 1]], 'gtceu:hv_energy_input_hatch', 1)
  assembler([['gtceu:hv_machine_hull', 1], ['nuclearcraft:pipe', 5], ['kubejs:stellarium_ingot', 3], ['mmcr:energy_output_hatch_tiny', 1]], 'gtceu:hv_energy_output_hatch', 1)
  manufactory('kubejs:eyes2', 1, 'kubejs:seeneyes2', 4)
})
