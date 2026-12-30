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
    }).id('modpack:astralsorcery/sooty_marble_raw')
    event.custom({
        type: 'minecraft:crafting_shaped',
        key: { A: { item: 'bloodmagic:ritualstone' }, D: { item: 'spectrum:moonstone_shard' } },
        pattern: ['DDD', 'DAD', 'DDD'],
        category: 'building',
        result: { id: 'bloodmagic:duskritualstone', count: 8 }
    }).id('modpack:astralsorcery/sooty_marble_raw_2')
    event.custom({
        type: 'minecraft:crafting_shaped',
        key: { A: { item: 'bloodmagic:ritualstone' }, B: { item: 'botania:rune_earth' } },
        pattern: ['BBB', 'BAB', 'BBB'],
        category: 'building',
        result: { id: 'bloodmagic:earthritualstone', count: 8 }
    }).id('modpack:astralsorcery/sooty_marble_raw_3')
    event.custom({
        type: 'minecraft:crafting_shaped',
        key: { A: { item: 'bloodmagic:ritualstone' }, B: { item: 'botania:rune_fire' } },
        pattern: ['BBB', 'BAB', 'BBB'],
        category: 'building',
        result: { id: 'bloodmagic:fireritualstone', count: 8 }
    }).id('modpack:astralsorcery/sooty_marble_raw_4')
    event.custom({
        type: 'minecraft:crafting_shaped',
        key: { A: { item: 'bloodmagic:ritualstone' }, B: { item: 'botania:quartz_sunny' } },
        pattern: ['BBB', 'BAB', 'BBB'],
        category: 'building',
        result: { id: 'bloodmagic:lightritualstone', count: 8 }
    }).id('modpack:astralsorcery/sooty_marble_raw_5')
    event.custom({
        type: 'minecraft:crafting_shaped',
        key: { A: { item: 'bloodmagic:ritualstone' }, B: { item: 'botania:rune_water' } },
        pattern: ['BBB', 'BAB', 'BBB'],
        category: 'building',
        result: { id: 'bloodmagic:waterritualstone', count: 8 }
    }).id('modpack:astralsorcery/sooty_marble_raw_6')
})
