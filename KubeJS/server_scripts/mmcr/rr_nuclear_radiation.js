// Nuclear Radiation API. Bq measures activity, not NuclearCraft RAD/dose.
// The Sulfur Cube chaos processing (once a second over every entity) and the Sulfur Cube ignore entry moved to
// rr_compat 1.2.0 (gameplay/SulfurCubeChaos; values in config/rr_compat-common.toml, section sulfurCubeChaos),
// see migration/rr-compat-group-b-20261209/. Only the MMCR cleanup hook stays here: it runs per recipe, not per tick.
;(function () {
  var Attachments = Java.loadClass('igentuman.nr.radiation.storage.NRAttachments');
  var Registry = Java.loadClass('igentuman.nr.radiation.source.WorldSourceRegistry');
  var Config = Java.loadClass('igentuman.nr.config.RadiationConfig');
  var ChunkPos = Java.loadClass('net.minecraft.world.level.ChunkPos');
  // Paid cleanup removes deposited isotopes and residual clouds, not intact fuel.
  var LeftOverSource = Java.loadClass('igentuman.nr.radiation.source.LeftOverRadSource');
  var Sable = Java.loadClass('igentuman.nr.integration.sable.SableIntegration');
  var cleanupReports = {};
  global.rrServerHooks.rrMmcrRadiationCleanup = function (tile) {
    var level = tile.getLevel(), pos = tile.getBlockPos();
    var center = Sable.projectChunkPos(level, pos), cx = Number(center.x), cz = Number(center.z);
    var registry = Registry.get(level), now = Number(level.getTime());
    var chunkBefore = 0, chunkAfter = 0, loaded = 0, changed = 0;
    var residualBefore = 0, residualAfter = 0, residuals = 0, liveSources = 0;
    var floor = Math.max(Number(Config.ACTIVITY_FLOOR_BQ.get()), Number(Config.WORLD_SOURCE_MIN_BQ.get()));
    for (var dx = -8; dx <= 8; dx++) for (var dz = -8; dz <= 8; dz++) {
      var cp = new ChunkPos(cx + dx, cz + dz), chunk = level.getChunkSource().getChunkNow(cp.x, cp.z);
      if (chunk === null) continue;
      loaded++;
      var data = chunk.getData(Attachments.CHUNK_RADIATION.get());
      // Do not copy profiles or dirty save data for the many already-clean chunks.
      if (!data.isEmpty()) {
        var air = data.air().copy(now), water = data.water().copy(now), soil = data.soil().copy(now);
        chunkBefore += Number(data.totalActivityBq());
        // reduceAtoms divides by its argument: 1/0.9 leaves 90% of each isotope.
        air.reduceAtoms(1 / 0.9); water.reduceAtoms(1 / 0.9); soil.reduceAtoms(1 / 0.9);
        chunkAfter += Number(air.totalActivityBq()) + Number(water.totalActivityBq()) + Number(soil.totalActivityBq());
        // ChunkPos and BlockPos are both coercible in KubeJS; select the chunk overload explicitly.
        registry['setChunkRadiation(net.minecraft.world.level.ChunkPos,igentuman.nr.api.RadiationProfile,igentuman.nr.api.RadiationProfile,igentuman.nr.api.RadiationProfile)'](cp, air, water, soil);
        changed++;
      }
    }
    // Picking up/despawning dropped fuel creates LeftOverRadSource objects.
    // These irradiate entities and redeposit contamination separately from chunk data.
    // all() returns a snapshot, so registry removal during this pass is safe.
    var sources = registry.all().iterator();
    while (sources.hasNext()) {
      var source = sources.next();
      if (!source.isActive()) continue;
      var sourceChunk = Sable.projectChunkPos(level, source.getPosition());
      if (Math.abs(Number(sourceChunk.x) - cx) > 8 || Math.abs(Number(sourceChunk.z) - cz) > 8) continue;
      if (level.getChunkSource().getChunkNow(sourceChunk.x, sourceChunk.z) === null) continue;
      if (!(source instanceof LeftOverSource)) { liveSources++; continue; }
      residuals++;
      residualBefore += Number(source.activityBq());
      source.getProfile().reduceAtoms(1 / 0.9);
      var remaining = Number(source.activityBq());
      // Match the mod's own world-source floor; refresh cached expiry after reduction.
      if (remaining <= 0 || remaining < floor) {
        source.markDead();
        registry.remove(source.getId());
      } else {
        source.recomputeExpiry();
        residualAfter += remaining;
      }
    }
    // Existing Nuclear Radiation level-save hooks persist the updated residual profiles.
    // Bound diagnostics to one line/minute/controller, even with a ten-tick recipe.
    var key = String(level.dimension) + '|' + pos.getX() + '|' + pos.getY() + '|' + pos.getZ();
    var report = cleanupReports[key];
    if (!report || now < report.tick) report = {tick: now - 1200, cycles: 0, chunks: 0, residuals: 0, chunkRemoved: 0, residualRemoved: 0};
    report.cycles++; report.chunks += changed; report.residuals += residuals;
    report.chunkRemoved += Math.max(0, chunkBefore - chunkAfter);
    report.residualRemoved += Math.max(0, residualBefore - residualAfter);
    if (now - report.tick >= 1200) {
      console.info('[RR Nuclear Radiation cleanup] ' + key + '; cycles=' + report.cycles +
        ', loaded chunks=' + loaded + ', chunk cleanup passes=' + report.chunks +
        ', deposited activity removed=' + report.chunkRemoved.toExponential(3) + ' Bq' +
        ', residual cleanup passes=' + report.residuals +
        ', residual activity removed=' + report.residualRemoved.toExponential(3) + ' Bq' +
        ', intact sources still emitting=' + liveSources);
      report = {tick: now, cycles: 0, chunks: 0, residuals: 0, chunkRemoved: 0, residualRemoved: 0};
    }
    cleanupReports[key] = report;
  };
})();
