// Draconic reactor meltdown crafting (Design 1: real explosion), Draconic Evolution 3.1.4.
// - Reactor Fuel Port (kubejs:reactor_fuel_port), placed touching a reactor stabilizer,
//   injector or the core: pulls awakened draconium from containers on its other sides
//   while the reactor is cold, and with a redstone signal charges, then activates it.
// - Meltdown conversion: while a reactor is "beyond hope", blocks near the core that match
//   RECIPES are recorded. After the core explodes they become the output block in place.
;(function () {
  // ---- Settings ----
  var CORE_ID = 'draconicevolution:reactor_core';
  var PORT_ID = 'kubejs:reactor_fuel_port';
  var CONVERT_RADIUS = 8;    // blocks from the core that can be converted (sphere)
  var CONVERT_DELAY = 100;   // ticks after the core disappears; DE clears the crater ring by ring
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
  var BlockPos = Java.loadClass('net.minecraft.core.BlockPos');
  var Builtins = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries');
  var Registries = Java.loadClass('net.minecraft.core.registries.Registries');
  var TagKey = Java.loadClass('net.minecraft.tags.TagKey');
  var RL = Java.loadClass('net.minecraft.resources.ResourceLocation');
  var KEY = 'rr_de_meltdown_v1';
  var DIRS = Direction.values();

  var tags = RECIPES.map(function (r) {
    return r.input.charAt(0) === '#' ? TagKey.create(Registries.BLOCK, RL.parse(r.input.substring(1))) : null;
  });
  var data = null, ticks = {}, errors = {};

  function own(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
  function isCore(be) { return be !== null && be instanceof CoreClass; }
  function isComponent(be) { return be !== null && be instanceof ComponentClass; }
  function report(where, e) {
    var now = Date.now();
    if (!own(errors, where) || now - errors[where] > 60000) { errors[where] = now; console.error('[RR Reactor Meltdown] ' + where + ': ' + e); }
  }

  // ---- Saved state: tracked cores and pending conversions ----
  function load(server) {
    if (data !== null) return data;
    var raw = String(server.persistentData.getString(KEY));
    try { data = raw.length ? JSON.parse(raw) : null; } catch (e) { data = null; }
    if (data === null || typeof data.cores !== 'object' || !Array.isArray(data.pending)) data = { cores: {}, pending: [] };
    return data;
  }
  function save(server) { server.persistentData.putString(KEY, JSON.stringify(data)); }
  // KubeJS turns level.dimension into a property; getDimension() returns the dimension ID.
  function dimOf(level) { return String(level.getDimension()); }
  function track(level, pos) {
    var server = level.getServer(), d = load(server), dim = dimOf(level);
    var k = dim + '|' + pos.getX() + '|' + pos.getY() + '|' + pos.getZ();
    if (own(d.cores, k)) return;
    d.cores[k] = { dim: dim, x: pos.getX(), y: pos.getY(), z: pos.getZ(), melt: false, snap: [] };
    save(server);
  }

  // Used by rr_reactor_containment.js: a contained meltdown does no block conversion.
  global.rrServerHooks.rrMeltdownForget = function (level, pos) {
    var server = level.getServer(), d = load(server);
    var k = dimOf(level) + '|' + pos.getX() + '|' + pos.getY() + '|' + pos.getZ();
    if (own(d.cores, k)) { delete d.cores[k]; save(server); }
  };

  ServerEvents.loaded(function () { data = null; });
  BlockEvents.placed(CORE_ID, function (event) { track(event.getLevel(), event.getBlock().getPos()); });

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
      track(level, core.getBlockPos());
      var state = String(core.reactorState.get().name());
      if (state === 'COLD') feed(level, pos, core);
      if (level.hasNeighborSignal(pos)) {
        if (core.canCharge()) core.chargeReactor();
        else if (core.canActivate()) core.activateReactor();
      }
    } catch (e) { report('fuel port', e); }
  });

  // ---- Meltdown watch and conversion ----
  function matches(state, i) {
    var r = RECIPES[i];
    return tags[i] !== null ? state.is(tags[i]) : String(Builtins.BLOCK.getKey(state.getBlock())) === r.input;
  }
  function scan(level, c) {
    var out = [], r2 = CONVERT_RADIUS * CONVERT_RADIUS;
    for (var dx = -CONVERT_RADIUS; dx <= CONVERT_RADIUS; dx++)
      for (var dy = -CONVERT_RADIUS; dy <= CONVERT_RADIUS; dy++)
        for (var dz = -CONVERT_RADIUS; dz <= CONVERT_RADIUS; dz++) {
          if (dx * dx + dy * dy + dz * dz > r2) continue;
          var x = c.x + dx, y = c.y + dy, z = c.z + dz;
          var state = level.getBlockState(new BlockPos(x, y, z));
          if (state.isAir()) continue;
          for (var i = 0; i < RECIPES.length; i++) if (matches(state, i)) { out.push([x, y, z, i]); break; }
        }
    return out;
  }
  function convert(level, p) {
    var done = 0;
    for (var i = 0; i < p.snap.length; i++) {
      var e = p.snap[i], r = RECIPES[e[3]];
      if (r === undefined || Math.random() >= r.chance) continue;
      level.getBlock(new BlockPos(e[0], e[1], e[2])).set(r.output);
      done++;
    }
    console.info('[RR Reactor Meltdown] ' + p.dim + ' ' + p.x + ',' + p.y + ',' + p.z + ': converted ' + done + ' of ' + p.snap.length + ' blocks');
  }
  LevelEvents.tick(function (event) {
    var level = event.getLevel();
    if (level.isClientSide()) return;
    var dim = dimOf(level);
    ticks[dim] = (ticks[dim] || 0) + 1;
    if (ticks[dim] % 20 !== 0) return;
    try {
      var server = level.getServer(), d = load(server), dirty = false, now = Number(level.getTime()); // KubeJS has no getGameTime(); the pack uses getTime()
      for (var k in d.cores) {
        if (!own(d.cores, k)) continue;
        var c = d.cores[k];
        if (c.dim !== dim) continue;
        var pos = new BlockPos(c.x, c.y, c.z);
        if (!level.isLoaded(pos)) continue;
        var be = level.getBlockEntity(pos);
        if (isCore(be)) {
          if (String(be.reactorState.get().name()) === 'BEYOND_HOPE') { c.melt = true; c.snap = scan(level, c); dirty = true; }
          continue;
        }
        if (c.melt && c.snap.length) d.pending.push({ dim: dim, x: c.x, y: c.y, z: c.z, due: now + CONVERT_DELAY, snap: c.snap });
        delete d.cores[k];
        dirty = true;
      }
      for (var i = d.pending.length - 1; i >= 0; i--) {
        var p = d.pending[i];
        if (p.dim !== dim || now < p.due) continue;
        d.pending.splice(i, 1);
        dirty = true;
        convert(level, p);
      }
      if (dirty) save(server);
    } catch (e) { report('meltdown watch', e); }
  });

  ServerEvents.recipes(function (event) {
    event.shaped(PORT_ID, ['DHD', 'HCH', 'DHD'], {
      D: 'draconicevolution:awakened_draconium_ingot',
      H: 'minecraft:hopper',
      C: 'draconicevolution:awakened_core'
    }).id('kubejs:reactor_fuel_port');
  });
})();
