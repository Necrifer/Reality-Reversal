// Converted from mekanism.js for Minecraft 1.21.1 NeoForge.
ServerEvents.recipes(event => {
const combiner =event.recipes.mekanismCombining //Combining recipes
const crusher = event.recipes.mekanismCrushing //crushing, enriching, smelting recipes
const infuse = event.recipes.mekanismMetallurgicInfusing //metallurgic infusion only
const inject = event.recipes.mekanismPurifying //compress, purify, injecting recipe
const saw = event.recipes.mekanismSawing
crusher('immersiveengineering:dust_coke', 'immersiveengineering:coal_coke')
crusher('spectrum:amethyst_powder', 'amethyst_block')
crusher('spectrum:topaz_powder', 'spectrum:topaz_block')
crusher('spectrum:citrine_powder', 'spectrum:citrine_block')
crusher('spectrum:onyx_powder', 'spectrum:onyx_block')
crusher('spectrum:moonstone_powder', 'spectrum:moonstone_block')
inject('immersiveengineering:coal_coke', 'coal', 'mekanism:oxygen')
infuse('mekanism:basic_control_circuit', '#c:ingots/osmium', 'mekanism:redstone', true)
combiner('gtceu:chaos_infused_dust',  'gaiadimension:white_opal', 'gaiadimension:green_opal');
});