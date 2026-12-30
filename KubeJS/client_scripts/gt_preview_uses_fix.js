// Fixes right-clicks in the parts list of Apex's multiblock preview (JEI page and large preview).
// Apex asks JEI only for recipes that use the part as an ingredient. JEI keeps the recipes that run IN a machine under a
// separate role (CATALYST), so a controller's own recipe tabs were missing. This looks up both, like JEI's own "uses" key.
(function () {
  if (!Platform.isLoaded('gtapexadditions') || !Platform.isLoaded('jei')) return
  var PUF_Panel, PUF_Internal, PUF_Role, PUF_Types, PUF_List, PUF_Opening, PUF_RecipesGui
  try {
    PUF_Panel = Java.loadClass('com.omnicrox.gtaa.client.preview.PreviewPanel')
    PUF_Internal = Java.loadClass('mezz.jei.common.Internal')
    PUF_Role = Java.loadClass('mezz.jei.api.recipe.RecipeIngredientRole')
    PUF_Types = Java.loadClass('mezz.jei.api.constants.VanillaTypes')
    PUF_List = Java.loadClass('java.util.ArrayList')
    PUF_Opening = Java.loadClass('net.neoforged.neoforge.client.event.ScreenEvent$Opening')
    PUF_RecipesGui = Java.loadClass('mezz.jei.gui.recipes.RecipesGui')
  } catch (error) {
    console.warn('[gt_preview_uses_fix] Disabled, a required class is missing: ' + error)
    return
  }

  var show = function (stack, uses) {
    try {
      var runtime = PUF_Internal.getJeiRuntime()
      var factory = runtime.getJeiHelpers().getFocusFactory()
      var roles = String(uses) == 'true' ? [PUF_Role.INPUT, PUF_Role.CATALYST] : [PUF_Role.OUTPUT]
      var focuses = new PUF_List()
      roles.forEach(function (role) { focuses.add(factory.createFocus(role, PUF_Types.ITEM_STACK, stack)) })
      runtime.getRecipesGui().show(focuses)
    } catch (error) {
      console.error('[gt_preview_uses_fix] Lookup failed: ' + error)
    }
  }

  // Apex sets its own handler again on every JEI start, so ours is put back whenever JEI's recipe screen opens.
  var logged = false
  NativeEvents.onEvent(PUF_Opening, function (event) {
    if (!(event.getNewScreen() instanceof PUF_RecipesGui)) return
    try {
      PUF_Panel.SHOW_RECIPES = show
      if (!logged) console.info('[gt_preview_uses_fix] Parts list lookups include recipes run in the machine')
    } catch (error) {
      if (!logged) console.error('[gt_preview_uses_fix] Could not replace the click handler: ' + error)
    }
    logged = true
  })
})()
