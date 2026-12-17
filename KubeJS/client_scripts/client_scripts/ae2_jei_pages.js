// TEMPORARY: AE2 19.2.20 ships EMI and REI integration but no JEI plugin, so the Inscriber, Charger and
// In-World Transformation pages are missing from JEI (the machines still work). This rebuilds those three
// pages with KubeJEI from the client recipe manager. When AE2 updates, check whether its JEI pages are back;
// if they are, delete this file (notes: migration/ae2-jei-pages-20261207/NOTES.md).
// Category ids use the kubejs namespace so they cannot clash with AE2's own ids if its plugin returns.
;(function () {
  var INSCRIBER = 'kubejs:ae2_inscriber';
  var CHARGER = 'kubejs:ae2_charger';
  var TRANSFORM = 'kubejs:ae2_transform';
  // ARGB colours as signed 32-bit ints: Rhino will not pass a number above 2^31-1 to a Java int.
  var TEXT_COLOR = 0xFF404040 | 0;
  var ARROW_COLOR = 0xFF8B8B8B | 0;

  var C = null;
  var warned = {};
  var warnOnce = function (key, msg) {
    if (warned[key]) return;
    warned[key] = true;
    console.warn('[ae2_jei_pages] ' + msg);
  };

  // Loaded on first use: client scripts run before AE2 has finished registering.
  var loadClasses = function () {
    if (C != null) return;
    var names = {
      Minecraft: 'net.minecraft.client.Minecraft',
      AERecipeTypes: 'appeng.recipes.AERecipeTypes',
      InscriberProcessType: 'appeng.recipes.handlers.InscriberProcessType',
      FluidStack: 'net.neoforged.neoforge.fluids.FluidStack'
    };
    var loaded = {};
    for (var key in names) loaded[key] = Java.loadClass(names[key]);
    // Optional: without Almost Unified nothing is hidden in JEI, so pages keep their own items.
    try {
      loaded.AlmostUnified = Java.loadClass('com.almostreliable.unified.api.AlmostUnified');
    } catch (err) {
      loaded.AlmostUnified = null;
    }
    C = loaded;
  };

  var ready = function () {
    try {
      loadClasses();
      return true;
    } catch (err) {
      warnOnce('classes', 'Disabled, a required class is missing: ' + err);
      return false;
    }
  };

  // Almost Unified hides non-target items in JEI; a page whose output is hidden would be hidden too.
  var visibleStack = function (stack) {
    if (C.AlmostUnified == null) return stack;
    try {
      var item = stack.getItem();
      var target = C.AlmostUnified.INSTANCE.getVariantItemTarget(item);
      if (target == null || String(target) === String(item)) return stack;
      return target.getDefaultInstance().copyWithCount(stack.getCount());
    } catch (err) {
      warnOnce('unified', 'Almost Unified lookup failed, some pages may stay hidden: ' + err);
      return stack;
    }
  };

  var stacksOf = function (ids) {
    var out = [];
    ids.forEach(function (id) {
      var stack = Item.of(id);
      if (stack.isEmpty()) return;
      out.push(stack);
    });
    return out;
  };

  var recipesOf = function (type) {
    var level = C.Minecraft.getInstance().level;
    if (level == null) return [];
    return level.getRecipeManager().getAllRecipesFor(type).toArray();
  };

  // Simple right-pointing arrow, 22x15, drawn with fills (no texture needed).
  var drawArrow = function (graphics, x, y) {
    graphics.fill(x, y + 6, x + 15, y + 9, ARROW_COLOR);
    for (var i = 0; i < 7; i++) graphics.fill(x + 15 + i, y + i, x + 16 + i, y + 15 - i, ARROW_COLOR);
  };

  var font = function () { return C.Minecraft.getInstance().font; };

  var inputSlot = function (layout, x, y, ingredient) {
    var slot = layout.addInput(x, y).setStandardSlotBackground();
    if (ingredient != null && !ingredient.isEmpty()) slot.addIngredient(ingredient);
    return slot;
  };

  var outputSlot = function (layout, x, y, stack) {
    return layout.addOutput(x, y).setOutputSlotBackground().addItemStack(visibleStack(stack));
  };

  // Per-page text, keyed by recipe id, filled while the recipes are registered.
  var labels = {};

  var addCategories = function (event) {
    var inscriber = event.create(INSCRIBER)
      .setTitle(Text.translatable('gui.ae2.Inscriber'))
      .setIcon(Item.of('ae2:inscriber'))
      .setSize(100, 62);
    inscriber.addCatalysts(stacksOf(['ae2:inscriber', 'extendedae:ex_inscriber']));
    inscriber.setDrawHandler(function (recipe, slotsView, graphics, mouseX, mouseY) {
      drawArrow(graphics, 40, 23);
    });

    var charger = event.create(CHARGER)
      .setTitle(Text.translatable('block.ae2.charger'))
      .setIcon(Item.of('ae2:charger'))
      .setSize(90, 26);
    charger.addCatalysts(stacksOf(['ae2:charger', 'extendedae:ex_charger', 'ae2:crank']));
    charger.setDrawHandler(function (recipe, slotsView, graphics, mouseX, mouseY) {
      drawArrow(graphics, 32, 5);
    });

    var transform = event.create(TRANSFORM)
      .setTitle(Text.translatable('ae2.rei_jei_integration.transform_category'))
      .setIcon(Item.of('ae2:fluix_crystal'))
      .setSize(150, 56);
    transform.addCatalysts(stacksOf(['minecraft:water_bucket', 'minecraft:tnt']));
    transform.setDrawHandler(function (recipe, slotsView, graphics, mouseX, mouseY) {
      drawArrow(graphics, 94, 9);
      var label = labels[String(recipe.getId())];
      if (label != null) graphics.drawString(font(), label, 0, 46, TEXT_COLOR, false);
    });
  };

  // Top / middle / bottom inputs in a column, output on the right.
  var fillInscriber = function (layout, recipe) {
    var consumed = recipe.getProcessType() == C.InscriberProcessType.PRESS;
    // AE2 has a lang key for "Consumed" only; presses that stay in the machine get a plain label.
    var tip = [consumed ? Text.translatable('ae2.rei_jei_integration.consumed') : Text.of('Not consumed')];
    var top = inputSlot(layout, 12, 1, recipe.getTopOptional());
    inputSlot(layout, 12, 23, recipe.getMiddleInput());
    var bottom = inputSlot(layout, 12, 45, recipe.getBottomOptional());
    if (!recipe.getTopOptional().isEmpty()) top.setTooltip(tip);
    if (!recipe.getBottomOptional().isEmpty()) bottom.setTooltip(tip);
    outputSlot(layout, 78, 23, recipe.getResultItem());
  };

  var fillCharger = function (layout, recipe) {
    inputSlot(layout, 6, 5, recipe.getIngredient());
    outputSlot(layout, 68, 5, recipe.getResultItem());
  };

  // Up to 3 inputs per row, then the fluid or TNT that triggers it, then the output.
  var fillTransform = function (layout, recipe, id) {
    var ingredients = recipe.getIngredients().toArray();
    ingredients.forEach(function (ing, i) {
      inputSlot(layout, 1 + (i % 3) * 18, 1 + Math.floor(i / 3) * 18, ing);
    });
    var circumstance = recipe.getCircumstance();
    var trigger = layout.addRenderOnly(66, 10);
    if (circumstance.isExplosion()) {
      trigger.addItemStack(Item.of('minecraft:tnt'));
      labels[id] = Text.translatable('gui.ae2.TransformTypeExplode');
    } else {
      var fluids = circumstance.getFluidsForRendering();
      if (!fluids.isEmpty()) {
        var fluid = fluids.get(0);
        trigger.addFluidStack(new C.FluidStack(fluid, 1000));
        labels[id] = Text.translatable('gui.ae2.TransformTypeThrowInFluid', fluid.getFluidType().getDescription());
      }
    }
    outputSlot(layout, 128, 10, recipe.getResultItem());
  };

  // Registers every recipe of one AE2 type on one category; a broken recipe is skipped, not fatal.
  var addAll = function (event, category, type, fill) {
    var count = 0;
    event.modify(category, function (wrapper) {
      recipesOf(type).forEach(function (holder) {
        var id = String(holder.id());
        var recipe = holder.value();
        try {
          wrapper.add(id, function (layout) { fill(layout, recipe, id); });
          count++;
        } catch (err) {
          warnOnce('add:' + id, 'Skipped ' + id + ': ' + err);
        }
      });
    });
    return count;
  };

  KubeJEIEvents.categories(function (event) {
    if (!ready()) return;
    try {
      addCategories(event);
    } catch (err) {
      warnOnce('categories', 'Could not create the AE2 categories: ' + err);
    }
  });

  KubeJEIEvents.recipes(function (event) {
    if (!ready()) return;
    labels = {};
    var counts = [];
    [
      [INSCRIBER, C.AERecipeTypes.INSCRIBER, fillInscriber],
      [CHARGER, C.AERecipeTypes.CHARGER, fillCharger],
      [TRANSFORM, C.AERecipeTypes.TRANSFORM, fillTransform]
    ].forEach(function (entry) {
      try {
        counts.push(entry[0] + '=' + addAll(event, entry[0], entry[1], entry[2]));
      } catch (err) {
        warnOnce('recipes:' + entry[0], 'Could not add ' + entry[0] + ' recipes: ' + err);
      }
    });
    console.info('[ae2_jei_pages] Registered AE2 pages: ' + counts.join(', '));
  });
})();
