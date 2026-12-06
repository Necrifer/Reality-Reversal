// Reactor Containment Chamber (MMCR), Design 2 of the Draconic reactor meltdown crafting.
// Restart after editing this file. Callbacks only forward to server hooks in
// kubejs/server_scripts/rr_reactor_containment.js, so the logic can be changed with /reload.
MMCREvents.startup(event => {
    const hook = (name, context) => {
        const fn = global.rrServerHooks[name]
        if (typeof fn === 'function') fn(context)
    }
    event
        .createMachine('mmcr:reactor_containment')
        .recipePool('mmcr:reactor_containment')
        .displayNameKey('machine.mmcr.reactor_containment')
        .appearance('draconicevolution:awakened_draconium_block')
        // No parallelism: one reactor per run.
        .recipeBehavior(behavior => {
            behavior.beforeStart(context => hook('rrContainmentStart', context))
            behavior.recipeTick(context => hook('rrContainmentTick', context))
            behavior.beforeFinish(context => hook('rrContainmentFinish', context))
        })
        .register()
})
