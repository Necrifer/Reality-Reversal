// Terramity's high-tier ores and metal blocks only drop for pickaxes in its own tier tags.
// The Infinity Pickaxe counts for every tier (Lethality's Nihilite Ore uses plus_three_tier as well).
ServerEvents.tags('item', event => {
  ['netherite_tier', 'plus_one_tier', 'plus_two_tier', 'plus_three_tier'].forEach(tier => {
    event.add(`terramity:${tier}`, 'avaritia:infinity_pickaxe')
  })
})
