// Starting inventory: new players get the FTB quest book and no mod guide books.
// Ars Nouveau, Tinkers' and ValkyrieLib books are turned off in their configs; the three below have no config.
ServerEvents.generateData('after_mods', event => {
    // DivineRPG, Forestry and Terramity give their book as an advancement reward. Only the reward's loot table is emptied.
    event.json('divinerpg:loot_table/patchouli.json', { type: 'minecraft:advancement_reward', pools: [] })
    event.json('forestry:loot_table/grant_guide.json', { type: 'minecraft:advancement_reward', pools: [] })
    // Terramity's reward book is also broken by the 1.21 conversion (no patchouli:book component); its recipe still makes a working one.
    event.json('minecraft:loot_table/gameplay/terramity_guidebook_loot.json', { type: 'minecraft:advancement_reward', pools: [] })

    // Hidden advancement, completed on a player's first tick in a world. The game keeps it per player,
    // so the book is given once and not again after death or rejoining.
    event.json('kubejs:loot_table/starting_items.json', {
        type: 'minecraft:advancement_reward',
        pools: [{ rolls: 1, entries: [{ type: 'minecraft:item', name: 'ftbquests:book' }] }]
    })
    event.json('kubejs:advancement/starting_items.json', {
        criteria: { first_tick: { trigger: 'minecraft:tick' } },
        rewards: { loot: ['kubejs:starting_items'] }
    })
})
