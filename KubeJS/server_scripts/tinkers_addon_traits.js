// Drops and soul collecting for Avaritia Integration's and Mystical Agradditions' Tinkers' traits.
// Their own code does not load in this pack; the other effects are in kubejs/data/<mod>/tinkering/modifiers/.
// Built with migration/tinkers-traits-20261227/addon_traits.py. Counts the tool in the main hand.
;(function () {
  if (!Platform.isLoaded('tconstruct')) return

  var TATModifierUtil = Java.loadClass('slimeknights.tconstruct.library.tools.helper.ModifierUtil')
  var TATModifierId = Java.loadClass('slimeknights.tconstruct.library.modifiers.ModifierId')
  var TAT_PROSPEROUS = TATModifierId.tryParse('mysticalagradditions:prosperous')
  var TAT_SIPHONER = TATModifierId.tryParse('mysticalagradditions:soul_siphoner')
  var TAT_CONDENSING = TATModifierId.tryParse('avaritia_integration:condensing')
  var TAT_BLAZE = TATModifierId.tryParse('avaritia_integration:blaze_crown')
  var TAT_SOULS = Platform.isLoaded('mysticalagriculture')
  var TATSoulUtils = TAT_SOULS ? Java.loadClass('com.blakebr0.mysticalagriculture.api.util.MobSoulUtils') : null
  var TATSoulApi = TAT_SOULS ? Java.loadClass('com.blakebr0.mysticalagriculture.api.MysticalAgricultureAPI') : null

  function tatLevel(stack, id) { return TATModifierUtil.getModifierLevel(stack, id) }
  // chance is per trait level
  function tatRoll(stack, id, chance) {
    var level = tatLevel(stack, id)
    return level > 0 && Math.random() < chance * level
  }

  EntityEvents.drops(event => {
    var killer = event.source.actual
    if (!killer || !killer.isPlayer()) return
    var tool = killer.mainHandItem
    if (tool.isEmpty()) return
    if (tatRoll(tool, TAT_PROSPEROUS, 0.08)) event.addDrop(Item.of('mysticalagriculture:prosperity_shard'))
    if (tatRoll(tool, TAT_CONDENSING, 0.05)) event.addDrop(Item.of('avaritia:neutron_pile'))
    if (String(event.entity.type).indexOf('skeleton') >= 0 && tatRoll(tool, TAT_BLAZE, 0.15)) {
      event.addDrop(Item.of('minecraft:wither_skeleton_skull'))
    }
  })

  // Ores only, so placing and breaking a block again cannot farm the drops.
  BlockEvents.drops(event => {
    var tool = event.tool
    if (!tool || tool.isEmpty() || !event.block.blockState.hasTag('c:ores')) return
    if (tatRoll(tool, TAT_PROSPEROUS, 0.08)) event.addItem(Item.of('mysticalagriculture:prosperity_shard'))
    if (tatRoll(tool, TAT_CONDENSING, 0.05)) event.addItem(Item.of('avaritia:neutron_pile'))
  })

  // Same steps as Mystical Agriculture's own dagger: jars that already hold this soul first, then empty ones.
  if (TAT_SOULS) EntityEvents.death(event => {
    var killer = event.source.actual
    if (!killer || !killer.isPlayer()) return
    var left = tatLevel(killer.mainHandItem, TAT_SIPHONER)
    if (left <= 0) return
    var soul = TATSoulApi.getMobSoulTypeRegistry().getMobSoulTypeByEntity(event.entity)
    if (!soul || !soul.isEnabled()) return
    var inv = killer.inventory
    for (var pass = 0; pass < 2; pass++) {
      for (var slot = 0; slot < inv.getContainerSize() && left > 0; slot++) {
        var jar = inv.getItem(slot)
        if (jar.isEmpty() || jar.id != 'mysticalagriculture:soul_jar') continue
        if ((TATSoulUtils.getType(jar) == null) != (pass == 1)) continue
        if (!TATSoulUtils.canAddTypeToJar(jar, soul)) continue
        left = TATSoulUtils.addSoulsToJar(jar, soul, left)
      }
    }
  })
})()
