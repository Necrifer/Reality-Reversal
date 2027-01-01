ServerEvents.recipes(event => {
    // Just ctrl c + v the 7 const below for all MMCR... It's all the same thing.
    const ref = (key, id) => { if (typeof id !== 'string') return id; 
    const o = {}; 
    if (id.startsWith('#')) o.tag = id.slice(1); else o[key] = id; return o }
    const itemIn = (id, count) => ({ type: 'minecraft:item', io: 'input', item: ref('item', id), count: count || 1 })
    const fluidIn = (id, amount) => ({ type: 'minecraft:fluid', io: 'input', fluid: ref('fluid', id), amount: amount })
    const itemOut = (id, count) => ({ type: 'minecraft:item', io: 'output', stack: { id: id, count: count || 1 } })
    const fluidOut = (id, amount) => ({ type: 'minecraft:fluid', io: 'output', stack: { id: id, amount: amount } })
    const rfin = (amt) =>({type: 'neoforge:energy', io: 'input', fe_per_tick: amt})
    const rfout = (amt) =>({type: 'neoforge:energy', io: 'output', fe_per_tick: amt})
    function retainer(name,time, requirements){
        return event.custom({
        type: "mmcr:machine_recipe",
        recipe_pool: "mmcr:blood_retainer",
        tick_time: time,
        parallelized: true,
        requirements: requirements
    }).id('modpack:bloodretainer/'+name)
    }
    retainer('air_sigil', 200,[
        itemIn('bloodmagic:reagentair'),
        itemOut('bloodmagic:airsigil')
    ])
    retainer('ice_sigil', 200,[
        itemIn('bloodmagic:reagentfrost'),
        itemOut('bloodmagic:icesigil')
    ])
    retainer('seer_sigil', 200,[
        itemIn('bloodmagic:reagentsight'),
        itemOut('bloodmagic:seersigil')
    ])
    retainer('teleposition', 200,[
        itemIn('bloodmagic:reagentteleposition'),
        itemOut('bloodmagic:telepositionsigil')
    ])
    retainer('holding_sigil', 200,[
        itemIn('bloodmagic:reagentholding'),
        itemOut('bloodmagic:sigilofholding')
    ])
    retainer('lava_sigil', 200,[
        itemIn('bloodmagic:reagentlava',),
        itemOut('bloodmagic:lavasigil')
    ])
    retainer('water_sigil', 200,[
        itemIn('bloodmagic:reagentwater'),
        itemOut('bloodmagic:watersigil')
    ])
    retainer('growth_sigil', 200,[
    itemIn('bloodmagic:reagentgrowth'),
    itemOut('bloodmagic:growthsigil')])
    retainer('living_armor', 200,[
    itemIn('bloodmagic:reagentbinding',4),
    itemOut('bloodmagic:livingboots'),
    itemOut('bloodmagic:livingplate'),
    itemOut('bloodmagic:livinghelmet'),
    itemOut('bloodmagic:livingleggings')
    ])
    retainer('void_sigil', 200,[
    itemIn('bloodmagic:reagentvoid'),
    itemOut('bloodmagic:voidsigil')])
    retainer('bloodlight_sigil', 200,[
    itemIn('bloodmagic:reagentbloodlight'),
    itemOut('bloodmagic:bloodlightsigil')])
    retainer('supress_sigil', 200,[
    itemIn('bloodmagic:reagentsuppression'),
    itemOut('bloodmagic:sigilofsuppression')])
    retainer('magnet_sigil', 200,[
    itemIn('bloodmagic:reagentmagnetism'),
    itemOut('bloodmagic:sigilofmagnetism')])
})