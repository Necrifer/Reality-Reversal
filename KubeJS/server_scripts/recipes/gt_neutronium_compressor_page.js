// Fills the "Neutronium Compressor" JEI page of the Apex multiblocks (Black Hole Containment Field, Matter Fabricator, ...).
// Apex converts Avaritia's compressor recipes only once such a machine has run, but JEI builds its pages on world join,
// so the page stayed empty. This asks Apex to convert them as soon as the server is up, before JEI starts.
// Singleplayer only: on a dedicated server the client would need the same call.
(function () {
  if (!Platform.isLoaded('gtapexadditions') || !Platform.isLoaded('avaritia')) return
  ServerEvents.loaded(event => {
    try {
      var NCP_Logic = Java.loadClass('com.omnicrox.gtaa.common.recipe.NeutroniumCompressionLogic')
      var count = NCP_Logic.INSTANCE.recipes(event.server.getRecipeManager()).size()
      console.info('[Neutronium Compressor page] ' + count + ' Avaritia compressor recipes ready for JEI')
    } catch (error) {
      console.error('[Neutronium Compressor page] failed: ' + error)
    }
  })
})()
