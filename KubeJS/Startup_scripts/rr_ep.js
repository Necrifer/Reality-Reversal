// EP systems: Condensed EP / LB / Power items, the EP Condenser, the Limit Breaker, and the native events behind the EP gates.
// Logic and the gate list live in server_scripts/rr_ep.js (can be changed with /reload).
// Restart after editing this file. Notes: migration/ep-gates-20261216/NOTES.md
(function () {
  // id -> kubejs:condensed_ep_<id>. `value` is text so the omega tier can hold a number no double can.
  // condensable: Tensura stores current aura and magicule up to 2,147,483,647 each, so a player can never
  // hold (or spend) more than about 4.29 billion current EP. Higher tiers cannot be made from current EP.
  var TIERS = [
    { id: 't1', name: 'Condensed EP I', value: '1e3', label: '1,000', color: 0xFFFFFF, condensable: true },
    { id: 't2', name: 'Condensed EP II', value: '1e5', label: '100,000', color: 0x7CFC9A, condensable: true },
    { id: 't3', name: 'Condensed EP III', value: '1e7', label: '10 million', color: 0x55C8FF, condensable: true },
    { id: 't4', name: 'Condensed EP IV', value: '1e9', label: '1 billion', color: 0xB47CFF, condensable: true },
    { id: 't5', name: 'Condensed EP V', value: '1e12', label: '1 trillion', color: 0xFF7CE0, condensable: false },
    { id: 't6', name: 'Condensed EP VI', value: '1e15', label: '1 quadrillion', color: 0xFF5555, condensable: false },
    { id: 't7', name: 'Condensed EP VII', value: '1e18', label: '1 quintillion', color: 0xFFAA00, condensable: false },
    { id: 'omega', name: 'Condensed EP Omega', value: '1e400', label: '1e400', color: 0xFFF04D, omega: true, condensable: false }
  ]
  global.rrEpTiers = TIERS

  // Condensed LB adds Limit Breaks, Condensed Power adds bonus Power. Values are text (Power passes 1e308).
  // No recipes yet: kept for the late progression plan.
  var LB_TIERS = [
    { id: 'lb_1', name: 'Condensed LB I', value: '1', label: '1 LB', color: 0xFFD9A0 },
    { id: 'lb_2', name: 'Condensed LB II', value: '10', label: '10 LB', color: 0xFFB347 },
    { id: 'lb_3', name: 'Condensed LB III', value: '100', label: '100 LB', color: 0xFF7F2A },
    { id: 'lb_4', name: 'Condensed LB IV', value: '1000', label: '1,000 LB', color: 0xFF3B1F },
    { id: 'lb_5', name: 'Condensed LB V', value: '10000', label: '10,000 LB', color: 0xD0103A }
  ]
  var POWER_TIERS = [
    { id: 'power_1', name: 'Condensed Power I', value: '1e15', label: '1e15 Power', color: 0xC8F7FF },
    { id: 'power_2', name: 'Condensed Power II', value: '1e50', label: '1e50 Power', color: 0x7FD8FF },
    { id: 'power_3', name: 'Condensed Power III', value: '1e100', label: '1e100 Power', color: 0x4A90FF },
    { id: 'power_4', name: 'Condensed Power IV', value: '1e400', label: '1e400 Power', color: 0x6A4CFF },
    { id: 'power_5', name: 'Condensed Power V', value: '1e1000', label: '1e1,000 Power', color: 0xA12BFF },
    { id: 'power_6', name: 'Condensed Power VI', value: '1e10000', label: '1e10,000 Power', color: 0xFF2BD6 }
  ]
  global.rrLbTiers = LB_TIERS
  global.rrPowerTiers = POWER_TIERS
  // Every item whose right-click the server script handles.
  var USABLE = { 'kubejs:ep_condenser': true, 'kubejs:limit_breaker': true }
  TIERS.concat(LB_TIERS, POWER_TIERS).forEach(function (tier) { USABLE['kubejs:condensed_' + (TIERS.indexOf(tier) >= 0 ? 'ep_' : '') + tier.id] = true })

  StartupEvents.registry('item', function (event) {
    TIERS.forEach(function (tier) {
      var item = event.create('condensed_ep_' + tier.id)
        .displayName(tier.name)
        .texture('tensura:item/high_quality_magic_crystal')
        .color(0, tier.color)
        .tooltip('§b' + tier.label + ' EP')
      if (tier.omega) item.tooltip('§7Test item: adds to the OmegaNum counter, not to your EP.').glow(true)
      else item.tooltip('§7Use: restores current EP. §8In Creative: raises max EP (test).')
    })
    function absorbable(list, texture) {
      list.forEach(function (tier) {
        event.create('condensed_' + tier.id)
          .displayName(tier.name)
          .texture(texture)
          .color(0, tier.color)
          .tooltip('§6' + tier.label)
          .tooltip('§7Sneak + use: absorb it.')
      })
    }
    absorbable(LB_TIERS, 'tensura:item/daemon_core')
    absorbable(POWER_TIERS, 'tensura:item/slime_core')
    event.create('limit_breaker')
      .displayName('Limit Breaker')
      .texture('tensura:item/orb_of_domination')
      .tooltip('§7Use twice with aura and magicule both at 2,147,483,647: gain 1 LB.')
      .tooltip('§cCosts that much max aura and max magicule too.')
      .maxStackSize(1)
      .glow(true)
    event.create('ep_condenser')
      .displayName('EP Condenser')
      .texture('tensura:item/element_core_empty')
      .tooltip('§7Use: turns current EP into Condensed EP.')
      .tooltip('§7Sneak + use: changes the tier.')
      .maxStackSize(1)
  })

  var EventPriority = Java.loadClass('net.neoforged.bus.api.EventPriority')
  var ServerPlayer = Java.loadClass('net.minecraft.server.level.ServerPlayer')
  var Registries = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
  var RightClickItem = Java.loadClass('net.neoforged.neoforge.event.entity.player.PlayerInteractEvent$RightClickItem')
  var RightClickBlock = Java.loadClass('net.neoforged.neoforge.event.entity.player.PlayerInteractEvent$RightClickBlock')
  var PlaceEvent = Java.loadClass('net.neoforged.neoforge.event.level.BlockEvent$EntityPlaceEvent')
  var TravelEvent = Java.loadClass('net.neoforged.neoforge.event.entity.EntityTravelToDimensionEvent')

  function hook(name) {
    var fn = global.rrServerHooks ? global.rrServerHooks[name] : null
    return typeof fn === 'function' ? fn : null
  }
  // HIGHEST: other mods cancel right-clicks before KubeJS's own events see them (2026-12-09).
  function listen(type, name, handler) {
    NativeEvents.onEvent(EventPriority.HIGHEST, type, function (event) {
      try {
        var player = event.getEntity()
        if (player instanceof ServerPlayer) handler(event, player)
      } catch (error) {
        console.error('[RR EP] ' + name + ' failed: ' + error)
      }
    })
  }

  listen(RightClickItem, 'item use', function (event, player) {
    var stack = event.getItemStack()
    var id = String(Registries.ITEM.getKey(stack.getItem()))
    if (!USABLE[id]) return
    event.setCanceled(true)
    var use = hook('rrEpItemUse')
    if (use) use(player, stack, id)
  })

  // Gates: the hook returns true when the player may continue.
  function gate(event, player, type, id) {
    var allowed = hook('rrEpGateAllows')
    if (allowed && !allowed(player, type, id)) event.setCanceled(true)
  }
  listen(RightClickBlock, 'machine gate', function (event, player) {
    var block = event.getLevel().getBlockState(event.getPos()).getBlock()
    gate(event, player, 'block', String(Registries.BLOCK.getKey(block)))
  })
  listen(PlaceEvent, 'placement gate', function (event, player) {
    gate(event, player, 'block', String(Registries.BLOCK.getKey(event.getPlacedBlock().getBlock())))
  })
  listen(TravelEvent, 'dimension gate', function (event, player) {
    gate(event, player, 'dimension', String(event.getDimension().location()))
  })
})()
