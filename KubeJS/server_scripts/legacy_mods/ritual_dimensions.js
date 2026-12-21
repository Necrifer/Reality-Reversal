// AbyssalCraft rituals in every dimension.
// The mod only allows them in the Overworld and its own four dimensions: elsewhere the altar doesn't form.
// Its config takes dimension numbers, but Legacy Connector hands those out again on every world load,
// so this looks each dimension up by name instead.
//
// The tier decides both the altar blocks and the weakest Necronomicon that works there:
//   0 cobblestone or darkstone cobblestone, any book   1 abyssal/coralium cobblestone, Abyssal Wasteland book
//   2 dreadstone/abyssalnite cobblestone, Dreadlands book            3 ethaxium bricks, Omothol book
// Rituals still need their own book, and rituals tied to one dimension still only work in that dimension.
// The Overworld and AbyssalCraft's own dimensions keep the mod's own tiers.
//
// Edit, then /reload.
(function () {
  const RD_DEFAULT_TIER = 0
  // Other tiers for single dimensions, e.g. 'minecraft:the_nether': 1
  const RD_TIERS = {
  }

  const RD_allow = key => {
    const RD_Manager = Java.loadClass('legacyconnector.v1_12_2.net.minecraftforge.common.DimensionManager')
    const RD_Rituals = Java.loadClass('com.shinoow.abyssalcraft.api.ritual.RitualRegistry')
    let name = String(key.location())
    let tier = RD_TIERS[name] === undefined ? RD_DEFAULT_TIER : RD_TIERS[name]
    RD_Rituals.instance().addDimensionToBookTypeConfig(RD_Manager.mcc$idOf(key), tier)
  }

  const RD_allowAll = server => {
    if (!server || !Platform.isLoaded('abyssalcraft')) return
    try {
      let count = 0
      server.levelKeys().forEach(key => { RD_allow(key); count++ })
      console.info('[rituals] allowed in ' + count + ' dimensions')
    } catch (e) {
      console.error('[rituals] failed: ' + e)
    }
  }

  ServerEvents.loaded(event => RD_allowAll(event.server)) // world load
  // /reload. On the first load there is no server yet, and the event above does the work.
  ServerEvents.afterRecipes(event => RD_allowAll(Java.loadClass('net.neoforged.neoforge.server.ServerLifecycleHooks').getCurrentServer()))
})()
