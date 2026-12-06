// Soul of the Sciences line (startup_scripts/sciences_curios): Extended Crafting table recipes.
// Theoretical Sciences ingredients are the ones the Divinity Seeker fusion recipes used; its own materials are
// swapped for Extended Crafting ones (Echo Essence -> crystaltine, Abyssal Essence -> elite components,
// Void Essence / Remembrance Shard / Unmaking Energy -> The Ultimate ingots).
ServerEvents.recipes(function (event) {
  var TS = 'theoreticalsciences:'
  function table(id, tier, pattern, key) {
    var k = {}
    Object.keys(key).forEach(function (c) { k[c] = {item: key[c]} })
    event.custom({type: 'extendedcrafting:shaped_table', tier: tier, pattern: pattern, key: k,
      result: {id: 'kubejs:' + id, count: 1}}).id('kubejs:sciences_curios/' + id)
  }

  // Vestiges, Advanced table (5x5): the suit, two of its materials.
  // [vestige, suit item prefix, material 1, material 2]
  var VESTIGES = [
    ['pressure_vestige', 'pressure_suit', 'ceramic_armour_plate', 'lithospheric_plate_fragment'],
    ['heated_pressure_vestige', 'heated_pressure_suit', 'alumina_ceramic_plate', 'firewall_shard'],
    ['refractory_vestige', 'refractory_suit', 'neutronium_plate', 'hawking_absorber_plate'],
    ['whipple_vestige', 'whipple_shield', 'casimir_plate', 'deep_sky_plate'],
    ['spacefarer_vestige', 'spacefarer_suit', 'kerr_metric_shard', 'de_sitter_horizon_shard'],
    ['frontier_vestige', 'frontier_suit', 'lead_shielding_plate', 'arrow_of_time_shard']
  ]
  VESTIGES.forEach(function (v) {
    table(v[0], 2, [
      'E H E',
      '  X  ',
      'C K L',
      '  Y  ',
      'E B E'
    ], {
      H: TS + v[1] + '_helmet', C: TS + v[1] + '_chestplate', L: TS + v[1] + '_leggings', B: TS + v[1] + '_boots',
      X: TS + v[2], Y: TS + v[3],
      E: 'extendedcrafting:crystaltine_ingot', K: 'extendedcrafting:advanced_catalyst'
    })
  })

  // Forces of Matter and of the Cosmos, Elite table (7x7): three Vestiges, two of a material.
  var FORCE_PATTERN = [
    'G  A  G',
    '       ',
    '   M   ',
    'B  K  C',
    '   M   ',
    '       ',
    'G     G'
  ]
  // Every Force: four elite components in the corners, an elite catalyst in the centre.
  function withForceKey(key) {
    key.G = 'extendedcrafting:elite_component'
    key.K = 'extendedcrafting:elite_catalyst'
    return key
  }
  table('force_of_matter', 3, FORCE_PATTERN, withForceKey({
    A: 'kubejs:pressure_vestige', B: 'kubejs:heated_pressure_vestige', C: 'kubejs:refractory_vestige',
    M: TS + 'degenerate_matter_chunk'
  }))
  table('force_of_the_cosmos', 3, FORCE_PATTERN, withForceKey({
    A: 'kubejs:whipple_vestige', B: 'kubejs:spacefarer_vestige', C: 'kubejs:frontier_vestige',
    M: TS + 'horizon_shard'
  }))

  // Force of the Abstract, Elite table: six crystals of mathematics and biology.
  table('force_of_the_abstract', 3, [
    'G  A  G',
    '       ',
    ' B   C ',
    '   K   ',
    ' D   E ',
    '       ',
    'G  F  G'
  ], withForceKey({
    A: TS + 'axiom_of_choice', B: TS + 'aleph_null_shard', C: TS + 'omnicellular_genome',
    D: TS + 'euler_crystal', E: TS + 'folded_protein_crystal', F: TS + 'continuum_shard'
  }))

  // Soul of the Sciences, Ultimate table (9x9): the three Forces.
  table('soul_of_the_sciences', 4, [
    'U   M   U',
    '         ',
    '         ',
    '    T    ',
    'C   K   A',
    '    Q    ',
    '         ',
    '         ',
    'U       U'
  ], {
    M: 'kubejs:force_of_matter', C: 'kubejs:force_of_the_cosmos', A: 'kubejs:force_of_the_abstract',
    T: TS + 'transcendence_crystal', Q: TS + 'confluent_essence',
    U: 'extendedcrafting:the_ultimate_ingot', K: 'extendedcrafting:ultimate_catalyst'
  })
})
