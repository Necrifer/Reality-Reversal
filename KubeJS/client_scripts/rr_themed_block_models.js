// Gives the Reality Reversal log blocks an end-grain texture on the top and bottom faces.
// KubeJS makes every simple block a cube with one texture on all sides; this replaces that model for the logs
// with the vanilla "column" shape (bark on the sides, <name>_top on the ends). Reload with F3+T after editing.
ClientEvents.generateAssets('last', function (event) {
  var LOGS = ["astral_log", "beatific_log", "bitrot_log", "blighted_log", "desecrated_log", "eldritch_log", "empyreal_log", "errant_log", "fae_log", "fathomless_log", "festering_log", "graviton_log", "hallowed_log", "hollow_log", "hyperlattice_log", "ichorous_log", "leybound_log", "nebular_log", "null_log", "positronic_log", "quantum_log", "runic_log", "sanctified_log", "segfault_log", "seraphic_log", "spellwoven_log", "tachyonic_log", "umbral_log", "undefined_log", "wyrmscale_log"];
  LOGS.forEach(function (id) {
    event.json('kubejs:models/block/' + id + '.json', {
      parent: 'minecraft:block/cube_column',
      textures: { side: 'kubejs:block/rr/' + id, end: 'kubejs:block/rr/' + id + '_top' }
    });
  });
});
