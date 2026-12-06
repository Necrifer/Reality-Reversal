// Singularities for the Reality Reversal themed metals (added 2026-11-27, see migration/singularity-themed-20261127/).
// The material lists come from the startup scripts, so new entries there are picked up after a restart:
//   global.RR_THEMED_GT_MATERIALS  [name, colour]  GregTech metals from rr_themed_materials.js (GregTech tags c:ingots/<name> itself)
//   global.RR_THEMED_INGOTS        name            kubejs:<name>_ingot items from rr_themed_items.js (tagged c:ingots/<name> here)
// Extended Crafting: one config/extendedcrafting/singularities/<name>.json per material (name, colours,
// inUltimateSingularity: false so the Ultimate Singularity recipe is unchanged). A new metal needs a new file there too.
// Avaritia: kubejs:<name> singularities, named singularity.realityreversal.<name> in kubejs/assets/realityreversal/lang/en_us.json.
// JAOPCA (and so Re:JAOPCA) only reads tags from files at startup, so it can't see these script and GregTech tags.
;(function () {
  var GT = global.RR_THEMED_GT_MATERIALS || []
  var INGOTS = global.RR_THEMED_INGOTS || []
  // Re:JAOPCA already makes these from other mods' ingots of the same name.
  var AVARITIA_SKIP = ['ionite', 'stellar_alloy']

  // [name, overlay, underlay] for the KubeJS ingots: texture colours, or the theme colour while the texture is missing.
  var INGOT_COLOURS = [
    ['aureate', 0xffd86b, 0x8c763a],
    ['beatitude', 0xffd86b, 0x8c763a],
    ['canticle', 0xffd86b, 0x8c763a],
    ['cherubic', 0xffd86b, 0x8c763a],
    ['choir', 0xffd86b, 0x8c763a],
    ['dawnbreak', 0xffd86b, 0x8c763a],
    ['everburning', 0x514442, 0x140f11],
    ['gloria', 0xffd86b, 0x8c763a],
    ['halcyon', 0xffd86b, 0x8c763a],
    ['hosanna', 0xffd86b, 0x8c763a],
    ['martyrs', 0xffd86b, 0x8c763a],
    ['nimbus', 0xffd86b, 0x8c763a],
    ['paradise', 0xffd86b, 0x8c763a],
    ['pilgrims', 0xffd86b, 0x8c763a],
    ['prismatic', 0xe1786a, 0x420c1c],
    ['reliquary', 0xffd86b, 0x8c763a],
    ['sacrament', 0xffd86b, 0x8c763a],
    ['seraphic', 0xfaecbd, 0x9f6e28],
    ['vesper', 0xffd86b, 0x8c763a],
    ['zenith', 0xffd86b, 0x8c763a],
    ['alchemic', 0x8c6bff, 0x4d3a8c],
    ['basilisk', 0x8c6bff, 0x4d3a8c],
    ['dryads', 0x8c6bff, 0x4d3a8c],
    ['feytouched', 0x8c6bff, 0x4d3a8c],
    ['frostbound', 0x6d9ad5, 0x0e363e],
    ['glamoured', 0x8c6bff, 0x4d3a8c],
    ['griffon', 0x8c6bff, 0x4d3a8c],
    ['hexed', 0x8c6bff, 0x4d3a8c],
    ['leywoven', 0x8c6bff, 0x4d3a8c],
    ['mooncalled', 0x8c6bff, 0x4d3a8c],
    ['moonphase', 0x8c6bff, 0x4d3a8c],
    ['oathsworn', 0x8c6bff, 0x4d3a8c],
    ['runebound', 0x8c6bff, 0x4d3a8c],
    ['spellforged', 0x8c6bff, 0x4d3a8c],
    ['stormcalled', 0x8c6bff, 0x4d3a8c],
    ['thaumic', 0x8c6bff, 0x4d3a8c],
    ['witchfire', 0x8c6bff, 0x4d3a8c],
    ['wyrmfire', 0x8c6bff, 0x4d3a8c],
    ['antimatter', 0x35c8f0, 0x1d6e84],
    ['chronal', 0xcdad6e, 0x391308],
    ['cryogenic', 0x35c8f0, 0x1d6e84],
    ['degenerate', 0x35c8f0, 0x1d6e84],
    ['event_horizon', 0x8f6edb, 0x0e1340],
    ['fusion', 0x35c8f0, 0x1d6e84],
    ['graviton', 0x35c8f0, 0x1d6e84],
    ['hardlight', 0x35c8f0, 0x1d6e84],
    ['hyperdense', 0x35c8f0, 0x1d6e84],
    ['ionized', 0x35c8f0, 0x1d6e84],
    ['nanoweave', 0x35c8f0, 0x1d6e84],
    ['neutrino', 0x35c8f0, 0x1d6e84],
    ['photonic', 0x35c8f0, 0x1d6e84],
    ['plasma_forged', 0x35c8f0, 0x1d6e84],
    ['quantum_locked', 0x35c8f0, 0x1d6e84],
    ['superconducting', 0x35c8f0, 0x1d6e84],
    ['tachyon', 0x35c8f0, 0x1d6e84],
    ['warp', 0x35c8f0, 0x1d6e84],
    ['abyssal', 0x5a3a9e, 0x311f56],
    ['dreaming', 0x5a3a9e, 0x311f56],
    ['eldritch', 0x5a3a9e, 0x311f56],
    ['farstar', 0x5a3a9e, 0x311f56],
    ['hollow_star', 0x5a3a9e, 0x311f56],
    ['liminal', 0x5a3a9e, 0x311f56],
    ['nebular', 0x5a3a9e, 0x311f56],
    ['nullspace', 0x5a3a9e, 0x311f56],
    ['oblivion', 0x5a3a9e, 0x311f56],
    ['penumbral', 0x5a3a9e, 0x311f56],
    ['riftborn', 0x5a3a9e, 0x311f56],
    ['starcore', 0x5a3a9e, 0x311f56],
    ['starforged', 0x42539d, 0x090e28],
    ['starless', 0x5a3a9e, 0x311f56],
    ['tidal', 0x5a3a9e, 0x311f56],
    ['umbral', 0x5a3a9e, 0x311f56],
    ['whispering', 0x5a3a9e, 0x311f56],
    ['bleeding', 0x9e2a3a, 0x56171f],
    ['blighted', 0x9e2a3a, 0x56171f],
    ['cinder', 0x9e2a3a, 0x56171f],
    ['cursed', 0x9e2a3a, 0x56171f],
    ['desecrated', 0x9e2a3a, 0x56171f],
    ['festering', 0x9e2a3a, 0x56171f],
    ['flesh_wrought', 0x9c4a4f, 0x2b0719],
    ['hollowed', 0xb8b3a1, 0x342d2a],
    ['ichorous', 0x9e2a3a, 0x56171f],
    ['malignant', 0x9e2a3a, 0x56171f],
    ['necrotic', 0x9e2a3a, 0x56171f],
    ['plagued', 0x9e2a3a, 0x56171f],
    ['profaned', 0x9e2a3a, 0x56171f],
    ['rotting', 0x9e2a3a, 0x56171f],
    ['rusted', 0x9e2a3a, 0x56171f],
    ['venomous', 0x9e2a3a, 0x56171f],
    ['withered', 0x9e2a3a, 0x56171f],
    ['worm_eaten', 0x9e2a3a, 0x56171f],
    ['bitrot', 0xe020e0, 0x7b117b],
    ['cached', 0xe020e0, 0x7b117b],
    ['corrupted', 0xe020e0, 0x7b117b],
    ['deprecated', 0xe020e0, 0x7b117b],
    ['desynced', 0xe020e0, 0x7b117b],
    ['duplicated', 0xe020e0, 0x7b117b],
    ['errant', 0xe020e0, 0x7b117b],
    ['null', 0xe020e0, 0x7b117b],
    ['overflow', 0xe020e0, 0x7b117b],
    ['phantom', 0xe020e0, 0x7b117b],
    ['placeholder', 0xe020e0, 0x7b117b],
    ['recursive', 0xe020e0, 0x7b117b],
    ['rollback', 0xe020e0, 0x7b117b],
    ['segfault', 0xe020e0, 0x7b117b],
    ['undefined', 0xe020e0, 0x7b117b],
    ['unparsed', 0x9ea2ab, 0x2a2e31],
    ['unrendered', 0xe020e0, 0x7b117b]
  ]

  function darker(colour) {
    var r = Math.floor(((colour >> 16) & 255) * 0.55), g = Math.floor(((colour >> 8) & 255) * 0.55), b = Math.floor((colour & 255) * 0.55)
    return (r << 16) | (g << 8) | b
  }

  // [name, overlay, underlay] for every themed material.
  function allMaterials() {
    var colours = {}
    INGOT_COLOURS.forEach(function (c) { colours[c[0]] = c })
    var list = GT.map(function (m) { return [String(m[0]), m[1], darker(m[1])] })
    INGOTS.forEach(function (name) {
      name = String(name)
      list.push(colours[name] || [name, 0xcccccc, 0x707070])
    })
    return list
  }

  ServerEvents.tags('item', function (event) {
    INGOTS.forEach(function (name) { event.add('c:ingots/' + name, 'kubejs:' + name + '_ingot') })
    allMaterials().forEach(function (m) { event.add('c:singularity_materials/' + m[0], '#c:ingots/' + m[0]) })
  })

  ServerEvents.generateData('after_mods', function (event) {
    var count = 0
    allMaterials().forEach(function (m) {
      if (AVARITIA_SKIP.indexOf(m[0]) >= 0) return
      var tag = 'c:singularity_materials/' + m[0]
      event.json('kubejs:singularities/' + m[0] + '.json', {
        name: 'kubejs:' + m[0],
        displayName: 'singularity.realityreversal.' + m[0],
        ingredient: { tag: tag },
        count: 1000000,
        overlayColor: m[1],
        underlayColor: m[2],
        'neoforge:conditions': [{ type: 'neoforge:not', value: { type: 'neoforge:tag_empty', tag: tag } }]
      })
      count++
    })
    console.info('[singularities] ' + count + ' themed Avaritia singularities (' + GT.length + ' GregTech, ' + INGOTS.length + ' KubeJS materials)')
  })
})()
