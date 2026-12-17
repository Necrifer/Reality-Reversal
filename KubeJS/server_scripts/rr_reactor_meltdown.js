// Draconic reactor meltdown crafting (Design 1: real explosion), Draconic Evolution 3.1.4.
// - Reactor Fuel Port (kubejs:reactor_fuel_port), placed touching a reactor stabilizer,
//   injector or the core: pulls awakened draconium from containers on its other sides
//   while the reactor is cold, and with a redstone signal charges, then activates it.
// - Meltdown conversion: while a reactor is "beyond hope", blocks near the core that match
//   RECIPES are recorded. After the core explodes they become the output block in place.
//   The watch and conversion run in rr_compat 1.2.0 (gameplay/ReactorMeltdown; radius, delay and switch in
//   config/rr_compat-common.toml, section reactorMeltdown); this file only hands it RECIPES.
//   See migration/rr-compat-group-b-20261209/.
;(function () {
  // ---- Settings ----
  var PORT_ID = 'kubejs:reactor_fuel_port';
  var MAX_FUEL = 10383;      // same cap as the reactor screen
  var FUEL = {
    'draconicevolution:awakened_draconium_block': 1296,
    'draconicevolution:awakened_draconium_ingot': 144,
    'draconicevolution:awakened_draconium_nugget': 16
  };
  // input: block ID or '#tag'; output: block ID; chance: 0..1 per block.
  var RECIPES = [
    { input: 'minecraft:obsidian', output: 'minecraft:crying_obsidian', chance: 0.75 } // TEST placeholder
  ];

  // ---- Java ----
  // KubeJS blocks getClass(), so reactor block entities are recognised with instanceof.
  var CoreClass = Java.loadClass('com.brandon3055.draconicevolution.blocks.reactor.tileentity.TileReactorCore');
  var ComponentClass = Java.loadClass('com.brandon3055.draconicevolution.blocks.reactor.tileentity.TileReactorComponent');
  var ItemCaps = Java.loadClass('net.neoforged.neoforge.capabilities.Capabilities$ItemHandler');
  var Direction = Java.loadClass('net.minecraft.core.Direction');
  var Builtins = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries');
  var DIRS = Direction.values();
  var errors = {};

  function own(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
  function isCore(be) { return be !== null && be instanceof CoreClass; }
  function isComponent(be) { return be !== null && be instanceof ComponentClass; }
  function report(where, e) {
    var now = Date.now();
    if (!own(errors, where) || now - errors[where] > 60000) { errors[where] = now; console.error('[RR Reactor Meltdown] ' + where + ': ' + e); }
  }

  // ---- Meltdown conversion: hand RECIPES to rr_compat (it finds the cores itself) ----
  var Meltdown = null;
  try {
    Meltdown = Java.loadClass('io.github.necrifer.rrcompat.gameplay.ReactorMeltdown');
    Meltdown.clearRecipes();
    RECIPES.forEach(function (r) { Meltdown.recipe(r.input, r.output, r.chance); });
  } catch (e) {
    console.error('[RR Reactor Meltdown] rr_compat 1.2.0+ is not installed; meltdown conversion is off: ' + e);
    Meltdown = null;
  }
  // Used by rr_reactor_containment.js: a contained meltdown does no block conversion.
  global.rrServerHooks.rrMeltdownForget = function (level, pos) {
    if (Meltdown !== null) Meltdown.forget(level, pos);
  };

  // ---- Fuel port ----
  function findCore(level, pos) {
    for (var i = 0; i < DIRS.length; i++) {
      var be = level.getBlockEntity(pos.relative(DIRS[i]));
      if (isCore(be)) return be;
      if (isComponent(be)) {
        var core = be.tryGetCore();
        if (core !== null) return core;
      }
    }
    return null;
  }
  function feed(level, pos, core) {
    var free = MAX_FUEL - (Number(core.reactableFuel.get()) + Number(core.convertedFuel.get()));
    for (var i = 0; i < DIRS.length && free >= 16; i++) {
      var side = pos.relative(DIRS[i]);
      var near = level.getBlockEntity(side);
      if (isCore(near) || isComponent(near)) continue;
      var handler = level.getCapability(ItemCaps.BLOCK, side, DIRS[i].getOpposite());
      if (handler === null) continue;
      for (var s = 0; s < handler.getSlots() && free >= 16; s++) {
        var stack = handler.getStackInSlot(s);
        if (stack.isEmpty()) continue;
        var id = String(Builtins.ITEM.getKey(stack.getItem()));
        if (!own(FUEL, id)) continue;
        var want = Math.min(stack.getCount(), Math.floor(free / FUEL[id]));
        if (want <= 0) continue;
        var got = handler.extractItem(s, want, false).getCount();
        if (got > 0) { core.reactableFuel.add(got * FUEL[id]); free -= got * FUEL[id]; }
      }
    }
  }
  BlockEvents.blockEntityTick(PORT_ID, function (event) {
    try {
      var block = event.getBlock(), level = block.getLevel(), pos = block.getPos();
      var core = findCore(level, pos);
      if (core === null) return;
      var state = String(core.reactorState.get().name());
      if (state === 'COLD') feed(level, pos, core);
      if (level.hasNeighborSignal(pos)) {
        if (core.canCharge()) core.chargeReactor();
        else if (core.canActivate()) core.activateReactor();
      }
    } catch (e) { report('fuel port', e); }
  });

  ServerEvents.recipes(function (event) {
    event.shaped(PORT_ID, ['DHD', 'HCH', 'DHD'], {
      D: 'draconicevolution:awakened_draconium_ingot',
      H: 'minecraft:hopper',
      C: 'draconicevolution:awakened_core'
    }).id('kubejs:reactor_fuel_port');
  });
})();
