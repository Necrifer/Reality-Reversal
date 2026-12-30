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
})
