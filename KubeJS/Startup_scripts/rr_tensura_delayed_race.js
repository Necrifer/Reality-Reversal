// Tensura: delays the race pick. New players get Human silently on first join, so Tensura's
// first-login race menu never opens. kubejs:race_awakening_scroll opens it later
// (scroll logic: server_scripts/rr_tensura_race_scroll.js). 
(function () {
  var EventPriority = Java.loadClass('net.neoforged.bus.api.EventPriority')
  var LoggedIn = Java.loadClass('net.neoforged.neoforge.event.entity.player.PlayerEvent$PlayerLoggedInEvent')
  var ServerPlayer = Java.loadClass('net.minecraft.server.level.ServerPlayer')
  var PENDING = 'rr_tensura_race_pending'

  StartupEvents.registry('item', event => {
    event.create('race_awakening_scroll')
      .formattedDisplayName(Text.of('Race Awakening Scroll').lightPurple())
      .tooltip('§7Choose your race. Only works once, before a race has been chosen.')
      .texture('tensura:item/race_reset_scroll')
      .maxStackSize(1)
      .glow(true)
  })

  // HIGHEST runs before Architectury's PLAYER_JOIN, where Tensura opens the menu when the race is empty.
  // Tensura classes are loaded here, not at script load, so their static fields read finished registries.
  NativeEvents.onEvent(EventPriority.HIGHEST, LoggedIn, function (event) {
    try {
      var player = event.getEntity()
      if (!(player instanceof ServerPlayer) || player.isSpectator()) return
      var RaceAPI = Java.loadClass('io.github.manasmods.manascore.race.api.RaceAPI')
      var races = RaceAPI.getRaceFrom(player)
      if (!races.getRace().isEmpty()) return
      var TensuraRaces = Java.loadClass('io.github.manasmods.tensura.registry.race.TensuraRaces')
      // Same call Tensura makes for the skillBeforeRace game rule. The overload is named explicitly:
      // with a null last argument Rhino cannot choose between the setRace overloads.
      races['setRace(io.github.manasmods.manascore.race.api.ManasRace,boolean,net.minecraft.network.chat.MutableComponent)'](
        TensuraRaces.HUMAN.get(), false, null)
      player.getPersistentData().putBoolean(PENDING, true)
    } catch (error) {
      console.error('[RR Tensura race] placeholder race failed: ' + error)
    }
  })
})()
