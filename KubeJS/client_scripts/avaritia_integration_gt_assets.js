// Avaritia Integration's GregTech module (1.1.1) has two asset bugs that show as missing textures:
//  1. Its fluids ask GTCEu for own textures (block/fluids/fluid.<name>) that the jar does not contain.
//     The missing sprite names are pointed at the fluid art the mod does ship (no image is copied).
//  2. GTCEu's generated item models are ignored, because the module registers as 'avaritia_integration_gregtech'
//     while its items are in the 'avaritia_integration' namespace. The same models are generated here.
// Delete this file once the mod fixes both.
ClientEvents.generateAssets('after_mods', function (event) {
  var ns = 'avaritia_integration:';

  // missing sprite -> art in the mod: [fluid id, still, flowing]
  var fluidArt = [
    ['infinity', 'molten_infinity_still', 'molten_infinity_flow'],
    ['molten_infinity', 'molten_infinity_still', 'molten_infinity_flow'],
    ['infinity_plasma', 'molten_infinity_still', 'molten_infinity_flow_inverted'],
    ['neutron', 'molten_neutron_still', 'molten_neutron_flow'],
    ['crystal_matrix', 'molten_crystal_matrix_still', 'molten_crystal_matrix_flow'],
    ['blaze_cube', 'molten_blaze_still', 'molten_blaze_flow']
  ];
  var sources = [];
  fluidArt.forEach(function (f) {
    sources.push({ type: 'minecraft:single', resource: ns + 'block/' + f[1], sprite: ns + 'block/fluids/fluid.' + f[0] });
    sources.push({ type: 'minecraft:single', resource: ns + 'block/' + f[2], sprite: ns + 'block/fluids/fluid.' + f[0] + '_flow' });
  });
  event.json('minecraft:atlases/blocks.json', { sources: sources });

  // part item id ('*' = material) -> GTCEu part model; these materials use GTCEu's default 'dull' icon set
  var parts = {
    '*_foil': 'foil',
    '*_rotor': 'rotor',
    'hot_*_ingot': 'ingot_hot',
    'small_*_dust': 'dust_small',
    'tiny_*_dust': 'dust_tiny',
    'small_*_gear': 'gear_small',
    'small_*_spring': 'spring_small'
  };
  ['infinity', 'neutron', 'crystal_matrix', 'blaze_cube'].forEach(function (material) {
    Object.keys(parts).forEach(function (pattern) {
      event.json(ns + 'models/item/' + pattern.replace('*', material) + '.json', {
        parent: 'gtceu:item/material_sets/dull/' + parts[pattern]
      });
    });
  });

  // buckets, same as GTCEu's item/bucket/bucket.json (the Molten Infinity bucket has its own model in the mod)
  ['infinity', 'infinity_plasma', 'neutron', 'crystal_matrix', 'crystal_matrix_plasma', 'blaze_cube', 'blaze_cube_plasma'].forEach(function (fluid) {
    event.json(ns + 'models/item/' + fluid + '_bucket.json', {
      parent: 'neoforge:item/bucket_drip',
      loader: 'neoforge:fluid_container',
      fluid: ns + fluid,
      flip_gas: fluid.endsWith('_plasma'),
      apply_fluid_luminosity: true
    });
  });
});
