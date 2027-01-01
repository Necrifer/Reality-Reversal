// For some reason, 1.21 code was extremely reworked since the original port from 1.21 to 1.20
// Old scripts do not work anymore.
// This was coded after several hours of hammering.

ServerEvents.recipes(event => {
    function IdRemoval(remove){
        return event.remove({id:remove})
    }
    // item or fluidID cannot be directedly used, so they first need to be converted 
    // to be legible by JS. The function below also considers tags.
    function botaniaitem (id) {
        if (typeof id === 'object') return id
        return (String(id).startsWith('#')) ? {tag: id.slice(1)} : {item: id}
    }
    // ? and : represents as if else statements in js
    function botaniaout (id, count) {
        return (String(id).startsWith('#')) ? {tag: id.slice(1), count: count} : {item: id, count: count}
        // basically this means, if the id starts with #, then return a tag object, else return an item object
    }
    function runicAltar(result,inputs, mana) {
        return event.custom({ 
            type: 'botania:runic_altar', output: {id: result}, ingredients: inputs.map(id => botaniaitem(id)), mana: mana,
        });
    }
    function petalApothecary(result, inputs) {
        return event.custom( {
            type: 'botania:petal_apothecary', output: {id: result}, ingredients: inputs.map(id => botaniaitem(id)),
            reagent: { tag: 'botania:seed_apothecary_reagent' }
        });
    }
    function infusion (result, count, input, mana) {
        return event.custom({ type: 'botania:mana_infusion', output: {id: result, count: count}, input: botaniaitem(input), mana: mana });
    }
    function elvenTrade(inputs, results) {
        return event.custom({ type: 'botania:elven_trade', ingredients: inputs.map(id => botaniaitem(id)), output: results.map(([id, count]) => ({id: id, count: count})) });
    }
    // NBT tagging has changed for 1.21 into data component, so use this
    function withComponents(item, components) {
    return { type: 'neoforge:components', items: item, components: components, strict: false }}
    // The strict: false means the components do not have to exactly match
    const visCrystal = aspects => withComponents('thaumaturge:essentia_crystal', { 'thaumaturge:crystal_aspect': { aspect: 'thaumaturge:' + aspects } })
    const blazePrediction = {
        type: 'neoforge:components', items: 'hostilenetworks:prediction',
        components: { 'hostilenetworks:data_model': 'hostilenetworks:blaze' }, strict: false
    };
    const undamagedIceRing = {
        type: 'neoforge:components', items: 'aether:ice_ring',
        components: { 'minecraft:damage': 0 }, strict: false
    };
    // A plain string filter is a recipe ID in KubeJS 7; filter by output instead (fixed 2026-12-12).
    // Swaps are applied in one pass by rr_batch_replace.js.
    const BOT_swaps = rrBatchReplace(event, 'RR botania')
    function replace(result, oldInput, newInput){ BOT_swaps.add(result, oldInput, newInput) }
    replace('botania:glimmering_livingwood_log', 'glowstone', 'botania:terrasteel_nugget')
    replace('botania:glimmergin_livingwood', 'glowstone', 'botania:terrasteel_nugget')
    replace('botania:mana_pylon', 'gold_ingot', 'enderio_evolution:stellar_alloy_ingot') // was malum:hallowed_gold_ingot
    BOT_swaps.apply()
    // The default apothecary is gated (extended_crafting.js). The 14 cosmetic variants used to skip that gate
    // with petals; they now need a default apothecary in the petal slot (2026-12-12).
    const BOT_apothecaryVariants = {
        forest: 'botania:metamorphic_forest_cobblestone', plains: 'botania:metamorphic_plains_cobblestone',
        mountain: 'botania:metamorphic_mountain_cobblestone', fungal: 'botania:metamorphic_fungal_cobblestone',
        swamp: 'botania:metamorphic_swamp_cobblestone', desert: 'botania:metamorphic_desert_cobblestone',
        taiga: 'botania:metamorphic_taiga_cobblestone', mesa: 'botania:metamorphic_mesa_cobblestone',
        mossy: 'minecraft:mossy_cobblestone', livingrock: 'botania:livingrock', deepslate: 'minecraft:cobbled_deepslate',
        nether_brick: 'minecraft:nether_bricks', red_nether_brick: 'minecraft:red_nether_bricks', blackstone: 'minecraft:blackstone'
    };
    Object.keys(BOT_apothecaryVariants).forEach(variant => {
        const id = 'botania:apothecary_' + variant;
        event.remove({ id: id });
        event.shaped(id, ['CAC', ' C ', 'CCC'], { C: BOT_apothecaryVariants[variant], A: 'botania:apothecary_default' })
            .id('modpack:botania/apothecary_' + variant);'kubejs:placeholder_ingot'
    });
    IdRemoval('botania:runic_altar/deception')
    IdRemoval('botania:petal_apothecary/orechid_ignem')
    runicAltar('botania:rune_air', ['botania:ender_air_bottle', 'aether:golden_aercloud', 'enderio:cloud_seed_bucket', 'minecraft:wind_charge', 'aether:zanite_gemstone'], 5200); // was malum:aerial_spirit
    runicAltar('botania:rune_earth', ['mysticalagriculture:prosperity_seed_base', 'cyclic:soil', visCrystal('terra'), 'mysticalagriculture:earth_agglomeratio', 'minecraft:sculk'], 5200);
    runicAltar('botania:rune_fire', [blazePrediction, 'ars_nouveau:red_archwood_log', 'twilightforest:fiery_block', 'minecraft:blaze_powder', 'gtceu:blaze_bucket'], 5200); // was malum:infernal_spirit
    runicAltar('botania:rune_water', ['minecraft:water_bucket', 'divinerpg:aquatic_ingot', 'minecraft:heart_of_the_sea', visCrystal('aqua'), 'projecte:evertide_amulet'], 5200);
    runicAltar('botania:rune_winter', ['botania:rune_earth', 'botania:rune_water', 'divinerpg:frozen_stone', 'minecraft:blue_ice', undamagedIceRing], 8000);
    runicAltar('botania:rune_autumn', ['botania:rune_air', 'botania:rune_fire', '#minecraft:leaves', '#minecraft:leaves', '#minecraft:leaves', 'spectrum:bottle_of_decay_away'], 10000); // was malum:soulwood
    runicAltar('appliedas:astral_processor', ['appliedas:printed_astral_processor', 'appliedas:printed_astral_processor', 'ae2:logic_processor', 'astralsorcery:liquid_starlight_bucket', 'kubejs:sol_astral_ingot'], 20000)
    runicAltar('botania:rune_deception', ['botania:rune_greed', 'botania:rune_wrath', 'botania:rune_gluttony', 'botania:rune_sloth', 'botania:rune_lust', 'botania:rune_pride', 'botania:rune_envy'], 20000);

    petalApothecary('botania:orechid', ['draconicevolution:awakened_draconium_ingot', 'botania:rune_pride', 'botania:rune_greed', '#botania:petals/yellow', '#botania:petals/gray', '#botania:petals/green', '#botania:petals/red', 'kubejs:taint_ore']);
    petalApothecary('botania:orechid_ignem', ['botania:orechid', 'botania:rune_pride', 'botania:rune_greed', '#botania:petals/white', '#botania:petals/pink', '#botania:petals/red', 'thaumaturge:void_seed']);
    infusion('undergarden:utherium_crystal', 1,'spectrum:topaz_shard',200);
// elvenTrade requires both input and output as arrays, because the recipe
// can have multiple inputs and outputs.
    elvenTrade(['naturesaura:token_joy'], [['aether:ambrosium_shard', 1]]);
    elvenTrade(['naturesaura:token_fear'], [['aether:golden_oak_log', 1]]);
    elvenTrade(['spectrum:raw_azurite'], [['spectrum:pure_azurite', 1]]);
})
