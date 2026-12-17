// Use the native fluid-container model so selected resource-pack fluid textures remain available.
ClientEvents.generateAssets('after_mods', function (event) {
  var resources = {
    "kubejs:models/item/chronomatic_glass_bucket.json": {
      "parent": "neoforge:item/bucket",
      "apply_tint": true,
      "flip_gas": false,
      "loader": "neoforge:fluid_container",
      "fluid": "kubejs:chronomatic_glass"
    },
    "kubejs:models/item/eternity_bucket.json": {
      "parent": "neoforge:item/bucket",
      "apply_tint": true,
      "flip_gas": false,
      "loader": "neoforge:fluid_container",
      "fluid": "kubejs:eternity"
    },
    "kubejs:models/item/hypogen_bucket.json": {
      "parent": "neoforge:item/bucket",
      "apply_tint": true,
      "flip_gas": false,
      "loader": "neoforge:fluid_container",
      "fluid": "kubejs:hypogen"
    },
    "kubejs:models/item/phonon_medium_bucket.json": {
      "parent": "neoforge:item/bucket",
      "apply_tint": true,
      "flip_gas": false,
      "loader": "neoforge:fluid_container",
      "fluid": "kubejs:phonon_medium"
    },
    "kubejs:models/item/raw_star_matter_bucket.json": {
      "parent": "neoforge:item/bucket",
      "apply_tint": true,
      "flip_gas": false,
      "loader": "neoforge:fluid_container",
      "fluid": "kubejs:raw_star_matter"
    },
    "kubejs:models/item/rhugnor_bucket.json": {
      "parent": "neoforge:item/bucket",
      "apply_tint": true,
      "flip_gas": false,
      "loader": "neoforge:fluid_container",
      "fluid": "kubejs:rhugnor"
    },
    "kubejs:models/item/white_dwarf_matter_bucket.json": {
      "parent": "neoforge:item/bucket",
      "apply_tint": true,
      "flip_gas": false,
      "loader": "neoforge:fluid_container",
      "fluid": "kubejs:white_dwarf_matter"
    }
  };
  Object.keys(resources).forEach(function (id) {
    event.json(id, resources[id]);
  });
});
