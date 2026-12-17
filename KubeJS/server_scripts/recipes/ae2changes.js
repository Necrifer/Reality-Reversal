ServerEvents.recipes(event => {
    function removeIn(removein){return event.remove({input: removein})}
    function removeOut(removeout){return event.remove({output:removeout})}
    // A plain string filter is a recipe ID in KubeJS 7; filter by output instead (fixed 2026-12-12).
    // Swaps are applied in one pass by rr_batch_replace.js.
    const AE2C_swaps = rrBatchReplace(event, 'RR ae2changes')
    function replaceIn(result, oldInput, newInput){ AE2C_swaps.add(result, oldInput, newInput) }

    const idRemoval= [
        'ae2:network/cells/item_storage_cell_1k',
        'ae2:network/cells/item_storage_cell_4k',
        'ae2:network/cells/item_storage_cell_16k',
        'ae2:network/cells/item_storage_cell_32k',
        'ae2:network/cells/item_storage_cell_64k',
        'ae2:network/cells/item_storage_cell_128k',
        'ae2:network/cells/item_storage_cell_256k',
        'ae2:network/cells/fluid_storage_cell_1k',
        'ae2:network/cells/fluid_storage_cell_4k',
        'ae2:network/cells/fluid_storage_cell_16k',
        'ae2:network/cells/fluid_storage_cell_32k',
        'ae2:network/cells/fluid_storage_cell_64k',
        'ae2:network/cells/fluid_storage_cell_128k',
        'ae2:network/cells/fluid_storage_cell_256k',
        'ae2:network/cells/spatial_storage_cell_2_cubed',
        'ae2:network/cells/spatial_storage_cell_16_cubed',
        'ae2:network/cells/spatial_storage_cell_128_cubed',

    ]
    idRemoval.forEach (removeId => {
        event.remove({id:removeId})
    })
    replaceIn('applied_thaumaturgy:essentia_cell_housing', 'iron_ingot', 'thaumaturge:ingot_void')
    replaceIn('applied_thaumaturgy:essentia_cell_housing', 'copper_ingot', '')
    replaceIn('ae2:cell_component_1k', 'redstone', 'mekanism:enriched_redstone')
    replaceIn('ae2:cell_component_4k', 'redstone', 'mekanism:enriched_redstone')
    replaceIn('ae2:cell_component_16k', 'glowstone', 'mekanism:ingot_refined_glowstone')
    AE2C_swaps.apply()
})
