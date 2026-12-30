// Taint and Chaos Infused items, blocks and fluid. GregTech used to make these from the old startup material scripts;
// the 1.20.1 GregTech has no KubeJS materials, so they are plain KubeJS items under the same gtceu: IDs.
// Models and textures are GregTech's own, tinted with the old material colours (layer 0 main, layer 1 secondary).
// GregTech makes no recipes for them: see server_scripts/recipes/gt_taint_chaos.js.
;(function () {
  if (!Platform.isLoaded('gtceu')) return;
  // form: [model under gtceu:<item|block>/material_sets/, tag folder, is a block]
  var FORMS = {
    ingot: ['metallic/ingot', 'ingots'],
    dust: ['metallic/dust', 'dusts'],
    rod: ['metallic/rod', 'rods'],
    plate: ['metallic/plate', 'plates'],
    rotor: ['dull/rotor', 'rotors'],
    block: ['dull/block', 'storage_blocks', true],
    frame: ['dull/frame_gt', 'frames', true]
  };
  var MATERIALS = [
    { id: 'taint', color: 0x19DEEA, secondary: 0x0077DC, forms: { ingot: 'Taint Ingot', dust: 'Taint Dust', rod: 'Taint Rod', block: 'Block of Taint' } },
    { id: 'chaos_infused', color: 0x148E64, secondary: 0x063B2B, forms: { ingot: 'Chaos Infused Ingot', dust: 'Chaos Infused Dust', plate: 'Chaos Infused Plate', rotor: 'Chaos Infused Motor', block: 'Block of Infused Chaos', frame: 'Chaos Infused Frame' } }
  ];

  function each(blocks, callback) {
    MATERIALS.forEach(function (material) {
      Object.keys(material.forms).forEach(function (name) {
        var form = FORMS[name];
        if (!!form[2] === blocks) callback(material, name, form, 'gtceu:' + material.id + '_' + name, 'c:' + form[1]);
      });
    });
  }

  StartupEvents.registry('item', function (event) {
    each(false, function (material, name, form, id, tag) {
      event.create(id)
        .displayName(material.forms[name])
        .modelGenerator(function (model) { model.parent('gtceu:item/material_sets/' + form[0]); })
        .color(0, material.color)
        .color(1, material.secondary)
        .tag(tag)
        .tag(tag + '/' + material.id);
    });
  });

  StartupEvents.registry('block', function (event) {
    each(true, function (material, name, form, id, tag) {
      var block = event.create(id)
        .displayName(material.forms[name])
        .soundType('metal')
        .hardness(5)
        .resistance(6)
        .requiresTool(true)
        .modelGenerator(function (model) { model.parent('gtceu:block/material_sets/' + form[0]); })
        .color(0, material.color)
        .color(1, material.secondary)
        .item(function (item) { item.color(0, material.color).color(1, material.secondary); })
        .tagBoth(tag)
        .tagBoth(tag + '/' + material.id)
        .tagBlock('minecraft:mineable/pickaxe');
      if (name === 'frame') block.defaultCutout();
    });
  });

  StartupEvents.registry('fluid', function (event) {
    event.create('gtceu:chaos_infused')
      .displayName('Chaos Infused Fluid')
      .stillTexture('kubejs:block/thin_fluid_still')
      .flowingTexture('kubejs:block/thin_fluid_flow')
      .tint(0x148E64);
  });
})();
