// GregTech recipes that make or use Taint, Chaos Infused and Chronomatic Glass.
// Raw JSON in GregTech 7.5.3's own format, because its KubeJS support does not work with KubeJS 7.
//   items:  'id', '5x id' or '#tag'     fluids: '1000x id' or '1000x #tag'
//   circuit: programmed circuit number  mold: item that is not used up  temp: Electric Blast Furnace temperature
//   chanced: [item, chance out of 10000]
// Ported from gt_ebf.js, gt_multis_recipes.js and gt_recipechanges.js; the frame and rotor recipes replace GregTech's own.
ServerEvents.recipes(event => {
  if (!Platform.isLoaded('gtceu')) return

  function split(text) {
    var match = /^(?:(\d+)x )?(#?)(.+)$/.exec(text)
    return { count: match[1] ? Number(match[1]) : 1, tag: match[2] === '#', id: match[3] }
  }
  function content(value, chance) {
    return { content: value, chance: chance === undefined ? 10000 : chance, maxChance: 10000, tierChanceBoost: 0 }
  }
  function item(text, chance) {
    var part = split(text)
    if (!part.tag && !Item.exists(part.id)) throw new Error('no item ' + part.id)
    return content({ type: 'gtceu:sized', count: part.count, ingredient: part.tag ? { tag: part.id } : { item: part.id } }, chance)
  }
  function fluid(text) {
    var part = split(text)
    if (!part.tag && !Fluid.exists(part.id)) throw new Error('no fluid ' + part.id)
    return content({ amount: part.count, value: [part.tag ? { tag: part.id } : { fluid: part.id }] })
  }

  function add(machine, id, recipe) {
    try {
      var itemsIn = (recipe.items || []).map(text => item(text))
      if (recipe.mold) itemsIn.push(item(recipe.mold, 0))
      if (recipe.circuit !== undefined) itemsIn.push(content({ type: 'gtceu:circuit', configuration: recipe.circuit }, 0))
      var itemsOut = (recipe.out || []).map(text => item(text))
      ;(recipe.chanced || []).forEach(entry => itemsOut.push(item(entry[0], entry[1])))
      var fluidsIn = (recipe.fluids || []).map(text => fluid(text))
      var fluidsOut = (recipe.fluidsOut || []).map(text => fluid(text))

      var inputs = {}, outputs = {}
      if (itemsIn.length) inputs.item = itemsIn
      if (fluidsIn.length) inputs.fluid = fluidsIn
      if (itemsOut.length) outputs.item = itemsOut
      if (fluidsOut.length) outputs.fluid = fluidsOut
      event.custom({
        type: 'gtceu:' + machine,
        duration: recipe.time,
        inputs: inputs,
        outputs: outputs,
        tickInputs: { eu: [content(recipe.eu)] },
        tickOutputs: {},
        data: recipe.temp ? { ebf_temp: recipe.temp } : {}
      }).id(id)
    } catch (error) {
      console.error('[gt_taint_chaos] ' + id + ' was skipped: ' + error)
    }
  }
  // GregTech copies its own Chemical Reactor recipes to the Large Chemical Reactor; JSON recipes need both.
  function chemical(name, recipe) {
    add('chemical_reactor', 'modpack:' + name, recipe)
    add('large_chemical_reactor', 'modpack:' + name + '_large', recipe)
  }

  // Taint
  add('electric_blast_furnace', 'modpack:gtceu/taint_ingot', { circuit: 1, items: ['gtceu:taint_dust'], fluids: ['1200x #c:deuterium'], out: ['gtceu:taint_ingot'], time: 200, eu: 480, temp: 2200 })
  chemical('more_taint_dust', { items: ['kubejs:taint_ore'], fluids: ['100x dimdoors:eternal_fluid'], out: ['32x gtceu:taint_dust'], time: 200, eu: 480 })
  chemical('gtceu/gallium_arsenide_dust', { items: ['3x gtceu:taint_dust', 'minecraft:resin_brick'], fluids: ['500x kubejs:instability'], out: ['5x gtceu:gallium_arsenide_dust', '3x nuclearcraft:berkelium_247'], fluidsOut: ['200x kubejs:faint_arcane'], time: 150, eu: 512 })
  add('centrifuge', 'modpack:taint_dust/centrifuge', { items: ['32x gtceu:taint_dust'], out: ['8x jaopca:dusts.ostrum', '8x jaopca:dusts.desh', '2x kubejs:seeneyes2'], chanced: [['2x gtceu:sphalerite_dust', 3333], ['2x gtceu:grossular_dust', 3333], ['5x gtceu:bismuth_dust', 3333]], time: 300, eu: 500 })
  add('lathe', 'modpack:taint_rod/lathe', { items: ['gtceu:taint_ingot'], out: ['2x gtceu:taint_rod'], time: 100, eu: 256 })

  // Chaos Infused
  add('electric_blast_furnace', 'modpack:gtceu/chaos_infused_ingot', { circuit: 1, items: ['gtceu:chaos_infused_dust'], fluids: ['1200x kubejs:molten_chaos'], out: ['gtceu:chaos_infused_ingot'], time: 200, eu: 480, temp: 1200 })
  add('large_chemical_reactor', 'modpack:gtceu/semi_unstable_nugget', { circuit: 1, items: ['gtceu:chaos_infused_dust', 'kubejs:eyes3'], fluids: ['2000x dimdoors:leak'], out: ['excessive_utilities:semi_unstable_nugget', '5x spectrum:downstone_fragments'], fluidsOut: ['2880x gtceu:chaos_infused'], time: 200, eu: 512 })
  add('electrolyzer', 'modpack:gtceu/chaos_infused_dust', { circuit: 1, items: ['excessive_utilities:block_of_demon_metal'], fluids: ['144x gtceu:chaos_infused'], out: ['gtceu:chaos_infused_dust', 'gaiadimension:hot_dust', 'jaopca:dusts.cherenkov_quartz'], chanced: [['2x nuclear_radiation:fallout_dust', 1]], fluidsOut: ['200x voidscape:voidic_source'], time: 2500, eu: 128 })
  add('assembler', 'modpack:gtceu/chaos_infused_frame', { circuit: 4, items: ['2x gtceu:chaos_infused_ingot'], out: ['gtceu:chaos_infused_frame'], time: 64, eu: 7 })
  add('extruder', 'modpack:gtceu/chaos_infused_rotor', { mold: 'gtceu:rotor_extruder_mold', items: ['4x gtceu:chaos_infused_ingot'], out: ['gtceu:chaos_infused_rotor'], time: 400, eu: 64 })

  // Chronomatic Glass (the ingot is Nexus Addon's)
  add('large_chemical_reactor', 'modpack:gtceu/eyes1', { circuit: 1, items: ['cataclysm:witherite_ingot', '3x excessive_utilities:moon_stone'], fluids: ['2000x gaiadimension:mineral_water_still'], out: ['kubejs:eyes1', 'gtna:chronomatic_glass_ingot'], fluidsOut: ['500x gtceu:distilled_water'], time: 2000, eu: 512 })
})
