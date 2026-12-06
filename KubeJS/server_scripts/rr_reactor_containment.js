// Reactor Containment Chamber (Design 2), called from startup_scripts/mmcr multis/reactor_containment.js.
// - Start: refused (inputs kept) unless the reactor core in the chamber is "beyond hope".
// - Every recipe tick: holds Draconic Evolution's explosion countdown at HOLD_TICKS or more.
//   If the run stalls (no power, missing inputs, broken shell) the hold stops and the real
//   explosion goes off as normal.
// - Finish: outputs go to the output ports; one tick later the core is removed and a small
//   explosion that breaks no blocks plays inside the chamber.
;(function () {
  // KubeJS blocks getClass(), so the core is recognised with instanceof.
  var CoreClass = Java.loadClass('com.brandon3055.draconicevolution.blocks.reactor.tileentity.TileReactorCore');
  var CORE_DISTANCE = 6;   // controller to core: centre of the 13x13x13 shell
  var HOLD_TICKS = 200;    // the DE countdown is never allowed below this while a run is active
  var BLAST_POWER = 4.0;   // cosmetic explosion; ExplosionInteraction.NONE breaks no blocks
  var KEY_DONE = 'rr_containment_done'; // MMCR may retry beforeFinish; apply effects once.

  var BlockPos = Java.loadClass('net.minecraft.core.BlockPos');
  var Interaction = Java.loadClass('net.minecraft.world.level.Level$ExplosionInteraction');
  // [x, z] steps for north, south, east, west. Plain numbers: Rhino can't resolve
  // BlockPos.relative(Direction, int) and doesn't expose Direction.getStepX().
  var SIDES = [[0, -1], [0, 1], [1, 0], [-1, 0]];

  function log(m) { console.info('[RR Reactor Containment] ' + m); }
  function coreOf(machine) {
    var level = machine.level(), origin = machine.controllerPos();
    for (var i = 0; i < SIDES.length; i++) {
      var pos = new BlockPos(origin.getX() + SIDES[i][0] * CORE_DISTANCE, origin.getY(), origin.getZ() + SIDES[i][1] * CORE_DISTANCE);
      var be = level.getBlockEntity(pos);
      if (be !== null && be instanceof CoreClass) return be;
    }
    return null;
  }
  function meltingDown(core) { return core !== null && String(core.reactorState.get().name()) === 'BEYOND_HOPE'; }

  // MMCR shows nothing when a start is refused (the controller just sits at 0%),
  // so the reason is logged, at most once per REFUSE_LOG_TICKS per controller.
  var REFUSE_LOG_TICKS = 200, lastRefusal = {};
  function logRefusal(machine, reason) {
    var key = String(machine.controllerPos()), now = Number(machine.level().getTime());
    if (lastRefusal[key] !== undefined && now - lastRefusal[key] < REFUSE_LOG_TICKS) return;
    lastRefusal[key] = now;
    log('Start refused at ' + key + ': ' + reason);
  }

  global.rrServerHooks.rrContainmentStart = function (context) {
    var machine = context.machineContext();
    machine.controller().getPersistentData().remove(KEY_DONE);
    var core = coreOf(machine);
    if (meltingDown(core)) return;
    context.cancel();
    logRefusal(machine, core === null
      ? 'no reactor core ' + CORE_DISTANCE + ' blocks behind the controller'
      : 'reactor state is ' + core.reactorState.get().name() + ', a run needs BEYOND_HOPE (meltdown)');
  };

  global.rrServerHooks.rrContainmentTick = function (context) {
    var core = coreOf(context.machineContext());
    if (!meltingDown(core)) return;
    var countdown = Number(core.explosionCountdown.get());
    if (countdown >= 0 && countdown < HOLD_TICKS) core.explosionCountdown.set(HOLD_TICKS);
  };

  global.rrServerHooks.rrContainmentFinish = function (context) {
    var machine = context.machineContext();
    var tile = machine.controller(), data = tile.getPersistentData();
    if (data.getBoolean(KEY_DONE)) return;
    data.putBoolean(KEY_DONE, true);
    tile.setChanged();
    var core = coreOf(machine);
    if (!meltingDown(core)) { context.discardOutputs(); log('No melting core at finish near ' + machine.controllerPos() + '; outputs discarded'); return; }
    var level = machine.level(), pos = core.getBlockPos();
    if (typeof global.rrServerHooks.rrMeltdownForget === 'function') global.rrServerHooks.rrMeltdownForget(level, pos);
    // Removing a pattern block resets the machine, so wait until MMCR has finished the run.
    var contain = function () {
      try {
        level.removeBlock(pos, false);
        level.explode(null, pos.getX() + 0.5, pos.getY() + 0.5, pos.getZ() + 0.5, BLAST_POWER, Interaction.NONE);
        log('Contained meltdown at ' + pos);
      } catch (e) { console.error('[RR Reactor Containment] containment failed at ' + pos + ': ' + e); }
    };
    var server = level.getServer();
    if (typeof server.scheduleInTicks === 'function') server.scheduleInTicks(1, contain); else contain();
  };
})();
