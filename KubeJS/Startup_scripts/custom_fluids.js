// KubeJS 2101.7.2: textures/tint belong to fluid; temperature to fluid type.
StartupEvents.registry('fluid', function (event) {
  event.create('fluid_charged_fluix')
    .displayName('Fluid Charged Fluix')
    .stillTexture('kubejs:block/thin_fluid_still')
    .flowingTexture('kubejs:block/thin_fluid_flow')
    .tint(0x87E8FF)
    .translucent();

  event.create('molten_chaos')
    .displayName('Molten Chaos')
    .stillTexture('kubejs:block/thin_fluid_still')
    .flowingTexture('kubejs:block/thin_fluid_flow')
    .tint(0x080201)
    .translucent()
    .type(function (type) { type.temperature(6000); });

  event.create('eden_fluid')
    .displayName('Light of Dawn')
    .stillTexture('kubejs:block/thin_fluid_still')
    .flowingTexture('kubejs:block/thin_fluid_flow')
    .tint(0xF5A700)
    .type(function (type) { type.temperature(280000); })
  event.create('liquid_rich')
    .displayName('Dissolved riches')
    .stillTexture('kubejs:block/thin_fluid_still')
    .flowingTexture('kubejs:block/thin_fluid_flow')
    .tint(0xFAF100)
  event.create('aurorial_call')
    .displayName('Aurorial Call')
    .stillTexture('kubejs:block/thin_fluid_still')
    .flowingTexture('kubejs:block/thin_fluid_flow')
    .tint(0x0096FA)
  event.create('faint_arcane')
    .displayName('Faint Arcane Essence')
    .stillTexture('kubejs:block/thin_fluid_still')
    .flowingTexture('kubejs:block/thin_fluid_flow')
    .tint(0x09700E6)
  event.create('instability')
    .displayName('Instability fluid')
    .stillTexture('kubejs:block/thin_fluid_still')
    .flowingTexture('kubejs:block/thin_fluid_flow')
    .translucent()
    .tint(0x09700E6)

  // Kept from OmniSequence: Transfinite (removed 2026-12-13); used by the GT material singularity_sequence_matter.
  event.create('singularity_sequence_matter')
    .displayName('Singularity Sequence Matter')
    .stillTexture('molecularmanipulator:block/singularity_sequence_matter_still')
    .flowingTexture('molecularmanipulator:block/singularity_sequence_matter_flow')
    .translucent();
});
