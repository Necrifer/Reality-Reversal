// Native GT materials ported from GT Nexus (gtna) for 1.21.1. Pruned 2026-12-12 to the animated ones;
// see migration/gtna-cleanup-20261212/.
// Names/colors/icons and form selection only; no source recipes or physical properties.
// Registered by the installed KubeJS/GT event route in 00_rr_native_materials.js.
(function () {
  var materials = [
    {
      "source_id": "gtna:space_time",
      "id": "gtceu:space_time",
      "name": "Space Time",
      "base_form": "ingot",
      "color": 16777215,
      "icon_set": "spacetime",
      "flags": [
        "GENERATE_BOLT_SCREW",
        "GENERATE_ROD",
        "DISABLE_MATERIAL_RECIPES"
      ],
      "prefix_names": [
        "dust",
        "ingot",
        "nugget",
        "rod",
        "screw"
      ],
      "forms": [
        "dust",
        "ingot",
        "nugget",
        "rod",
        "screw"
      ],
      "required_forms": [
        "rod",
        "screw"
      ],
      "native_pipe_defaults": false,
      "native_wire_defaults": false
    },
    {
      "source_id": "gtna:hypogen",
      "id": "gtceu:hypogen",
      "name": "Hypogen",
      "base_form": "ingot",
      "color": 16777215,
      "icon_set": "hypogen",
      "flags": [
        "GENERATE_BOLT_SCREW",
        "GENERATE_FINE_WIRE",
        "GENERATE_PLATE",
        "DISABLE_MATERIAL_RECIPES"
      ],
      "prefix_names": [
        "dust",
        "ingot",
        "nugget",
        "plate",
        "screw",
        "fineWire"
      ],
      "forms": [
        "dust",
        "ingot",
        "nugget",
        "plate",
        "screw",
        "wireFine"
      ],
      "required_forms": [
        "plate",
        "screw",
        "wireFine"
      ],
      "native_pipe_defaults": false,
      "native_wire_defaults": false
    },
    {
      "source_id": "gtna:chronomatic_glass",
      "id": "gtceu:chronomatic_glass",
      "name": "Chronomatic Glass",
      "base_form": "ingot",
      "color": 16777215,
      "icon_set": "chromatic_glass",
      "flags": [
        "GENERATE_DENSE",
        "GENERATE_PLATE",
        "DISABLE_MATERIAL_RECIPES"
      ],
      "prefix_names": [
        "dust",
        "ingot",
        "nugget",
        "plate",
        "densePlate"
      ],
      "forms": [
        "dust",
        "ingot",
        "nugget",
        "plate",
        "plateDense"
      ],
      "required_forms": [
        "plate",
        "plateDense"
      ],
      "native_pipe_defaults": false,
      "native_wire_defaults": false
    }
  ];
  var customIcons = [
    {
      "name": "chromatic_glass",
      "native_parent": "SHINY"
    },
    {
      "name": "hypogen",
      "native_parent": "SHINY"
    },
    {
      "name": "spacetime",
      "native_parent": "SHINY"
    }
  ];
  var baseFormAdditions = [
  {
    "id": "gtceu:beryllium",
    "forms": [
      "frameGt",
      "rod"
    ],
    "flags": [
      "GENERATE_FRAME",
      "GENERATE_ROD"
    ]
  },
  {
    "id": "gtceu:trinium",
    "forms": [
      "frameGt"
    ],
    "flags": [
      "GENERATE_FRAME"
    ]
  },
  {
    "id": "gtceu:naquadria",
    "forms": [
      "frameGt"
    ],
    "flags": [
      "GENERATE_FRAME"
    ]
  },
  {
    "id": "gtceu:naquadah",
    "forms": [
      "frameGt"
    ],
    "flags": [
      "GENERATE_FRAME"
    ]
  }
];
  global.gregMaterials.onRegistry(function (createMaterial) {
    var TagPrefix = Java.loadClass('com.gregtechceu.gtceu.api.tag.TagPrefix');
    var GTRegistries = Java.loadClass('com.gregtechceu.gtceu.api.registry.GTRegistries');
    var GTMaterials = Java.loadClass('com.gregtechceu.gtceu.data.material.GTMaterials');
    var MaterialFlags = Java.loadClass('com.gregtechceu.gtceu.api.material.material.info.MaterialFlags');
    var MaterialIconSet = Java.loadClass('com.gregtechceu.gtceu.api.material.material.info.MaterialIconSet');
    var PropertyKey = Java.loadClass('com.gregtechceu.gtceu.api.material.material.properties.PropertyKey');
    var ResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation');
    var icons = {};
    customIcons.forEach(function (icon) {
      icons[icon.name] = MaterialIconSet.getByName(icon.name) || new MaterialIconSet(icon.name, MaterialIconSet[icon.native_parent]);
    });
    baseFormAdditions.forEach(function (change) {
      var material = GTRegistries.MATERIALS.get(ResourceLocation.parse(change.id));
      material.addFlags(change.flags.map(function (name) { return MaterialFlags[name]; }));
    });
    materials.forEach(function (material) {
      var builder = createMaterial(material.id);
      builder[material.base_form]();
      builder.color(material.color).iconSet(icons[material.icon_set] || MaterialIconSet[material.icon_set]);
      if (material.secondary_color !== undefined) builder.secondaryColor(material.secondary_color);
      builder.flags(material.flags.map(function (name) { return MaterialFlags[name]; }));
      var ignored = [];
      GTRegistries.TAG_PREFIXES.forEach(function (prefix) {
        if (material.prefix_names.indexOf(String(prefix.name)) === -1) ignored.push(prefix);
      });
      builder.ignoredTagPrefixes(ignored);
      // Native GT requires ratings to generate its pipe/wire block types. Existing
      // Copper/Steel defaults supply them; no GTNA source ratings are copied.
      if (material.native_wire_defaults) {
        var wire = GTMaterials.Copper.getProperty(PropertyKey.WIRE);
        builder.cableProperties(wire.getVoltage(), wire.getAmperage(), wire.getLossPerBlock(), wire.isSuperconductor(), wire.getSuperconductorCriticalTemperature());
      }
      if (material.native_pipe_defaults) {
        var pipe = GTMaterials.Steel.getProperty(PropertyKey.FLUID_PIPE);
        builder.fluidPipeProperties(pipe.getMaxFluidTemperature(), pipe.getThroughput(), pipe.isGasProof(), pipe.isAcidProof(), pipe.isCryoProof(), pipe.isPlasmaProof());
      }
    });
  });
})();
