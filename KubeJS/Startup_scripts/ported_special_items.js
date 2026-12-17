// Animated items ported from GT Nexus (gtna). Pruned 2026-12-12; see migration/gtna-cleanup-20261212/.
// Names, texture layers and colors are preserved; source item behavior is omitted.
(function () {
  var items = [
    {
      "id": "kubejs:carbon_nanites",
      "name": "Carbon Nanites",
      "textures": {
        "layer0": "kubejs:item/rr/ported_nanites_generic",
        "layer1": "kubejs:item/rr/ported_nanites_generic_overlay"
      },
      "color": 1315860
    },
    {
      "id": "kubejs:gold_nanites",
      "name": "Gold Nanites",
      "textures": {
        "layer0": "kubejs:item/rr/ported_nanites_generic",
        "layer1": "kubejs:item/rr/ported_nanites_generic_overlay"
      },
      "color": 16770640
    },
    {
      "id": "kubejs:laser_lens_special",
      "name": "Special Laser Lens",
      "textures": {
        "layer0": "kubejs:item/rr/ported_laser_lens_special"
      }
    },
    {
      "id": "kubejs:relativistic_heat_capacitor",
      "name": "Relativistic Heat Capacitor",
      "textures": {
        "layer0": "kubejs:item/rr/ported_relativistic_heat_capacitor"
      }
    },
    {
      "id": "kubejs:silver_nanites",
      "name": "Silver Nanites",
      "textures": {
        "layer0": "kubejs:item/rr/ported_nanites_generic",
        "layer1": "kubejs:item/rr/ported_nanites_generic_overlay"
      },
      "color": 14474495
    },
    {
      "id": "kubejs:six_phased_copper_nanites",
      "name": "Six-Phased Copper Nanites",
      "textures": {
        "layer0": "kubejs:item/rr/ported_nanites_generic",
        "layer1": "kubejs:item/rr/ported_nanites_generic_overlay"
      },
      "color": 16742420
    },
    {
      "id": "kubejs:superconductor_composite",
      "name": "Superconductor Composite",
      "textures": {
        "layer0": "kubejs:item/rr/ported_superconductor_composite"
      }
    },
    {
      "id": "kubejs:universium_nanites",
      "name": "Universium Nanites",
      "textures": {
        "layer0": "kubejs:item/rr/ported_nanites_universium"
      }
    }
  ];
  StartupEvents.registry('item', function (event) {
    items.forEach(function (item) {
      var builder = event.create(item.id).displayName(item.name).textures(item.textures);
      if (item.color !== undefined) {
        builder.color(function (stack, layer) {
          if (layer === 0) return item.color;
          if (layer === 2 && item.secondary_color !== undefined) return item.secondary_color;
          return -1;
        });
      }
    });
  });
})();
