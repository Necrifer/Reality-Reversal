// Mana and Artifice (1.20.1 via Legacy Connector) gives every wet living entity mna:soaked (300 ticks)
// on each tick it lacks it (CommonEventHandler living tick). If an immunity or cleanse effect removes
// Soaked from a player, it comes back the next tick: an apply/remove loop with a sound each time.
// After a player's Soaked is removed early, or after it gets applied 3+ times within 2 seconds,
// re-application to that player is refused until 5 seconds pass with no attempt (i.e. out of water and
// rain for 5 s). Mobs and players who keep Soaked normally are not affected. Full restart required.
(function () {
  if (!Platform.isLoaded('mna')) return;

  var EventPriority = Java.loadClass('net.neoforged.bus.api.EventPriority');
  var Applicable = Java.loadClass('net.neoforged.neoforge.event.entity.living.MobEffectEvent$Applicable');
  var Remove = Java.loadClass('net.neoforged.neoforge.event.entity.living.MobEffectEvent$Remove');
  var ApplicableResult = Java.loadClass('net.neoforged.neoforge.event.entity.living.MobEffectEvent$Applicable$Result');
  var Player = Java.loadClass('net.minecraft.world.entity.player.Player');

  var SOAKED = 'mna:soaked';
  var HOLD_TICKS = 100;   // refuse re-application until this long after the last attempt
  var LOOP_WINDOW = 40;   // ticks
  var LOOP_COUNT = 3;     // applications inside the window that count as a loop
  var state = {};         // player uuid -> { blockUntil, apps: [gameTime...] }
  var reported = false;

  function isSoaked(holder) {
    return holder != null && String(holder.getRegisteredName()) === SOAKED;
  }

  function entry(player) {
    var id = String(player.getStringUuid());
    var s = state[id];
    if (!s) { s = { blockUntil: -1, apps: [] }; state[id] = s; }
    return s;
  }

  function report(error) {
    if (reported) return;
    reported = true;
    console.error('[rr_mna_soaked_loop] ' + error);
  }

  // Soaked removed early (cleanse, immunity, milk...): start the hold.
  NativeEvents.onEvent(EventPriority.LOWEST, Remove, function (event) {
    try {
      if (event.isCanceled()) return;
      var player = event.getEntity();
      if (!(player instanceof Player) || player.level.isClientSide()) return;
      if (!isSoaked(event.getEffect())) return;
      entry(player).blockUntil = player.level.getTime() + HOLD_TICKS;
    } catch (error) {
      report(error);
    }
  });

  NativeEvents.onEvent(EventPriority.LOWEST, Applicable, function (event) {
    try {
      var player = event.getEntity();
      if (!(player instanceof Player) || player.level.isClientSide()) return;
      var instance = event.getEffectInstance();
      if (instance == null || !isSoaked(instance.getEffect())) return;
      if (event.getResult() == ApplicableResult.DO_NOT_APPLY) return;

      var now = player.level.getTime();
      var s = entry(player);
      if (now < s.blockUntil) {
        s.blockUntil = now + HOLD_TICKS; // still wet: keep holding
        event.setResult(ApplicableResult.DO_NOT_APPLY);
        return;
      }
      // Fallback for removals that skip the Remove event: count rapid re-applications.
      s.apps = s.apps.filter(function (t) { return now - t < LOOP_WINDOW; });
      s.apps.push(now);
      if (s.apps.length >= LOOP_COUNT) {
        s.apps = [];
        s.blockUntil = now + HOLD_TICKS;
        event.setResult(ApplicableResult.DO_NOT_APPLY);
      }
    } catch (error) {
      report(error);
    }
  });
})();
