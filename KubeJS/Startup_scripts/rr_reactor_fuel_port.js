// Reactor Fuel Port: lets machines fuel and start a Draconic Evolution reactor.
// Logic lives in kubejs/server_scripts/rr_reactor_meltdown.js.
StartupEvents.registry('block', function (event) {
    event.create('reactor_fuel_port')
        .displayName('Reactor Fuel Port')
        .texture('draconicevolution:block/awakened_draconium_block_side')
        .soundType('metal')
        .hardness(5)
        .resistance(6)
        .requiresTool(true)
        .tagBlock('minecraft:mineable/pickaxe')
        .tagBlock('minecraft:needs_iron_tool')
        .blockEntity(function (info) {
            info.serverTicking();
            info.tickFrequency(20);
            info.tickOffset(0);
        });
});
