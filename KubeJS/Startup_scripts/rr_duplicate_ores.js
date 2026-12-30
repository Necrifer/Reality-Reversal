// One ore per name in the Overworld: the listed same-name ores of other mods stop generating (GregTech is exempt).
// Writes kubejs/data/modpack/neoforge/biome_modifier/duplicate_ores_remove.json at game start. Do not edit that file by hand.
// Galacticraft copper, tin and aluminum are placed from code, so they are switched off in config/Galacticraft/core.conf.
// Oritech's uranium: kubejs/data/oritech/worldgen/configured_feature/. The Depths: rr_depths_all_ores.js.
// New chunks only. Full restart required after edits.
(function () {
  // Key: the ore that is kept. Value: same-name ores that stop generating.
  var DUPLICATES = {
    'mekanism:tin_ore': ['nuclearcraft:tin_ore', 'forestry:ore_tin'],
    'mekanism:lead_ore': ['immersiveengineering:lead', 'nuclearcraft:lead_ore'],
    'mekanism:uranium_ore': ['immersiveengineering:uranium', 'nuclearcraft:uranium_ore'],
    'nuclearcraft:silver_ore': ['immersiveengineering:silver', 'iceandfire:silver_ore', 'enderio_evolution:silver_ore',
      'enderio_evolution:silver_ore_lower', 'enderio_evolution:silver_ore_extra'],
    'oritech:nickel_ore': ['immersiveengineering:nickel', 'immersiveengineering:deep_nickel'],
    'oritech:deepslate_platinum_ore': ['nuclearcraft:platinum_ore'],
    'terramity:sapphire_ore': ['iceandfire:sapphire_ore']
  };

  var BuiltInRegistries = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries');
  var ResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation');

  StartupEvents.postInit(function () {
    var removed = [];
    var missing = [];
    Object.keys(DUPLICATES).forEach(function (kept) {
      // Without the kept ore, the others stay so the ore is never lost entirely.
      if (!BuiltInRegistries.BLOCK.containsKey(ResourceLocation.parse(kept))) {
        missing.push(kept);
        return;
      }
      DUPLICATES[kept].forEach(function (feature) {
        if (Platform.isLoaded(feature.split(':')[0])) removed.push(feature);
      });
    });
    JsonIO.write('kubejs/data/modpack/neoforge/biome_modifier/duplicate_ores_remove.json', {
      type: 'neoforge:remove_features', biomes: '#minecraft:is_overworld', features: removed
    });
    console.info('[RR Duplicate Ores] ' + removed.length + ' duplicate ore features removed.');
    if (missing.length > 0) console.warn('[RR Duplicate Ores] No block found for: ' + missing.join(', '));
  });
})();
