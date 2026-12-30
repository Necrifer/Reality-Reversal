
ServerEvents.recipes(event => {
function fluidin (id, vol) {
  // This checks if the string has a # which means it's a tag.
  // If yes, use .slice() to remove the symbol, because game cannot accept it.
  // If no, it means it's just normal ID, just use {id} instead
  return (String(id).startsWith('#')) ? {tag: id.slice(1), amount: vol} : {fluid: id, amount: vol}}
function fluidout (id, vol) {
  return (String(id).startsWith('#')) ? {tag: id.slice(1), amount: vol} : {fluid: id, amount: vol}}
function itemin(id) {
  // No amount needed here because Dissolution Chamber only takes 1 item.
  // Also, doesn't accept tag for output, why? Because IItemstack, not IIngredient...
  return (String(id).startsWith('#')) ? {tag: id.slice(1)} : {item:id}}
function itemout (id, amt) {
  return (String(id).startsWith('#')) ? {tag: id.slice(1), amount: amt} : {item: id, amount: amt}}
function dischamber(input, liqin, volin, output, amountout, time, liqout, volout){
  var recipe = {
    type: 'industrialforegoing:dissolution_chamber',
    input: input.map(id => itemin(id)),
    inputFluid: fluidin(liqin, volin),
    output: {id: output, count: amountout},
    processingTime: time
  }
  if (liqout) recipe.outputFluid = {id: liqout, amount: volout}
  return event.custom(recipe)
}
function idRemove(idremove) {return event.remove({id: idremove})}
idRemove('industrialforegoing:dissolution_chamber/pink_slime_ingot')
dischamber(['ae2:charged_certus_quartz_crystal'], 'minecraft:water', 1000, 'ae2:fluix_crystal', 1, 400, 'kubejs:fluid_charged_fluix', 1000)
dischamber(['kubejs:stellarium_ingot', 'industrialforegoing:pink_slime', 'twilightforest:wrought_iron_bar'],
  'industrialforegoing:pink_slime', 1000, 'industrialforegoing:pink_slime_ingot', 8, 200)
dischamber(['mysticalagriculture:inferium_essence', 'minecraft:dirt', 'twilightforest:wrought_iron_bar', 'botania:manasteel_ingot'],
  'kubejs:fluid_charged_fluix', 1000, 'mysticalagriculture:inferium_farmland', 1, 200)
    event.remove({ id: 'bloodmagic:soul_forge' })
    event.custom({
        type: 'industrialforegoing:dissolution_chamber',
        processingTime: 100,
        input: [
            { item: 'bloodmagic:blankslate' }, { item: 'deeperdarker:sculk_bone' }, { item: 'divinerpg:ender_stone' }, { item: 'deeperdarker:sculk_bone' }, { item: 'minecraft:rotten_flesh' }, { item: 'minecraft:rotten_flesh' }
        ],
        inputFluid: { fluid: 'industrialforegoing:essence', amount: 250 },
        output: { id: 'bloodmagic:soulforge', count: 1 }
    }).id('modpack:industrialforegoing/dissolution_chamber/orange_laser_lens')
})
