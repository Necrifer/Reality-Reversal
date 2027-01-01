// Code from this file is made with an editor.
// Todo: Think of a way to not turn into the 1st script mess again.
ServerEvents.recipes(event => {
    event.remove({ id: 'envirocore:blocks/components/laser_core' })
    event.custom({
        type: 'minecraft:crafting_shaped',
        key: { p: { tag: 'c:plates/obsidian' }, C: { item: 'enderio_evolution:vivid_alloy_ingot' }, A: { item: 'enderio_evolution:crystalline_alloy_ingot' } },
        pattern: ['pCp', 'A A', 'pCp'],
        category: 'misc',
        result: { id: 'envirocore:laser_core', count: 1 }
    }).id('modpack:envirocore/blocks/components/laser_core')
    event.custom({
        type: 'minecraft:crafting_shaped',
        key: { A: { item: 'kubejs:modular_ingot' }, B: { item: 'bloodmagic:dungeon_metal' }, C: { item: 'gtceu:ev_machine_hull' } },
        pattern: ['  C', ' AB', '   '],
        group: 'divinerpg_wooden_fence',
        category: 'misc',
        result: { id: 'mmcr:blood_retainer_controller', count: 1 }
    }).id('modpack:divinerpg/shaped/apalachia_fence_4')
    event.remove({ id: 'gaiadimension:furnace' })
    event.custom({
        type: 'minecraft:crafting_shaped',
        key: { '#': { item: 'gaiadimension:gaia_cobblestone' }, 'A': { item: 'kubejs:astral_projection' } },
        pattern: ['###', '#A#', '###'],
        category: 'misc',
        result: { id: 'gaiadimension:gaia_stone_furnace', count: 1 }
    }).id('modpack:gaiadimension/furnace')
    event.remove({ id: 'oritech:crafting/core7' })
    event.custom({
        type: 'minecraft:crafting_shaped',
        key: { c: { item: 'oritech:superconductor' }, s: { item: 'oritech:prometheum_ingot' }, A: { item: 'oritech:machine_core_6' } },
        pattern: ['sss', 'cAc', 'sss'],
        category: 'misc',
        result: { id: 'oritech:machine_core_7', count: 1 }
    }).id('modpack:oritech/crafting/core7')
})
