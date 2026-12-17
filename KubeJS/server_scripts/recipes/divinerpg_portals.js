// Iceika entry: only the Snow Globe (extended_crafting.js) may open the portal (2026-12-12).
// DivineRPG's own route, an ice gem thrown into fire inside a snow frame, made the portal through this
// fire_conversion recipe's frame/portal fields. It is re-added without them: icy fire can still be made
// for the other icy_fire conversions (frozen blocks, teleportation crystal), but it no longer builds a portal.
// The Snow Globe places the portal itself (ItemSnowGlobe.useOn) and does not use this recipe.
ServerEvents.recipes(event => {
  event.remove({ id: 'divinerpg:fire_conversion/icy_fire' })
  event.custom({
    type: 'divinerpg:fire_conversion',
    advancement: 'divinerpg:divine/freezing_fire',
    advancement_criteria: 'create_icy_fire',
    input_item: { tag: 'divinerpg:gems/ice' },
    input_state: { predicate_type: 'minecraft:block_match', block: 'minecraft:fire' },
    output_state: { type: 'minecraft:simple_state_provider', state: { Name: 'divinerpg:icy_fire' } }
  }).id('modpack:divinerpg/icy_fire_without_portal')
})

// Eden entry: only the pack's sol astral rift (dimensional_rift_portal.js) may reach Eden early (2026-12-12).
// DivineRPG's rift is a clock used at midday on divine flame, and divine flame came from a divine stone
// (9 divine shards from early bosses) thrown into fire. The flame now needs an Eden soul or Eden heart, which
// only come from inside Eden. The eden_block frame portal (needs Eden chunks) is kept as the return route.
ServerEvents.recipes(event => {
  event.remove({ id: 'divinerpg:fire_conversion/divine_flame' })
  event.custom({
    type: 'divinerpg:fire_conversion',
    advancement: 'divinerpg:divine/the_link',
    advancement_criteria: 'create_divine_flame',
    frame: { predicate_type: 'minecraft:block_match', block: 'divinerpg:eden_block' },
    portal: { type: 'minecraft:simple_state_provider', state: { Name: 'divinerpg:eden_portal', Properties: { axis: 'x' } } },
    input_item: [{ item: 'divinerpg:eden_soul' }, { item: 'divinerpg:eden_heart' }],
    input_state: { predicate_type: 'minecraft:block_match', block: 'minecraft:fire' },
    output_state: { type: 'minecraft:simple_state_provider', state: { Name: 'divinerpg:divine_flame' } }
  }).id('modpack:divinerpg/divine_flame_eden_items_only')
})
