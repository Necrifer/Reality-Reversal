// GregTech's hand-written crafting recipes, which Legacy Connector 0.6.3 drops when it converts GregTech 7.5.3
// (CraftingRecipeLoader and CustomToolRecipes). Same recipe IDs as GregTech: a recipe that exists is left alone,
// so this file does nothing once Legacy Connector keeps them.
//   ingredient: 'id', '#tag' or a list of IDs        output: 'id' or '5x id'
//   lower-case letters are GregTech tools (see TOOLS)
// Different from GregTech on purpose:
//   - programmed circuit: the pack has its own recipe (recipe_changes.js)
//   - treated wood planks: same layout as Immersive Engineering's treated wood; Tinkers' casting basin and the Chemical Bath make them
//   - universal fluid cell: made two at a time, one cell alone is the recipe that empties it
//   - molds: 1.21.1 no longer tells a crafting table recipe where in the grid it lies, so the five casting molds that
//     only differed by that have the hammer in another place
//   - flint knife: laid diagonally, Farmer's Delight's flint knife has the upright layout
ServerEvents.recipes(event => {
  if (!Platform.isLoaded('gtceu')) return

  var TOOLS = {
    d: 'screwdrivers', f: 'files', h: 'hammers', k: 'knives', s: 'saws', w: 'wrenches', x: 'wire_cutters'
  }
  var known = {}
  event.findRecipeIds({ id: /^gtceu:(shaped|shapeless|smelting|crafting)\/.*/ }).forEach(id => { known[String(id)] = true })
  var added = 0

  function ingredient(value) {
    if (Array.isArray(value)) return value.map(entry => ingredient(entry))
    if (value.charAt(0) === '#') return { tag: value.substring(1) }
    if (!Item.exists(value)) throw new Error('no item ' + value)
    return { item: value }
  }
  function tool(letter) {
    return { tag: 'gtceu:tools/crafting_' + TOOLS[letter] }
  }
  function keyOf(pattern, keys) {
    var key = {}
    pattern.join('').split('').forEach(letter => {
      if (letter === ' ' || key[letter]) return
      if (keys[letter]) key[letter] = ingredient(keys[letter])
      else if (TOOLS[letter]) key[letter] = tool(letter)
      else throw new Error('no ingredient for ' + letter)
    })
    return key
  }
  function output(text) {
    var match = /^(?:(\d+)x )?(.+)$/.exec(text)
    if (!Item.exists(match[2])) throw new Error('no item ' + match[2])
    return { id: match[2], count: match[1] ? Number(match[1]) : 1 }
  }
  // make() is called only when GregTech's own recipe is missing
  function add(path, make) {
    var id = 'gtceu:' + path
    if (known[id]) return
    try {
      make().id(id)
      added++
    } catch (error) {
      console.error('[gt_lost_crafting] ' + id + ' was skipped: ' + error)
    }
  }
  function shaped(name, out, pattern, keys) {
    add('shaped/' + name, () => event.custom({
      type: 'minecraft:crafting_shaped', category: 'misc', pattern: pattern, key: keyOf(pattern, keys || {}), result: output(out)
    }))
  }
  function shapeless(name, out, inputs) {
    add('shapeless/' + name, () => event.custom({
      type: 'minecraft:crafting_shapeless', category: 'misc', result: output(out),
      ingredients: inputs.map(value => value.length === 1 ? tool(value) : ingredient(value))
    }))
  }
  function smelting(name, out, input, experience) {
    add('smelting/' + name, () => event.custom({
      type: 'minecraft:smelting', category: 'misc', ingredient: ingredient(input), result: output(out), experience: experience, cookingtime: 200
    }))
  }
  // Not mirrored: with the tool on the other side it is another mold
  function mold(name, out, base, pattern) {
    add('shaped/' + name, () => event.custom({
      type: 'kubejs:shaped', category: 'misc', 'kubejs:mirror': false, pattern: pattern, key: keyOf(pattern, { S: base }), result: output(out)
    }))
  }
  // The result takes over the charge of the battery
  function electric(name, out, battery, pattern, keys, nbt) {
    add('shaped/' + name, () => {
      keys.B = battery
      var result = { item: output(out).id }
      if (nbt) result.nbt = nbt
      return event.custom({
        type: 'gtceu:crafting_shaped_energy_transfer', pattern: pattern, key: keyOf(pattern, keys),
        overrideCharge: false, transferMaxCharge: true, chargeIngredient: ingredient(battery), result: result
      })
    })
  }

  // ---- Pipes and ducts ----
  ;[['wood', 'wooden', '#minecraft:planks'], ['treated_wood', 'treated_wooden', 'gtceu:treated_wood_planks']].forEach(wood => {
    shaped('small_' + wood[1] + '_pipe', 'gtceu:' + wood[0] + '_small_fluid_pipe', ['sWm'], { W: wood[2], m: '#gtceu:tools/crafting_mallets' })
    shaped('normal_' + wood[1] + '_pipe', 'gtceu:' + wood[0] + '_normal_fluid_pipe', ['WWW', 's m'], { W: wood[2], m: '#gtceu:tools/crafting_mallets' })
    shaped('large_' + wood[1] + '_pipe', 'gtceu:' + wood[0] + '_large_fluid_pipe', ['WWW', 's m', 'WWW'], { W: wood[2], m: '#gtceu:tools/crafting_mallets' })
  })
  ;[['steel', 2], ['stainless_steel', 4], ['tungsten_steel', 8]].forEach(metal => {
    var plate = { X: '#c:plates/' + metal[0] }
    shaped('small_duct_' + metal[0], metal[1] * 2 + 'x gtceu:small_duct_pipe', ['w', 'X', 'h'], plate)
    shaped('medium_duct_' + metal[0], metal[1] + 'x gtceu:normal_duct_pipe', [' X ', 'wXh', ' X '], plate)
    shaped('large_duct_' + metal[0], metal[1] + 'x gtceu:large_duct_pipe', ['XwX', 'X X', 'XhX'], plate)
    shaped('huge_duct_' + metal[0], metal[1] + 'x gtceu:huge_duct_pipe', ['XwX', 'X X', 'XhX'], { X: '#c:double_plates/' + metal[0] })
  })

  // ---- Filters ----
  ;[
    ['item_filter', 'item_filter', 'steel'],
    ['fluid_filter_lapis', 'fluid_filter', 'lapis'],
    ['fluid_filter_lazurite', 'fluid_filter', 'lazurite'],
    ['fluid_filter_sodalite', 'fluid_filter', 'sodalite'],
    ['tag_filter_olivine', 'item_tag_filter', 'olivine'],
    ['tag_filter_emerald', 'item_tag_filter', 'emerald'],
    ['fluid_tag_filter', 'fluid_tag_filter', 'amethyst']
  ].forEach(filter => {
    shaped(filter[0], 'gtceu:' + filter[1], ['XXX', 'XYX', 'XXX'], { X: '#c:foils/zinc', Y: '#c:plates/' + filter[2] })
  })
  shaped('item_smart_filter_olivine', 'gtceu:item_smart_filter', ['XEX', 'XCX', 'XEX'], { X: '#c:foils/zinc', C: '#gtceu:circuits/lv', E: '#c:plates/ruby' })
  shaped('filter_casing', 'gtceu:filter_casing', ['BBB', 'III', 'MFR'], {
    B: 'minecraft:iron_bars', I: 'gtceu:item_filter', M: 'gtceu:mv_electric_motor', F: '#c:frames/steel', R: '#c:rotors/steel'
  })
  shaped('filter_casing_sterile', 'gtceu:sterilizing_filter_casing', ['BEB', 'ISI', 'MFR'], {
    B: 'gtceu:polybenzimidazole_large_fluid_pipe', E: 'gtceu:zpm_emitter', I: 'gtceu:item_filter', S: 'gtceu:blacklight',
    M: 'gtceu:zpm_electric_motor', F: '#c:frames/tritanium', R: '#c:rotors/naquadah_alloy'
  })

  // ---- Bricks and materials ----
  shaped('plank_to_wooden_shape', 'gtceu:empty_wooden_form', [' X', 's '], { X: '#minecraft:planks' })
  shaped('wooden_shape_brick', 'gtceu:brick_wooden_form', ['k ', ' X'], { X: 'gtceu:empty_wooden_form' })
  shaped('compressed_coke_clay', '3x gtceu:compressed_coke_clay', ['XXX', 'SYS', 'SSS'], { Y: 'gtceu:brick_wooden_form', X: 'minecraft:clay_ball', S: '#minecraft:sand' })
  shapeless('fireclay_dust', '2x gtceu:fireclay_dust', ['#c:dusts/brick', '#c:dusts/clay'])
  smelting('coke_oven_brick', 'gtceu:coke_oven_brick', 'gtceu:compressed_coke_clay', 0.3)
  smelting('fireclay_brick', 'gtceu:firebrick', 'gtceu:compressed_fireclay', 0.3)
  smelting('wrought_iron_nugget', 'gtceu:wrought_iron_nugget', '#c:nuggets/iron', 0)
  shapeless('nugget_disassembling_iron', '9x minecraft:iron_nugget', ['minecraft:iron_ingot', 's'])
  ;[['rubber', 'rubber'], ['silicone_rubber', 'silicone_rubber'], ['styrene_rubber', 'styrene_butadiene_rubber']].forEach(rubber => {
    shaped(rubber[0] + '_ring', 'gtceu:' + rubber[1] + '_ring', ['k', 'X'], { X: '#c:plates/' + rubber[1] })
  })
  shapeless('iron_magnetic_stick', 'gtceu:magnetic_iron_rod', ['#c:rods/iron', '#c:dusts/redstone', '#c:dusts/redstone', '#c:dusts/redstone', '#c:dusts/redstone'])
  shaped('powderbarrel', 'gtceu:powderbarrel', ['PSP', 'GGG', 'PGP'], { P: '#c:plates/wood', S: 'minecraft:string', G: '#c:dusts/gunpowder' })

  // ---- Components ----
  shaped('component_grinder_diamond', 'gtceu:diamond_grinding_head', ['XSX', 'SDS', 'XSX'], { X: '#c:dusts/diamond', S: '#c:double_plates/steel', D: '#c:gems/diamond' })
  shaped('component_grinder_tungsten', 'gtceu:tungsten_grinding_head', ['WSW', 'SDS', 'WSW'], { W: '#c:plates/tungsten', S: '#c:double_plates/vanadium_steel', D: '#c:gems/diamond' })
  ;['iron', 'steel'].forEach(metal => {
    shaped('minecart_wheels_' + metal, 'gtceu:' + metal + '_minecart_wheels', [' h ', 'RSR', ' w '], { R: '#c:rings/' + metal, S: '#c:rods/' + metal })
  })
  shaped('solar_panel_basic', 'gtceu:solar_panel', ['WGW', 'CPC'], { W: 'gtceu:silicon_wafer', G: 'minecraft:glass_pane', C: '#gtceu:circuits/lv', P: 'gtceu:carbon_fiber_plate' })
  shaped('solar_panel_ulv', 'gtceu:ulv_solar_panel', ['WGW', 'CAC', 'P P'], {
    W: 'gtceu:phosphorus_wafer', G: '#c:glass_panes', C: '#gtceu:circuits/hv', P: '#c:plates/gallium_arsenide', A: 'gtceu:graphene_quadruple_wire'
  })
  shaped('solar_panel_lv', 'gtceu:lv_solar_panel', ['WGW', 'CAC', 'P P'], {
    W: 'gtceu:naquadah_wafer', G: 'gtceu:tempered_glass', C: '#gtceu:circuits/luv', P: '#c:plates/indium_gallium_phosphide', A: 'gtceu:graphene_hex_wire'
  })
  shaped('universal_fluid_cell', '2x gtceu:universal_fluid_cell', ['CC'], { C: 'gtceu:fluid_cell' })
  shaped('universal_fluid_cell_revert', '2x gtceu:fluid_cell', ['CC'], { C: 'gtceu:universal_fluid_cell' })
  shaped('blacklight', 'gtceu:blacklight', ['SPS', 'GRG', 'CPK'], {
    S: '#c:screws/tungsten_carbide', P: '#c:plates/tungsten_carbide', G: 'gtceu:laminated_glass', R: '#c:springs/europium', C: '#gtceu:circuits/iv', K: 'gtceu:platinum_single_cable'
  })
  shaped('gravitation_engine', 'gtceu:gravitation_engine_unit', ['ESE', 'POP', 'ESE'], {
    E: 'gtceu:luv_emitter', S: 'gtceu:osmium_quadruple_wire', P: '#c:double_plates/iridium', O: 'gtceu:lapotronic_energy_orb'
  })
  add('crafting/facade_cover', () => event.custom({ type: 'gtceu:crafting_facade_cover', category: 'misc' }))

  // ---- Molds ----
  shaped('shape_empty', 'gtceu:empty_mold', ['hf', 'PP', 'PP'], { P: '#c:plates/steel' })
  ;[
    // name, item, made from, layout (x: wire cutter)
    ['bottle', 'bottle', 'ring', [' x', 'S ']],
    ['gear', 'gear', 'ring', ['x ', ' S']],
    ['block', 'block', 'ingot', ['x ', ' S']],
    ['pipe_huge', 'huge_pipe', 'bolt', ['S ', ' x']],
    ['pipe_large', 'large_pipe', 'bolt', ['Sx']],
    ['pipe_normal', 'normal_pipe', 'bolt', [' x', 'S ']],
    ['pipe_small', 'small_pipe', 'bolt', ['x', 'S']],
    ['pipe_tiny', 'tiny_pipe', 'bolt', ['x ', ' S']],
    ['wire', 'wire', 'rod', ['x', 'S']],
    ['ingot', 'ingot', null, ['x ', ' S']],
    ['cell', 'cell', 'ring', ['Sx']],
    ['ring', 'ring', null, ['S', 'x']],
    ['bolt', 'bolt', 'rod', ['x ', ' S']],
    ['rod', 'rod', null, ['Sx']],
    ['plate', 'plate', 'foil', ['x ', ' S']],
    ['gear_small', 'small_gear', 'ring', ['x', 'S']],
    ['foil', 'foil', null, ['S ', ' x']],
    ['rotor', 'rotor', null, [' S', 'x ']]
  ].forEach(shape => {
    mold('shape_extruder_' + shape[0], 'gtceu:' + shape[1] + '_extruder_mold', shape[2] ? 'gtceu:' + shape[2] + '_extruder_mold' : 'gtceu:empty_mold', shape[3])
  })
  ;[
    // name, item, layout (h: hammer)
    ['rotor', 'rotor', [' h', 'S ']],
    ['gear_small', 'small_gear', ['h S']],
    ['name', 'name', ['  S', '   ', 'h  ']],
    ['anvil', 'anvil', [' S', '  ', 'h ']],
    ['cylinder', 'cylinder', ['S', ' ', 'h']],
    ['nugget', 'nugget', ['S h']],
    ['block', 'block', ['hS']],
    ['ball', 'ball', [' S', 'h ']],
    ['ingot', 'ingot', ['S', 'h']],
    ['bottle', 'bottle', ['S ', ' h']],
    ['gear', 'gear', ['Sh']],
    ['plate', 'plate', ['h', 'S']],
    ['pipe_large', 'large_pipe', ['h ', ' S']],
    // Hammer moved: GregTech's layouts are those of plate, block, plate, rotor and gear
    ['pill', 'pill', ['h', ' ', 'S']],
    ['pipe_huge', 'huge_pipe', ['  h', '   ', 'S  ']],
    ['pipe_normal', 'normal_pipe', [' h', '  ', 'S ']],
    ['pipe_small', 'small_pipe', ['h ', '  ', ' S']],
    ['pipe_tiny', 'tiny_pipe', ['h  ', '   ', '  S']]
  ].forEach(shape => {
    mold('shape_mold_' + shape[0], 'gtceu:' + shape[1] + '_casting_mold', 'gtceu:empty_mold', shape[2])
  })

  // ---- Armor and gear ----
  var carbon = 'gtceu:carbon_fiber_plate', crystal = 'gtceu:energy_crystal'
  shaped('nano_saber', 'gtceu:nano_saber', ['PIC', 'PIC', 'XEX'], { P: '#c:plates/platinum', I: '#c:plates/ruridit', C: carbon, X: '#gtceu:circuits/ev', E: crystal })
  shaped('nightvision_goggles', 'gtceu:nightvision_goggles', ['CSC', 'RBR', 'LdL'], {
    C: '#gtceu:circuits/ulv', S: '#c:screws/steel', R: '#c:rings/rubber', B: 'gtceu:lv_sodium_battery', L: '#c:lenses/glass'
  })
  shaped('fluid_jetpack', 'gtceu:liquid_fuel_jetpack', ['xCw', 'SUS', 'RIR'], {
    C: '#gtceu:circuits/lv', S: 'gtceu:steel_fluid_cell', U: 'gtceu:lv_electric_pump', R: '#c:rotors/lead', I: 'gtceu:potin_small_fluid_pipe'
  })
  shaped('electric_jetpack', 'gtceu:electric_jetpack', ['xCd', 'TBT', 'I I'], {
    C: '#gtceu:circuits/mv', T: 'gtceu:power_thruster', B: 'gtceu:mv_lithium_battery', I: 'gtceu:annealed_copper_double_wire'
  })
  shaped('electric_jetpack_advanced', 'gtceu:advanced_electric_jetpack', ['xJd', 'TBT', 'WCW'], {
    J: 'gtceu:electric_jetpack', T: 'gtceu:advanced_power_thruster', B: crystal, W: 'gtceu:gold_quadruple_wire', C: '#gtceu:circuits/hv'
  })
  shaped('nano_helmet', 'gtceu:nanomuscle_helmet', ['PPP', 'PNP', 'xEd'], { P: carbon, N: 'gtceu:nightvision_goggles', E: crystal })
  shaped('nano_chestplate', 'gtceu:nanomuscle_chestplate', ['PEP', 'PPP', 'PPP'], { P: carbon, E: crystal })
  shaped('nano_leggings', 'gtceu:nanomuscle_leggings', ['PPP', 'PEP', 'PxP'], { P: carbon, E: crystal })
  shaped('nano_boots', 'gtceu:nanomuscle_boots', ['PxP', 'PEP'], { P: carbon, E: crystal })
  shaped('nano_chestplate_advanced', 'gtceu:advanced_nanomuscle_chestplate', ['xJd', 'PNP', 'WCW'], {
    J: 'gtceu:advanced_electric_jetpack', P: 'gtceu:lpic_chip', N: 'gtceu:nanomuscle_chestplate', W: 'gtceu:platinum_quadruple_wire', C: '#gtceu:circuits/iv'
  })
  shaped('face_mask', 'gtceu:face_mask', ['S S', 'PPP'], { S: 'minecraft:string', P: 'minecraft:paper' })
  shaped('rubber_gloves', 'gtceu:rubber_gloves', ['P P'], { P: '#c:plates/rubber' })

  // ---- Flint and soft tools ----
  // GregTech keeps durability and behaviour on the tool itself, so the result comes from its own code.
  var ToolHelper = null, ToolType = null, Materials = null
  try {
    ToolHelper = Java.loadClass('com.gregtechceu.gtceu.api.item.tool.ToolHelper')
    ToolType = Java.loadClass('com.gregtechceu.gtceu.api.item.tool.GTToolType')
    Materials = Java.loadClass('com.gregtechceu.gtceu.common.data.GTMaterials')
  } catch (error) {
    console.error('[gt_lost_crafting] the flint and soft tools were skipped: ' + error)
  }
  function toolRecipe(name, stack, pattern, keys) {
    add('shaped/' + name, () => {
      var out = stack()
      if (out.isEmpty()) throw new Error('GregTech has no such tool')
      var key = {}
      Object.keys(keys).forEach(letter => { key[letter] = keys[letter] })
      pattern.join('').split('').forEach(letter => {
        if (TOOLS[letter] && !key[letter]) key[letter] = '#' + tool(letter).tag
      })
      return event.shaped(out, pattern, key)
    })
  }
  if (Materials) {
    var flint = { I: '#c:gems/flint', S: 'minecraft:stick' }
    ;[
      ['sword', 'SWORD', ['I', 'I', 'S']],
      ['pickaxe', 'PICKAXE', ['III', ' S ', ' S ']],
      ['shovel', 'SHOVEL', ['I', 'S', 'S']],
      ['axe', 'AXE', ['II', 'IS', ' S']],
      ['hoe', 'HOE', ['II', ' S', ' S']],
      ['knife', 'KNIFE', [' I', 'S ']] // diagonal: upright is Farmer's Delight's flint knife
    ].forEach(entry => {
      toolRecipe(entry[0] + '_flint', () => ToolHelper.get(ToolType[entry[1]], Materials.Flint), entry[2], flint)
    })
    toolRecipe('soft_mallet_wood', () => ToolHelper.get(ToolType.SOFT_MALLET, Materials.Wood), ['II ', 'IIS', 'II '], { I: '#minecraft:planks', S: 'minecraft:stick' })
    ;[
      ['rubber', 'Rubber'], ['polyethylene', 'Polyethylene'], ['polytetrafluoroethylene', 'Polytetrafluoroethylene'],
      ['polybenzimidazole', 'Polybenzimidazole'], ['silicone_rubber', 'SiliconeRubber'], ['styrene_butadiene_rubber', 'StyreneButadieneRubber']
    ].forEach((soft, index) => {
      toolRecipe('soft_mallet_' + soft[0], () => ToolHelper.get(ToolType.SOFT_MALLET, Materials[soft[1]]), ['II ', 'IIS', 'II '], { I: '#c:ingots/' + soft[0], S: 'minecraft:stick' })
      toolRecipe('plunger_' + soft[0], () => ToolHelper.getAndSetToolData(ToolType.PLUNGER, Materials[soft[1]], 256 * (index + 1), 1, 4, 0),
        ['xPP', ' SP', 'S f'], { P: '#c:plates/' + soft[0], S: '#c:rods' })
    })
  }

  // ---- Electric tools ----
  var BATTERIES = {
    lv: ['lv_lithium_battery', 'lv_cadmium_battery', 'lv_sodium_battery'],
    mv: ['mv_lithium_battery', 'mv_cadmium_battery', 'mv_sodium_battery'],
    hv: ['hv_lithium_battery', 'hv_cadmium_battery', 'hv_sodium_battery', 'energy_crystal'],
    luv: ['luv_vanadium_battery', 'lapotronic_energy_orb_cluster']
  }
  function scanner(name, out, tier, plate, screen) {
    BATTERIES[tier].forEach(battery => electric(name + '_' + battery, out, 'gtceu:' + battery, ['EPS', 'CDC', 'PBP'], {
      E: 'gtceu:' + tier + '_emitter', P: '#c:plates/' + plate, S: 'gtceu:' + tier + '_sensor', D: screen, C: '#gtceu:circuits/' + tier
    }))
  }
  function magnet(tier, rod, plate, cable) {
    BATTERIES[tier].forEach(battery => electric(tier + '_magnet_' + battery, 'gtceu:' + tier + '_item_magnet', 'gtceu:' + battery, ['MwM', 'MBM', 'CPC'], {
      M: '#c:rods/' + rod, P: '#c:plates/' + plate, C: 'gtceu:' + cable + '_single_cable'
    }, { MagnetFilter: { isBlackList: true, matchNbt: false, matches: [] } })) // picks up everything until it is set up
  }
  scanner('prospector_lv', 'gtceu:prospector.lv', 'lv', 'steel', '#c:plates/glass')
  scanner('prospector_hv', 'gtceu:prospector.hv', 'hv', 'stainless_steel', 'gtceu:computer_monitor_cover')
  scanner('prospector_luv', 'gtceu:prospector.luv', 'luv', 'rhodium_plated_palladium', 'gtceu:computer_monitor_cover')
  scanner('portable_scanner', 'gtceu:portable_scanner', 'mv', 'aluminium', 'gtceu:computer_monitor_cover')
  magnet('lv', 'magnetic_steel', 'steel', 'tin')
  magnet('hv', 'magnetic_neodymium', 'stainless_steel', 'gold')
  add('crafting/replace_tool_head', () => event.custom({ type: 'gtceu:crafting_tool_head_replace', category: 'misc' }))

  console.info('[gt_lost_crafting] added ' + added + ' GregTech crafting recipes')
})
