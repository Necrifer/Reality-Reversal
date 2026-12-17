// Ascension: gates the Codex awakening ("Ascend.", Ctrl+L) behind kubejs:codex_awakening_item.
// Ascension awakens the Codex once vanilla play time >= unlockMinutes (config/tensura/ascension-common.toml)
// and the flag PlayerPersisted."ascension:codex".awakened is false. It sends that flag to the client
// on login, and the client only opens the Codex when it is true.
// While a player is gated this script keeps the flag:
//   - false just before Ascension's login handler, so the client is told "not awakened";
//   - true right after it, so Ascension's per-tick check never fires.
// Opening the gate (server_scripts/rr_ascension_codex_gate.js) clears the flag; on the next tick Ascension
// plays its own awakening sequence. Do not set unlockMinutes to 0: Ascension then awakens everyone on login.
// Full restart required after edits. Notes: migration/ascension-codex-gate-20261206/NOTES.md
(function () {
  var EventPriority = Java.loadClass('net.neoforged.bus.api.EventPriority')
  var LoggedIn = Java.loadClass('net.neoforged.neoforge.event.entity.player.PlayerEvent$PlayerLoggedInEvent')
  var ServerPlayer = Java.loadClass('net.minecraft.server.level.ServerPlayer')
  var Registries = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
  var RightClickItem =Java.loadClass('net.neoforged.neoforge.event.entity.player.PlayerInteractEvent$RightClickItem')
  var GATED = 'rr_codex_gated' // KubeJS persistent data: true = Codex still locked by this script

  StartupEvents.registry('item', event => {
    event.create('codex_awakening_item')
      .formattedDisplayName(Text.of('Codex Awakening Sigil').green())
      .tooltip('§7Awakens the Codex (Ctrl + L).')
      .texture('ascension:item/heaven_essence')
      .maxStackSize(1)
      .glow(true)
  })

  // Same NBT path as Ascension's CodexResearch.data(): NeoForge data, kept through death.
  // In KubeJS, getPersistentData() returns KubeJS's own data; NeoForge's is getForgePersistentData().
  function codexData(player) {
    var root = player.getForgePersistentData()
    var persisted = root.getCompound('PlayerPersisted')
    var codex = persisted.getCompound('ascension:codex')
    persisted.put('ascension:codex', codex)
    root.put('PlayerPersisted', persisted)
    return codex
  }

  function onLogin(name, handler) {
    return function (event) {
      try {
        var player = event.getEntity()
        if (player instanceof ServerPlayer) handler(player)
      } catch (error) {
        console.error('[RR Codex gate] ' + name + ' failed: ' + error)
      }
    }
  }

  NativeEvents.onEvent(EventPriority.HIGHEST, LoggedIn, onLogin('pre-login', function (player) {
    var data = player.persistentData
    // Stray copy written into KubeJS data by the 2026-12-06 version (wrong store); Ascension never read it.
    data.remove('PlayerPersisted')
    // First login with this script: gate only players whose Codex has not awakened yet.
    if (!data.contains(GATED)) data.putBoolean(GATED, !codexData(player).getBoolean('awakened'))
    if (data.getBoolean(GATED)) codexData(player).putBoolean('awakened', false)
  }))

  NativeEvents.onEvent(EventPriority.LOWEST, LoggedIn, onLogin('post-login', function (player) {
    if (player.persistentData.getBoolean(GATED)) codexData(player).putBoolean('awakened', true)
  }))

  // Item use. Handled here at HIGHEST priority, not with ItemEvents.rightClicked: KubeJS's own hook runs at
  // normal priority and skips events another mod already cancelled, which happened in testing (2026-12-09).
  NativeEvents.onEvent(EventPriority.HIGHEST, RightClickItem, function (event) {
    try {
      var player = event.getEntity()
      if (!(player instanceof ServerPlayer)) return
      if (String(Registries.ITEM.getKey(event.getItemStack().getItem())) !== 'kubejs:codex_awakening_item') return
      event.setCanceled(true)
      var data = player.persistentData
      if (!data.getBoolean(GATED)) {
        player.displayClientMessage(Text.of('Your Codex has already awakened.').red(), true)
        return
      }
      data.putBoolean(GATED, false)
      codexData(player).putBoolean('awakened', false) // Ascension's tick check now plays its awakening
      console.info('[RR Codex gate] opened for ' + player.getGameProfile().getName())
      player.displayClientMessage(Text.of('The Codex stirs...').green(), true)
    } catch (error) {
      console.error('[RR Codex gate] item use failed: ' + error)
    }
  })
})()
