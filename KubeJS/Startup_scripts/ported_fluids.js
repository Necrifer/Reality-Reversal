// Required GTNA fluids: names/colors only, with native KubeJS defaults.
// Existing native gtceu:americium_plasma is intentionally not registered again.
(function () {
  var fluids = [
    {
      "id": "kubejs:chronomatic_glass",
      "name": "Chronomatic Glass",
      "color": 16777215,
      "still_texture": "kubejs:block/rr_fluid/chronomatic_glass",
      "flowing_texture": "kubejs:block/rr_fluid/chronomatic_glass"
    },
    {
      "id": "kubejs:eternity",
      "name": "Eternity",
      "color": 16777215,
      "still_texture": "kubejs:block/rr_fluid/eternity",
      "flowing_texture": "kubejs:block/rr_fluid/eternity"
    },
    {
      "id": "kubejs:hypogen",
      "name": "Hypogen",
      "color": 16777215,
      "still_texture": "kubejs:block/rr_fluid/hypogen",
      "flowing_texture": "kubejs:block/rr_fluid/hypogen"
    },
    {
      "id": "kubejs:phonon_medium",
      "name": "Phonon Medium",
      "color": 16777215,
      "still_texture": "kubejs:block/rr_fluid/phonon_medium",
      "flowing_texture": "kubejs:block/rr_fluid/phonon_medium"
    },
    {
      "id": "kubejs:raw_star_matter",
      "name": "Raw Star Matter",
      "color": 16777215,
      "still_texture": "kubejs:block/rr_fluid/raw_star_matter",
      "flowing_texture": "kubejs:block/rr_fluid/raw_star_matter"
    },
    {
      "id": "kubejs:rhugnor",
      "name": "Rhugnor",
      "color": 16777215,
      "still_texture": "kubejs:block/rr_fluid/rhugnor",
      "flowing_texture": "kubejs:block/rr_fluid/rhugnor"
    },
    {
      "id": "kubejs:white_dwarf_matter",
      "name": "White Dwarf Matter",
      "color": 16777215,
      "still_texture": "kubejs:block/rr_fluid/white_dwarf_matter",
      "flowing_texture": "kubejs:block/rr_fluid/white_dwarf_matter"
    }
  ];
  StartupEvents.registry('fluid', function (event) {
    fluids.forEach(function (fluid) {
      event.create(fluid.id)
        .displayName(fluid.name)
        .stillTexture(fluid.still_texture)
        .flowingTexture(fluid.flowing_texture)
        .tint(fluid.color)
        .translucent();
    });
  });
})();
