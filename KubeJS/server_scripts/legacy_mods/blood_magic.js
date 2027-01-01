ServerEvents.recipes(event => {
    function idremoval(removedid){
    return event.remove({id: removedid})
  }
    const bmsoulforgeid = 'modpack:bloodmagic/soulforge/'
    function hell (drainin, no1, no2, no3, no4, mindrain, output){
        return event.custom({
            type: 'bloodmagic:soulforge',
            drain: drainin,
            input0: {item: no1},
            input1: {item: no2},
            input2: {item: no3},
            input3: {item: no4},
            minimumDrain: mindrain,
            output: {item: output},
        })
    }
    function bloodaltar(blooduse, userate, drainrate, input, lvl, output){
        return event.custom({type: 'bloodmagic:altar',
        altarSyphon: blooduse,
        consumptionRate: userate,
        drainRate: drainrate,
        input: { item: input },
        upgradeLevel: lvl,
        output: { item: output }
        })
    }
    idremoval('bloodmagic:soulforge/pettytartaricgem')
    hell(1, 'extendedcrafting:redstone_ingot', 'enchanted_golden_apple', 'tconstruct:clear_glass', 'actuallyadditions:empowered_palis_crystal',
        1, 'bloodmagic:soulgempetty')
        .id(bmsoulforgeid + 'pettytartaricgem')
    idremoval('bloodmagic:altar/apprenticebloodorb')
    bloodaltar(5000, 5, 5, 'extendedcrafting:enhanced_redstone_ingot_block', 1, 'bloodmagic:apprenticebloodorb')
.id(bmsoulforgeid + 'apprenticebloodorb')
    bloodaltar(5000, 5, 5, 'botania:mana_diamond_block', 2, 'bloodmagic:weakbloodorb')
.id(bmsoulforgeid +'weakbloodorb')
    event.remove({ id: 'bloodmagic:alchemy_table' })
    event.custom({
        type: 'extendedcrafting:shaped_table',
        key: {
            D: { item: 'industrialforegoing:pink_slime_ingot' },
            A: { item: 'twilightforest:wrought_iron_bar' },
            B: { item: 'dimdoors:clod' },
            C: { item: 'dimdoors:world_thread' },
            E: { item: 'botania:rune_gluttony' },
            G: { item: 'botania:rune_pride' },
            F: { item: 'spectrum:shimmerstone_block' },
            H: { item: 'aether:enchanted_gravitite' },
            I: { item: 'divinerpg:arlemite_ingot' },
            J: { item: 'bloodmagic:blankslate' }
        },
        pattern: ['A A A', 'JAFAJ', 'BGDEH', 'BICIH', 'BJCJH'],
        tier: 2,
        result: { id: 'bloodmagic:alchemytable', count: 1 }
    }).id('modpack:crafttweaker/nuclearcraft_basic_plating_easy_2')
    event.remove({ id: 'bloodmagic:altar/daggerofsacrifice' })
    event.custom({
        type: 'bloodmagic:altar',
        altarSyphon: 3000,
        consumptionRate: 5,
        drainRate: 5,
        input: { item: 'spectrum:bedrock_sword' },
        upgradeLevel: 1,
        output: { item: 'bloodmagic:daggerofsacrifice' }
    }).id('modpack:bloodmagic/altar/daggerofsacrifice')
    event.remove({ id: 'bloodmagic:ritual_stone_blank' })
    event.custom({
        type: 'minecraft:crafting_shaped',
        category: 'misc',
        key: {
            b: { item: 'bloodmagic:reinforcedslate' },
            c: { type: 'bloodmagic:bloodorb', orb_tier: 2 },
            A: { item: 'botania:chiseled_livingrock_bricks' },
            B: { item: 'botania:cracked_livingrock_bricks' },
            C: { item: 'botania:livingrock' },
            D: { item: 'botania:livingrock_bricks' }
        },
        pattern: ['CbB', 'bcb', 'DbA'],
        show_notification: true,
        result: { count: 4, id: 'bloodmagic:ritualstone' }
    }).id('modpack:bloodmagic/ritual_stone_blank')
    event.custom({
        type: 'minecraft:crafting_shaped',
        key: { A: { item: 'bloodmagic:ritualstone' }, B: { item: 'botania:rune_air' } },
        pattern: ['BBB', 'BAB', 'BBB'],
        category: 'building',
        result: { id: 'bloodmagic:airritualstone', count: 8 }
    }).id(bmsoulforgeid+'airritualstone')
    event.custom({
        type: 'minecraft:crafting_shaped',
        key: { A: { item: 'bloodmagic:ritualstone' }, D: { item: 'spectrum:moonstone_shard' } },
        pattern: ['DDD', 'DAD', 'DDD'],
        category: 'building',
        result: { id: 'bloodmagic:duskritualstone', count: 8 }
    }).id(bmsoulforgeid+'duskritualstone')
    event.custom({
        type: 'minecraft:crafting_shaped',
        key: { A: { item: 'bloodmagic:ritualstone' }, B: { item: 'botania:rune_earth' } },
        pattern: ['BBB', 'BAB', 'BBB'],
        category: 'building',
        result: { id: 'bloodmagic:earthritualstone', count: 8 }
    }).id(bmsoulforgeid+'earthritualstone')
    event.custom({
        type: 'minecraft:crafting_shaped',
        key: { A: { item: 'bloodmagic:ritualstone' }, B: { item: 'botania:rune_fire' } },
        pattern: ['BBB', 'BAB', 'BBB'],
        category: 'building',
        result: { id: 'bloodmagic:fireritualstone', count: 8 }
    }).id(bmsoulforgeid+'fireritualstone')
    event.custom({
        type: 'minecraft:crafting_shaped',
        key: { A: { item: 'bloodmagic:ritualstone' }, B: { item: 'botania:quartz_sunny' } },
        pattern: ['BBB', 'BAB', 'BBB'],
        category: 'building',
        result: { id: 'bloodmagic:lightritualstone', count: 8 }
    }).id(bmsoulforgeid+ 'lightritualstone')
    event.custom({
        type: 'minecraft:crafting_shaped',
        key: { A: { item: 'bloodmagic:ritualstone' }, B: { item: 'botania:rune_water' } },
        pattern: ['BBB', 'BAB', 'BBB'],
        category: 'building',
        result: { id: 'bloodmagic:waterritualstone', count: 8 }
    }).id(bmsoulforgeid+'waterritualstone')
    event.remove({ id: 'bloodmagic:lava_crystal' })
    event.custom({
        type: 'minecraft:crafting_shaped',
        category: 'misc',
        key: {
            b: { item: 'minecraft:lava_bucket' },
            c: { type: 'bloodmagic:bloodorb', orb_tier: 1 },
            A: { item: 'divinerpg:hellstone_ingot' },
            B: { item: 'botania:rune_fire' },
            D: { item: 'enderio:weather_crystal' },
            C: { item: 'botania:dragonstone' }
        },
        pattern: ['BbB', 'AcA', 'DCD'],
        show_notification: true,
        result: { id: 'bloodmagic:lavacrystal' }
    }).id('modpack:bloodmagic/lava_crystal')
    event.custom({
        type: 'bloodmagic:altar',
        altarSyphon: 30000,
        consumptionRate: 50,
        drainRate: 30,
        input: { item: 'envirocore:erodium_crystal' },
        upgradeLevel: 3,
        output: { item: 'bloodmagic:activationcrystalawakened' }
    }).id('modpack:bloodmagic/weak_activation_crystal')
    event.remove({ id: 'bloodmagic:blood_rune_acceleration' })
    event.custom({
        type: 'minecraft:crafting_shaped',
        category: 'misc',
        key: {
            b: { item: 'bloodmagic:demonslate' },
            d: { item: 'bloodmagic:speedrune' },
            e: { type: 'bloodmagic:bloodorb', orb_tier: 4 },
            A: { item: 'aether:golden_amber' },
            B: { item: 'nuclearcraft:speed_upgrade' }
        },
        pattern: ['BbB', 'AdA', 'BeB'],
        show_notification: true,
        result: { id: 'bloodmagic:accelerationrune' }
    }).id('modpack:bloodmagic/blood_rune_acceleration')
    event.remove({ id: 'bloodmagic:blood_rune_speed' })
    event.custom({
        type: 'minecraft:crafting_shaped',
        key: {
            b: { item: 'bloodmagic:blankslate' },
            d: { item: 'bloodmagic:blankrune' },
            A: { item: 'industrialforegoing:speed_addon_tier_1' },
            B: { item: 'mekanism:upgrade_speed' },
            C: { item: 'aether:ambrosium_shard' },
            D: { item: 'divinerpg:oxdrite_ingot' }
        },
        pattern: ['CbC', 'BdA', 'DbD'],
        category: 'misc',
        result: { id: 'bloodmagic:speedrune', count: 1 }
    }).id('modpack:bloodmagic/blood_rune_speed')
    event.remove({ id: 'bloodmagic:blood_rune_acceleration_2' })
    event.custom({
        type: 'minecraft:crafting_shaped',
        key: {
            d: { item: 'bloodmagic:largebloodstonebrick' },
            o: { item: 'bloodmagic:etherealslate' },
            p: { item: 'bloodmagic:hellforgedparts' },
            r: { item: 'bloodmagic:accelerationrune' },
            s: { item: 'minecraft:netherite_scrap' },
            A: { item: 'mekanism:dust_netherite' }
        },
        pattern: ['ApA', 'drd', 'sos'],
        category: 'misc',
        result: { id: 'bloodmagic:accelerationrune2', count: 1 }
    }).id('modpack:bloodmagic/blood_rune_acceleration_2')
    event.remove({ id: 'bloodmagic:blood_rune_capacity' })
    event.custom({
        type: 'minecraft:crafting_shaped',
        key: {
            a: { tag: 'c:stones' },
            c: { item: 'bloodmagic:blankrune' },
            d: { item: 'bloodmagic:infusedslate' },
            A: { item: 'mekanism:elite_fluid_tank' },
            B: { item: 'enderio:fluid_tank' },
            C: { item: 'oritech:small_tank_block' }
        },
        pattern: ['aCa', 'BcA', 'ada'],
        category: 'misc',
        result: { id: 'bloodmagic:altarcapacityrune', count: 1 }
    }).id('modpack:bloodmagic/blood_rune_capacity')
    event.remove({ id: 'bloodmagic:blood_rune_charging' })
    event.custom({
        type: 'minecraft:crafting_shaped',
        category: 'misc',
        key: {
            e: { type: 'bloodmagic:bloodorb', orb_tier: 4 },
            r: { item: 'bloodmagic:blankrune' },
            s: { item: 'bloodmagic:demonslate' },
            A: { item: 'advanced_ae:recharging_card' },
            B: { item: 'excessive_utilities:eye_of_redstone' },
            C: { item: 'mekanism:ingot_refined_glowstone' }
        },
        pattern: ['AsA', 'CrC', 'BeB'],
        show_notification: true,
        result: { id: 'bloodmagic:chargingrune' }
    }).id('modpack:bloodmagic/blood_rune_charging')
    event.remove({ id: 'bloodmagic:blood_rune_sacrifice' })
    event.custom({
        type: 'minecraft:crafting_shaped',
        category: 'misc',
        key: {
            b: { item: 'bloodmagic:reinforcedslate' },
            d: { item: 'bloodmagic:blankrune' },
            e: { type: 'bloodmagic:bloodorb', orb_tier: 2 },
            A: { item: 'tconstruct:blood_slime_sapling' },
            B: { item: 'divinerpg:bloodgem' },
            C: { item: 'aether:zanite_gemstone' }
        },
        pattern: ['AbA', 'CdC', 'BeB'],
        show_notification: true,
        result: { id: 'bloodmagic:sacrificerune' }
    }).id('modpack:bloodmagic/blood_rune_sacrifice')
    event.remove({ id: 'bloodmagic:blood_rune_self_sacrifice' })
    event.custom({
        type: 'minecraft:crafting_shaped',
        category: 'misc',
        key: {
            b: { item: 'bloodmagic:reinforcedslate' },
            d: { item: 'bloodmagic:blankrune' },
            e: { type: 'bloodmagic:bloodorb', orb_tier: 2 },
            A: { item: 'aether:holystone' },
            B: { item: 'abyssalcraft:cpearl'}
        },
        pattern: ['AbA', 'BdB', 'AeA'],
        show_notification: true,
        result: { id: 'bloodmagic:selfsacrificerune' }
    }).id('modpack:bloodmagic/blood_rune_self_sacrifice')
    event.remove({ id: 'bloodmagic:blood_rune_orb' })
    event.custom({
        type: 'minecraft:crafting_shaped',
        category: 'misc',
        key: {
            b: { type: 'bloodmagic:bloodorb', orb_tier: 1 },
            c: { item: 'bloodmagic:blankrune' },
            d: { type: 'bloodmagic:bloodorb', orb_tier: 4 },
            A: { item: 'divinerpg:arcanite_stone' }
        },
        pattern: ['AbA', 'cdc', 'AbA'],
        show_notification: true,
        result: { id: 'bloodmagic:orbcapacityrune' }
    }).id('modpack:bloodmagic/blood_rune_orb')
    event.remove({ id: 'bloodmagic:blood_rune_displacement' })
    event.custom({
        type: 'minecraft:crafting_shaped',
        key: {
            b: { item: 'minecraft:water_bucket' },
            c: { item: 'bloodmagic:blankrune' },
            d: { item: 'bloodmagic:infusedslate' },
            B: { item: 'botania:rune_water' },
            A: { item: 'minecraft:heart_of_the_sea' }
        },
        pattern: ['AbA', 'bcb', 'BdB'],
        category: 'misc',
        result: { id: 'bloodmagic:dislocationrune', count: 1 }
    }).id('modpack:bloodmagic/blood_rune_displacement')
    event.remove({ id: 'bloodmagic:blood_rune_aug_capacity' })
    event.custom({
        type: 'minecraft:crafting_shaped',
        category: 'misc',
        key: {
            b: { item: 'bloodmagic:demonslate' },
            d: { item: 'bloodmagic:altarcapacityrune' },
            e: { type: 'bloodmagic:bloodorb', orb_tier: 4 },
            A: { item: 'ironchest:crystal_chest' },
            C: { item: 'excessive_utilities:compressed_cobbled_deepslate_1' }
        },
        pattern: ['CbC', 'AdA', 'CeC'],
        show_notification: true,
        result: { id: 'bloodmagic:bettercapacityrune' }
    }).id('modpack:bloodmagic/blood_rune_aug_capacity')
    event.remove({ id: 'bloodmagic:alchemytable/reagent_air' })
    event.custom({
        type: 'bloodmagic:alchemytable',
        input: [{ item: 'botania:rune_air' }, { item: 'botania:rune_air' }, { item: 'excessive_utilities:angel_ring' }, { item: 'aether:angelic_stone' }, { item: 'enderio:vapor_of_levity_bucket' }, { item: 'enderio:staff_of_levity' }],
        syphon: 2000,
        ticks: 200,
        upgradeLevel: 2,
        output: { item: 'bloodmagic:reagentair' }
    }).id('modpack:bloodmagic/alchemytable/reagent_air')
    event.remove({ id: 'bloodmagic:alchemytable/reagent_binding' })
    event.custom({
        type: 'bloodmagic:alchemytable',
        input: [
            { item: 'nuclearcraft:crystal_binder_dust' },
            { item: 'enderio:conduit_binder' },
            { item: 'botania:spell_cloth' },
            { item: 'ae2:molecular_assembler' },
            { item: 'forestry:dripping_comb' },
            { item: 'forestry:dripping_comb' }
        ],
        syphon: 1000,
        ticks: 200,
        upgradeLevel: 3,
        output: { item: 'bloodmagic:reagentbinding' }
    }).id('modpack:bloodmagic/alchemytable/reagent_binding')
    event.remove({ id: 'bloodmagic:alchemytable/reagent_blood_light' })
    event.custom({
        type: 'bloodmagic:alchemytable',
        input: [
            { item: 'bloodmagic:reinforcedslate' }, { item: 'bloodmagic:reagentwater' }, { item: 'bloodmagic:reagentwater' }, { item: 'theoreticalsciences:cherenkov_lamp' }, { item: 'mekanism:block_refined_glowstone' }
        ],
        syphon: 1000,
        ticks: 200,
        upgradeLevel: 3,
        output: { item: 'bloodmagic:reagentbloodlight' }
    }).id('modpack:bloodmagic/alchemytable/reagent_blood_light')
    event.remove({ id: 'bloodmagic:alchemytable/reagent_fastminer' })
    event.custom({
        type: 'bloodmagic:alchemytable',
        input: [
            { item: 'ae2:fluix_pickaxe' },
            { item: 'minecraft:netherite_pickaxe' },
            { item: 'minecraft:tnt' },
            { item: 'gtceu:bronze_mining_hammer' },
            { item: 'gtceu:bronze_mining_hammer' },
            { item: 'envirotech:litherite_void_miner_ccu' }
        ],
        syphon: 2000,
        ticks: 200,
        upgradeLevel: 2,
        output: { item: 'bloodmagic:reagentfastminer' }
    }).id('modpack:bloodmagic/alchemytable/reagent_fastminer')
    event.remove({ id: 'bloodmagic:alchemytable/reagent_frost' })
    event.custom({
        type: 'bloodmagic:alchemytable',
        input: [
            { item: 'minecraft:blue_ice' },
            { item: 'iceandfire:dragonsteel_ice_ingot' },
            { item: 'divinerpg:frost_pumpkin' },
            { item: 'iceandfire:frozen_stone' },
            { item: 'iceandfire:frozen_stone' },
            { item: 'aether:skyroot_powder_snow_bucket' }
        ],
        syphon: 2000,
        ticks: 200,
        upgradeLevel: 3,
        output: { item: 'bloodmagic:reagentfrost' }
    }).id('modpack:bloodmagic/alchemytable/reagent_frost')
    event.remove({ id: 'bloodmagic:alchemytable/reagent_growth' })
    event.custom({
        type: 'bloodmagic:alchemytable',
        input: [
            { tag: 'minecraft:saplings' },
            { tag: 'minecraft:saplings' },
            { item: 'bloodmagic:reagentwater' },
            { item: 'bloodmagic:reagentair' },
            { item: 'minecraft:bone_meal' },
            { item: 'botania:fertilizer' }
        ],
        syphon: 2000,
        ticks: 200,
        upgradeLevel: 2,
        output: { item: 'bloodmagic:reagentgrowth' }
    }).id('modpack:bloodmagic/alchemytable/reagent_growth')
    event.remove({ id: 'bloodmagic:alchemytable/reagent_holding' })
    event.custom({
        type: 'bloodmagic:alchemytable',
        input: [{ tag: 'c:chests' }, { item: 'enderstorage:ender_chest' }, { item: 'storagedrawers:emerald_storage_upgrade' }, { tag: 'c:chests' }, { item: 'ae2:item_storage_cell_1k' }, { tag: 'storagedrawers:drawers' }],
        syphon: 2000,
        ticks: 200,
        upgradeLevel: 2,
        output: { item: 'bloodmagic:reagentholding' }
    }).id('modpack:bloodmagic/alchemytable/reagent_holding')
    event.remove({ id: 'bloodmagic:alchemytable/reagent_lava' })
    event.custom({
        type: 'bloodmagic:alchemytable',
        input: [
            { item: 'minecraft:lava_bucket' }, { item: 'bloodmagic:lavacrystal' }, { item: 'bloodmagic:lavacrystal' }, { item: 'forestry:magmatic_drop' }, { item: 'minecraft:magma_block' }, { item: 'spectrum:lava_sponge' }
        ],
        syphon: 1000,
        ticks: 200,
        upgradeLevel: 1,
        output: { item: 'bloodmagic:reagentlava' }
    }).id('modpack:bloodmagic/alchemytable/reagent_lava')
    event.remove({ id: 'bloodmagic:alchemytable/reagent_magnetism' })
    event.custom({
        type: 'bloodmagic:alchemytable',
        input: [
            { item: 'botania:magnet_ring' },
            { tag: 'c:storage_blocks/steel' },
            { item: 'gtna:end_steel_plate' },
            { item: 'gtna:end_steel_plate' },
            { item: 'storagedrawers:magnet_upgrade' },
            { item: 'sophisticatedbackpacks:magnet_upgrade' }
        ],
        syphon: 1000,
        ticks: 200,
        upgradeLevel: 3,
        output: { item: 'bloodmagic:reagentmagnetism' }
    }).id('modpack:bloodmagic/alchemytable/reagent_magnetism')
    event.remove({ id: 'bloodmagic:alchemytable/reagent_sight' })
    event.custom({
        type: 'bloodmagic:alchemytable',
        input: [
            { tag: 'c:dusts/glowstone' },
            { tag: 'c:glass_blocks' },
            { tag: 'c:glass_blocks' },
            { item: 'bloodmagic:divinationsigil' },
            { item: 'divinerpg:cyclops_eye' },
            { item: 'excessive_utilities:eye_of_redstone' }
        ],
        syphon: 500,
        ticks: 200,
        upgradeLevel: 1,
        output: { item: 'bloodmagic:reagentsight' }
    }).id('modpack:bloodmagic/alchemytable/reagent_sight')
    event.remove({ id: 'bloodmagic:alchemytable/reagent_suppression' })
    event.custom({
        type: 'bloodmagic:alchemytable',
        input: [
            { item: 'bloodmagic:teleposer' },
            { item: 'bloodmagic:voidsigil' },
            { item: 'aoa3:void_scales' },
            { item: 'aoa3:void_scales' },
            { item: 'bloodmagic:reagentair' },
            { item: 'bloodmagic:reagentfastminer' }
        ],
        syphon: 10000,
        ticks: 200,
        upgradeLevel: 4,
        output: { item: 'bloodmagic:reagentsuppression' }
    }).id('modpack:bloodmagic/alchemytable/reagent_suppression')
    event.remove({ id: 'bloodmagic:alchemytable/reagent_teleposition' })
    event.custom({
        type: 'bloodmagic:alchemytable',
        input: [
            { item: 'bloodmagic:teleposer' },
            { item: 'minecraft:ender_pearl' },
            { item: 'minecraft:chorus_fruit' },
            { item: 'enderio:staff_of_travelling' },
            { item: 'mekanism:teleportation_core' },
            { item: 'mekanism:teleportation_core' }
        ],
        syphon: 10000,
        ticks: 200,
        upgradeLevel: 4,
        output: { item: 'bloodmagic:reagentteleposition' }
    }).id('modpack:bloodmagic/alchemytable/reagent_teleposition')
    event.remove({ id: 'bloodmagic:alchemytable/reagent_void' })
    event.custom({
        type: 'bloodmagic:alchemytable',
        input: [
            { item: 'divinerpg:ender_stone' }, { item: 'actuallyadditions:empowered_void_crystal' }, { item: 'actuallyadditions:empowered_void_crystal' }, { item: 'extendedcrafting:ender_star' }, { item: 'extendedcrafting:enhanced_ender_ingot_block' }, { item: 'hostilenetworks:end_prediction' }
        ],
        syphon: 1000,
        ticks: 200,
        upgradeLevel: 2,
        output: { item: 'bloodmagic:reagentvoid' }
    }).id('modpack:bloodmagic/alchemytable/reagent_void')
    event.remove({ id: 'bloodmagic:alchemytable/reagent_water' })
    event.custom({
        type: 'bloodmagic:alchemytable',
        input: [
            { item: 'minecraft:water_bucket' }, { item: 'botania:rune_water' }, { item: 'botania:rune_water' }, { item: 'nuclearcraft:water_collector' }, { item: 'kubejs:water_comb' }, { item: 'thaumaturge:crystal_aqua' }
        ],
        syphon: 300,
        ticks: 200,
        upgradeLevel: 1,
        output: { item: 'bloodmagic:reagentwater' }
    }).id('modpack:bloodmagic/alchemytable/reagent_water')
    event.remove({ id: 'bloodmagic:alchemytable/arcane_ash' })
    event.custom({
        type: 'bloodmagic:alchemytable',
        input: [
            { tag: 'c:dyes/white' },
            { tag: 'c:gunpowders' },
            { tag: 'minecraft:coals' },
            { item: 'botania:mana_powder' },
            { item: 'botania:mana_powder' },
            { item: 'forestry:ash' }
        ],
        syphon: 500,
        ticks: 200,
        upgradeLevel: 1,
        output: { item: 'bloodmagic:arcaneashes', nbt: '{Damage:0}' }
    }).id('modpack:bloodmagic/alchemytable/arcane_ash')
    event.remove({ id: 'bloodmagic:altar/weakbloodorb' })
    event.remove({ id: 'bloodmagic:soulforge/lessertartaricgem' })
    event.custom({
        type: 'bloodmagic:soulforge',
        drain: 20,
        input0: { item: 'bloodmagic:soulgempetty' },
        input1: { item: 'botania:mana_pearl' },
        input2: { item: 'botania:terrasteel_block' },
        input3: { item: 'nuclearcraft:tough_alloy_plate' },
        minimumDrain: 60,
        output: { item: 'bloodmagic:soulgemlesser' }
    }).id('modpack:bloodmagic/soulforge/lessertartaricgem')
    event.remove({ id: 'bloodmagic:soulforge/commontartaricgem' })
    event.custom({
        type: 'bloodmagic:soulforge',
        drain: 50,
        input0: { item: 'bloodmagic:soulgemlesser' },
        input1: { item: 'excessive_utilities:compressed_cobblestone_3' },
        input2: { item: 'minecraft:golden_carrot' },
        input3: { item: 'bloodmagic:infusedslate' },
        minimumDrain: 240,
        output: { item: 'bloodmagic:soulgemcommon' }
    }).id('modpack:bloodmagic/soulforge/commontartaricgem')
    event.remove({ id: 'bloodmagic:dungeon_metal_corrosive_from_storage_blocks/hellforged_stonecutting' })
    event.remove({ id: 'bloodmagic:dungeon_metal_vengeful_from_storage_blocks/hellforged_stonecutting' })
    event.remove({ id: 'bloodmagic:dungeon_metal_steadfast_from_storage_blocks/hellforged_stonecutting' })
    event.remove({ id: 'bloodmagic:dungeon_metal_destructive_from_storage_blocks/hellforged_stonecutting' })
    event.custom({
        type: 'minecraft:crafting_shaped',
        key: {
            A: { item: 'bloodmagic:vengefulcrystal' },
            B: { item: 'bloodmagic:dungeon_metal' }
        },
        pattern: ['AAA', 'ABA', 'AAA'],
        category: 'misc',
        result: {
            id: 'bloodmagic:dungeon_metal_vengeful',
            count: 1,
            }
    }).id('modpack:gtceu/shaped/pickaxe_iron')
    event.custom({
        type: 'minecraft:crafting_shaped',
        key: { A: { item: 'bloodmagic:steadfastcrystal' }, B: { item: 'bloodmagic:dungeon_metal' } },
        pattern: ['AAA', 'ABA', 'AAA'],
        group: 'divinerpg_wooden_fence',
        category: 'misc',
        result: { id: 'bloodmagic:dungeon_metal_steadfast', count: 1 }
    }).id('modpack:divinerpg/shaped/apalachia_fence')
    event.custom({
        type: 'minecraft:crafting_shaped',
        key: { A: { item: 'bloodmagic:destructivecrystal' }, B: { item: 'bloodmagic:dungeon_metal' } },
        pattern: ['AAA', 'ABA', 'AAA'],
        group: 'divinerpg_wooden_fence',
        category: 'misc',
        result: { id: 'bloodmagic:dungeon_metal_destructive', count: 1 }
    }).id('modpack:divinerpg/shaped/apalachia_fence_2')
    event.custom({
        type: 'minecraft:crafting_shaped',
        key: { A: { item: 'bloodmagic:corrosivecrystal' }, B: { item: 'bloodmagic:dungeon_metal' } },
        pattern: ['AAA', 'ABA', 'AAA'],
        group: 'divinerpg_wooden_fence',
        category: 'misc',
        result: { id: 'bloodmagic:dungeon_metal_corrosive', count: 1 }
    }).id('modpack:divinerpg/shaped/apalachia_fence_3')
    event.custom({
        type: 'minecraft:crafting_shaped',
        key: {
            a: { item: 'bloodmagic:airscribetool' },
            e: { item: 'bloodmagic:earthscribetool' },
            f: { item: 'bloodmagic:firescribetool' },
            w: { item: 'bloodmagic:waterscribetool' },
            B: { tag: 'c:rods/treated_wood' },
            A: { tag: 'c:dusts/diamond' }
        },
        pattern: ['AfA', 'aBe', 'AwA'],
        category: 'misc',
        result: { id: 'bloodmagic:ritualdiviner', count: 1 }
    }).id('modpack:bloodmagic/ritual_diviner_0')
    event.remove({ id: 'bloodmagic:ritual_diviner_0' })
})
