// Names of AbyssalCraft's dimensions on ritual pages (JEI and Necronomicon).
// The mod translates them before the game has loaded its language files, so it stored the language keys themselves.
// This puts the names in when joining a world. After switching language, join again.
ClientEvents.loggedIn(event => {
  if (!Platform.isLoaded('abyssalcraft')) return
  try {
    let RDN_registry = Java.loadClass('com.shinoow.abyssalcraft.api.ritual.RitualRegistry').instance()
    let RDN_ArrayList = Java.loadClass('java.util.ArrayList')
    let names = RDN_registry.getDimensionNameMappings()
    let count = 0
    new RDN_ArrayList(names.keySet()).forEach(dim => {
      let key = String(names.get(dim))
      if (!key.startsWith('necronomicon.information.')) return
      // Without '.title' it is the short name, e.g. 'Dreadlands': the long one needs a third line.
      let shown = Text.translate(key.replace('.title', '')).getString()
      RDN_registry.addDimensionToName(dim, shown)
      count++
    })
    console.info('[ritual dimension names] ' + count + ' corrected')
  } catch (e) {
    console.error('[ritual dimension names] failed: ' + e)
  }
})
