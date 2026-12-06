// Fixes "NULL Singularity" for Re:JAOPCA Singularities' singularities after a world load.
// Re-Avaritia 1.4.4 looks singularities up in a list it builds during the data reload.
// Re:JAOPCA registers its ~460 singularities later, when the server starts, and Avaritia's
// registerPersistentSingularity() stores them without rebuilding that list. Avaritia can't
// find them, so they show as "NULL". A /reload rebuilds the list, which is what this does
// once the server has loaded.
// Starting and finalizing a script transaction rebuilds the list from data, persistent and
// script singularities. Starting one clears CraftTweaker/KubeJS singularity operations made
// through Avaritia's script API; this pack has none.
;(function () {
  var Listener = Java.loadClass('committee.nova.mods.avaritia.core.singularity.SingularityReloadListener')

  function refresh(when) {
    try {
      var registry = Listener.INSTANCE
      var before = registry.getAllSingularities().size()
      registry.beginScriptTransaction()
      registry.finalizeScriptTransaction()
      var after = registry.getAllSingularities().size()
      console.info('[Avaritia singularity refresh] ' + when + ': ' + before + ' -> ' + after + ' singularities')
    } catch (e) {
      console.error('[Avaritia singularity refresh] ' + when + ' failed: ' + e)
    }
  }

  ServerEvents.loaded(function (event) {
    refresh('server loaded')
    // Second pass in case Re:JAOPCA registers after the loaded event.
    event.server.scheduleInTicks(20, function () { refresh('20 ticks later') })
  })
})()
