// Tensura: delays the race pick. New players get Human silently on first join, so Tensura's
// first-login race menu never opens. kubejs:race_awakening_scroll opens it later
// (scroll logic: server_scripts/rr_tensura_race_scroll.js). 
(function () {
  var EventPriority = Java.loadClass('net.neoforged.bus.api.EventPriority')
  var LoggedIn = Java.loadClass('net.neoforged.neoforge.event.entity.player.PlayerEvent$PlayerLoggedInEvent')
  var ServerPlayer = Java.loadClass('net.minecraft.server.level.ServerPlayer')
  var RightClickItem = Java.loadClass('net.neoforged.neoforge.event.entity.player.PlayerInteractEvent$RightClickItem')
  var Registries = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
  var PENDING = 'rr_tensura_race_pending'
  var SE_DONE = 'rr_mysticism_soul_energy_init'

  // Mysticism rolls a player's starting Soul Energy in ReincarnationMenu.checkForFirstLogin, but only while
  // the race is still empty. The placeholder Human below fills the race first, so the roll never happened and
  // SE stayed at the attribute default (50): every Unique was refused under the uniqueSECost game rule.
  // This repeats Mysticism's roll once per player (new players and players stuck at 50). Added 2026-12-12.
  function rrInitSoulEnergy(player) {
    var data = player.persistentData
    if (data.getBoolean(SE_DONE)) return
    try {
      var Attrs = Java.loadClass('io.github.Memoires.mysticism.registry.attributes.MysticismAttributes')
      var Storages = Java.loadClass('io.github.Memoires.mysticism.storage.MysticismStorages')
      var AttrHandler = Java.loadClass('io.github.Memoires.mysticism.handler.AttributeHandler')
      var TensuraRules = Java.loadClass('io.github.manasmods.tensura.world.TensuraGameRules')
      var max = player.getAttribute(Attrs.MAX_SOUL_ENERGY)
      if (max == null) return
      if (max.getBaseValue() <= 50) {
        var se = AttrHandler.getWeightedSoulEnergy()
        if (player.level().getGameRules().getBoolean(TensuraRules.RIMURU_MODE)) se = 3000000
        max.setBaseValue(se)
        var storage = Storages.getSoulEnergyFrom(player)
        storage.setSoulEnergy(se)
        storage.markDirty()
        try {
          var Component = Java.loadClass('net.minecraft.network.chat.Component')
          var Style = Java.loadClass('net.minecraft.network.chat.Style')
          var ChatFormatting = Java.loadClass('net.minecraft.ChatFormatting')
          var msg = Component['translatable(java.lang.String,java.lang.Object[])']('mysticism.soulEnergy.acquire_start', [AttrHandler.getShortenedNumber(se)])
          player.sendSystemMessage(msg.setStyle(Style.EMPTY['withColor(net.minecraft.ChatFormatting)'](ChatFormatting.GOLD)))
        } catch (msgError) {
          console.warn('[RR Tensura race] Soul Energy message failed: ' + msgError)
        }
        console.info('[RR Tensura race] Soul Energy set to ' + se + ' for ' + player.getGameProfile().getName())
      }
      data.putBoolean(SE_DONE, true)
    } catch (error) {
      console.error('[RR Tensura race] Soul Energy setup failed: ' + error)
    }
  }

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
      if (!races.getRace().isEmpty()) {
        rrInitSoulEnergy(player)
        return
      }
      var TensuraRaces = Java.loadClass('io.github.manasmods.tensura.registry.race.TensuraRaces')
      // Same call Tensura makes for the skillBeforeRace game rule. The overload is named explicitly:
      // with a null last argument Rhino cannot choose between the setRace overloads.
      races['setRace(io.github.manasmods.manascore.race.api.ManasRace,boolean,net.minecraft.network.chat.MutableComponent)'](
        TensuraRaces.HUMAN.get(), false, null)
      // KubeJS data (kept through death), the same store the scroll script reads.
      player.persistentData.putBoolean(PENDING, true)
      rrInitSoulEnergy(player)
    } catch (error) {
      console.error('[RR Tensura race] placeholder race failed: ' + error)
    }
  })

  // Scroll use. Caught here at HIGHEST priority because KubeJS's ItemEvents.rightClicked runs at normal
  // priority and skips right-clicks another mod already cancelled. The logic stays in the server script.
  NativeEvents.onEvent(EventPriority.HIGHEST, RightClickItem, function (event) {
    try {
      var player = event.getEntity()
      if (!(player instanceof ServerPlayer)) return
      if (String(Registries.ITEM.getKey(event.getItemStack().getItem())) !== 'kubejs:race_awakening_scroll') return
      event.setCanceled(true)
      var use = global.rrServerHooks ? global.rrServerHooks.rrRaceScrollUse : null
      if (typeof use === 'function') use(player)
      else console.error('[RR Tensura race] scroll used but server_scripts/rr_tensura_race_scroll.js has not loaded')
    } catch (error) {
      console.error('[RR Tensura race] scroll use failed: ' + error)
    }
  })
})()
