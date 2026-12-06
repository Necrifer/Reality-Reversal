// priority: 90
// Seeker accessories: every item (156), mirrored from Divinity Seeker registry/ModItems.java and
// accessory/lands/LandVestiges.java. Registered through global.RRSeeker.item (_engine.js); names from seeker_text.js.
// Effect ids are the AccessoryEffects names in lower case. What they do: effects_sciences.js, effects_world.js
// (coded), effects_bosses.js (placeholders). Theoretical Sciences is in the pack, so the Soul of the One carries the
// Soul of the Sciences. Full game restart required after edits.
(function () {
  var S = global.RRSeeker, NAMES = global.RRSeekerText.names;

  // joined(a, b): a, then every effect of b not already in it (ModItems.joined)
  function joined(a, b) {
    var all = a.slice();
    b.forEach(function (e) { if (all.indexOf(e) < 0) all.push(e); });
    return all;
  }
  function def(id, name, rarity, effects, extra) {
    var d = { name: NAMES[id] || name, rarity: rarity, effects: effects };
    if (extra) Object.keys(extra).forEach(function (k) { d[k] = extra[k]; });
    return S.item(id, d);
  }
  // ModItems.vestige(name, effect): uncommon, one effect
  function vestige(id, name, effect) { return def(id, name, 'uncommon', [effect]); }

  // ---- Relics (one per boss) ---------------------------------------------------------------
  [
    ['wardens_oath', "Warden's Oath", 'rare', 'wardens_oath'],
    ['bearers_shell', "Bearer's Shell", 'rare', 'bearers_shell'],
    ['keepers_lamp', "Keeper's Lamp", 'rare', 'keepers_lamp'],
    ['last_verse', 'Last Verse', 'rare', 'last_verse'],
    ['molten_heart', 'Molten Heart', 'rare', 'molten_heart'],
    ['gravemothers_embrace', "Gravemother's Embrace", 'rare', 'gravemothers_embrace'],
    ['lancers_pennon', "Lancer's Pennon", 'rare', 'unfinished_charge'],
    ['stopped_hand', 'Stopped Hand', 'rare', 'keepers_minute'],
    ['huntsmans_star', "Huntsman's Star", 'epic', 'starshot'],
    ['wyrms_coil', "Wyrm's Coil", 'epic', 'coiled'],
    ['arbiters_scale', "Arbiter's Scale", 'epic', 'balance'],
    ['listeners_ear', "Listener's Ear", 'epic', 'heard'],
    ['heralds_hunger', "Herald's Hunger", 'epic', 'hunger'],
    ['the_first_prayer', 'The First Prayer', 'epic', 'reversal']
  ].forEach(function (r) { def(r[0], r[1], r[2], [r[3]]); });

  // ---- the Acts' Vestiges and their Forces (Force = the three Vestiges' effects, epic) -----
  // [force id, force name, [[vestige id, vestige name, effect, rarity?], ...]]
  [
    ['force_of_ruin', 'Force of Ruin', [
      ['forsaken_iron_vestige', 'Forsaken Iron Vestige', 'hollow_resolve'],
      ['gravebloom_vestige', 'Gravebloom Vestige', 'gravebloom_harvest'],
      ['rootbound_vestige', 'Rootbound Vestige', 'rootbound_stance']]],
    ['force_of_ash', 'Force of Ash', [
      ['cinderglass_vestige', 'Cinderglass Vestige', 'shatterguard'],
      ['ashwalker_vestige', 'Ashwalker Vestige', 'ashwalkers_tread'],
      ['pyresong_vestige', 'Pyresong Vestige', 'refrain']]],
    ['force_of_tides', 'Force of Tides', [
      ['tidesilver_vestige', 'Tidesilver Vestige', 'tidecall'],
      ['eelskin_vestige', 'Eelskin Vestige', 'slipskin'],
      ['lightkeeper_vestige', 'Lightkeeper Vestige', 'guiding_light']]],
    ['force_of_hours', 'Force of Hours', [
      ['rimesteel_vestige', 'Rimesteel Vestige', 'rimeguard'],
      ['shardmail_vestige', 'Shardmail Vestige', 'splinter'],
      ['hourbound_vestige', 'Hourbound Vestige', 'unhurried']]],
    ['force_of_wishes', 'Force of Wishes', [
      ['vowsilver_vestige', 'Vowsilver Vestige', 'vowkeeper'],
      ['motewoven_vestige', 'Motewoven Vestige', 'starstep'],
      ['answered_vestige', 'Answered Vestige', 'grounded']]],
    ['force_of_the_void', 'Force of the Void', [
      ['nullsteel_vestige', 'Nullsteel Vestige', 'nullward'],
      ['unwritten_vestige', 'Unwritten Vestige', 'unwritten'],
      ['herald_vestige', 'Herald Vestige', 'devouring', 'epic']]]
  ].forEach(function (f) {
    f[2].forEach(function (v) { def(v[0], v[1], v[3] || 'uncommon', [v[2]]); });
    def(f[0], f[1], 'epic', f[2].map(function (v) { return v[2]; }));
  });
  def('arbiter_vestige', 'Arbiter Vestige', 'epic', ['unweighed']);

  // ---- the world Vestiges (LandVestiges.ALL, in order): item <type>_vestige, effect land_<type> ----
  var LAND = [
    ['oak', 'timberlands', 'Oak'], ['spruce', 'timberlands', 'Spruce'], ['birch', 'timberlands', 'Birch'],
    ['jungle', 'timberlands', 'Jungle'], ['acacia', 'timberlands', 'Acacia'], ['dark_oak', 'timberlands', 'Dark Oak'],
    ['mangrove', 'timberlands', 'Mangrove'], ['cherry', 'timberlands', 'Cherry'], ['bamboo', 'timberlands', 'Bamboo'],
    ['crimson', 'timberlands', 'Crimson'], ['warped', 'timberlands', 'Warped'],
    ['stone', 'stone', 'Stone'], ['granite', 'stone', 'Granite'], ['diorite', 'stone', 'Diorite'],
    ['andesite', 'stone', 'Andesite'], ['deepslate', 'stone', 'Deepslate'], ['tuff', 'stone', 'Tuff'],
    ['calcite', 'stone', 'Calcite'], ['dripstone', 'stone', 'Dripstone'], ['sandstone', 'stone', 'Sandstone'],
    ['red_sandstone', 'stone', 'Red Sandstone'], ['mud', 'stone', 'Mud'], ['obsidian', 'stone', 'Obsidian'],
    ['lush_caves', 'stone', 'Lush Caves'], ['deep_dark', 'stone', 'Deep Dark'],
    ['snow', 'frost', 'Snow'], ['ice', 'frost', 'Ice'], ['packed_ice', 'frost', 'Packed Ice'],
    ['blue_ice', 'frost', 'Blue Ice'], ['powder_snow', 'frost', 'Powder Snow'], ['snowy_plains', 'frost', 'Snowy Plains'],
    ['peaks', 'frost', 'Peaks'],
    ['prismarine', 'seas', 'Prismarine'], ['ocean', 'seas', 'Ocean'], ['warm_ocean', 'seas', 'Warm Ocean'],
    ['shore', 'seas', 'Shore'],
    ['coal', 'depths', 'Coal'], ['copper', 'depths', 'Copper'], ['redstone', 'depths', 'Redstone'],
    ['lapis', 'depths', 'Lapis'], ['emerald', 'depths', 'Emerald'], ['amethyst', 'depths', 'Amethyst'],
    ['plains', 'wilds', 'Plains'], ['forest', 'wilds', 'Forest'], ['dark_forest', 'wilds', 'Dark Forest'],
    ['taiga', 'wilds', 'Taiga'], ['savanna', 'wilds', 'Savanna'], ['jungle_canopy', 'wilds', 'Jungle Canopy'],
    ['swamp', 'wilds', 'Swamp'], ['mushroom_fields', 'wilds', 'Mushroom Fields'], ['desert', 'wilds', 'Desert'],
    ['badlands', 'wilds', 'Badlands'],
    ['netherrack', 'nether', 'Netherrack'], ['blackstone', 'nether', 'Blackstone'], ['basalt', 'nether', 'Basalt'],
    ['quartz', 'nether', 'Quartz'], ['nether_wastes', 'nether', 'Nether Wastes'],
    ['soul_sand_valley', 'nether', 'Soul Sand Valley'],
    ['end_stone', 'end', 'End Stone'], ['purpur', 'end', 'Purpur'], ['end_highlands', 'end', 'End Highlands']
  ];
  LAND.forEach(function (l) { vestige(l[0] + '_vestige', l[2] + ' Vestige', 'land_' + l[0]); });
  function landEffects(group) {
    return LAND.filter(function (l) { return l[1] === group; }).map(function (l) { return 'land_' + l[0]; });
  }
  function landItems(group) {
    return LAND.filter(function (l) { return l[1] === group; }).map(function (l) { return l[0] + '_vestige'; });
  }
  var ALL_LAND = LAND.map(function (l) { return 'land_' + l[0]; });

  // ---- the vanilla Forces (ModItems.landForce): old Vestiges' effects + the group's world Vestiges, own 0 ----
  // [force id, name, group, [[vestige id, name, effect, inForce], ...]]  inForce false: the Vestige is not part of it
  var HORIZON_FORCES = [
    ['force_of_the_depths', 'Force of the Depths', 'depths', [
      ['iron_vestige', 'Iron Vestige', 'iron_bulwark'], ['gold_vestige', 'Gold Vestige', 'golden_fortune'],
      ['diamond_vestige', 'Diamond Vestige', 'diamond_edge'], ['netherite_vestige', 'Netherite Vestige', 'netherite_core']]],
    ['force_of_the_wilds', 'Force of the Wilds', 'wilds', [
      ['leather_vestige', 'Leather Vestige', 'wanderers_stride'], ['chainmail_vestige', 'Chainmail Vestige', 'linked_guard'],
      ['turtle_vestige', 'Turtle Vestige', 'shells_patience', false], ['wood_vestige', 'Wood Vestige', 'heartwood_vigour']]],
    ['force_of_the_nether', 'Force of the Nether', 'nether', [
      ['blaze_vestige', 'Blaze Vestige', 'cinder_aura'], ['wither_vestige', 'Wither Vestige', 'decays_touch'],
      ['piglin_vestige', 'Piglin Vestige', 'barterers_greed'], ['ghast_vestige', 'Ghast Vestige', 'tearful_ward']]],
    ['force_of_the_end', 'Force of the End', 'end', [
      ['ender_vestige', 'Ender Vestige', 'blink_reflex'], ['shulker_vestige', 'Shulker Vestige', 'shell_guard'],
      ['dragon_vestige', 'Dragon Vestige', 'dragons_might'], ['elytra_vestige', 'Elytra Vestige', 'featherfall']]],
    ['force_of_the_timberlands', 'Force of the Timberlands', 'timberlands', []],
    ['force_of_stone', 'Force of Stone', 'stone', []],
    ['force_of_frost', 'Force of Frost', 'frost', []],
    // the Turtle Vestige moved here from the Wilds (lesson 53)
    ['force_of_the_seas', 'Force of the Seas', 'seas', [['turtle_vestige', null, 'shells_patience', true, true]]]
  ];
  HORIZON_FORCES.forEach(function (f) {
    var old = f[3].filter(function (v) { return v[3] !== false; });
    f[3].forEach(function (v) { if (!v[4]) vestige(v[0], v[1], v[2]); });   // v[4]: registered with another Force
    def(f[0], f[1], 'epic', joined(old.map(function (v) { return v[2]; }), landEffects(f[2])), {
      own: 0, carries: old.map(function (v) { return v[0]; }).concat(landItems(f[2]))
    });
  });

  // ---- the Souls' effect lists (ModItems WORLDS_EFFECTS etc.) -------------------------------
  var WORLDS = ['worlds_ward',
    'hollow_resolve', 'gravebloom_harvest', 'rootbound_stance',
    'shatterguard', 'ashwalkers_tread', 'refrain',
    'tidecall', 'slipskin', 'guiding_light',
    'rimeguard', 'splinter', 'unhurried',
    'vowkeeper', 'starstep', 'grounded', 'unweighed',
    'nullward', 'unwritten', 'devouring'];
  var HORIZONS = joined(['horizons_stride',
    'iron_bulwark', 'golden_fortune', 'diamond_edge', 'netherite_core',
    'wanderers_stride', 'linked_guard', 'shells_patience', 'heartwood_vigour',
    'cinder_aura', 'decays_touch', 'barterers_greed', 'tearful_ward',
    'blink_reflex', 'shell_guard', 'dragons_might', 'featherfall'], ALL_LAND);
  var CONQUEST = ['conqueror',
    'wardens_oath', 'gravemothers_embrace', 'molten_heart',
    'last_verse', 'bearers_shell', 'keepers_lamp',
    'unfinished_charge', 'keepers_minute', 'starshot',
    'heard', 'coiled', 'balance', 'hunger'];
  var EDGE = ['bladesworn', 'edge_essence'];
  var DRAW = ['farsight', 'draw_essence'];
  var WORD = ['invoker', 'word_essence'];
  var SEEKER = ['seekers_edge', 'edge_essence', 'bladesworn', 'draw_essence', 'farsight', 'word_essence', 'invoker'];
  var BULWARK = ['bulwark', 'hearthward'];
  var WAYFARER = ['wayfarer', 'wayfarers_step'];
  var SKYBOUND = ['skybound', 'tidewing'];
  var DELVER = ['delver', 'delvers_lamp'];
  var PILGRIM = ['pilgrim', 'bulwark', 'hearthward', 'wayfarer', 'wayfarers_step', 'skybound', 'tidewing', 'delver', 'delvers_lamp'];
  var MATTER = ['conservation', 'pressure_seal', 'heat_seal', 'refractory'];
  var COSMOS = ['orbit', 'whipple', 'spacefarer', 'frontier'];
  var SCIENCES = joined(['scientia', 'abstract_ward'], joined(MATTER, COSMOS));
  var ALL_WORLDS = joined(WORLDS, HORIZONS);
  var ONE = ['one', 'reversal'];
  [ALL_WORLDS, CONQUEST, PILGRIM, SEEKER, SCIENCES].forEach(function (part) { ONE = joined(ONE, part); });

  var SOUL = { fireResistant: true };
  function soul(id, name, effects, own, carries, rarity) {
    return def(id, name, rarity || 'epic', effects, { fireResistant: true, own: own, carries: carries });
  }

  // ---- Crests and the top Souls --------------------------------------------------------------
  def('crest_of_the_fallen', 'Crest of the Fallen', 'epic',
    ['wardens_oath', 'gravemothers_embrace', 'molten_heart', 'last_verse', 'bearers_shell', 'keepers_lamp'], SOUL);
  def('crest_of_the_answered', 'Crest of the Answered', 'epic',
    ['unfinished_charge', 'keepers_minute', 'starshot', 'heard', 'coiled', 'balance', 'hunger'], SOUL);
  soul('soul_of_the_worlds', 'Soul of the Worlds', ALL_WORLDS, 1, ['soul_of_horizons', 'force_of_ruin', 'force_of_ash',
    'force_of_tides', 'force_of_hours', 'force_of_wishes', 'force_of_the_void', 'arbiter_vestige']);
  soul('soul_of_horizons', 'Soul of Horizons', HORIZONS, 1, ['force_of_the_depths', 'force_of_the_wilds',
    'force_of_the_nether', 'force_of_the_end', 'force_of_the_timberlands', 'force_of_stone', 'force_of_frost', 'force_of_the_seas']);
  soul('soul_of_conquest', 'Soul of Conquest', CONQUEST, 1, ['crest_of_the_fallen', 'crest_of_the_answered']);

  // ---- the class line: Essences -> class Souls -> Soul of the Seeker -------------------------
  def('essence_of_the_edge', 'Essence of the Edge', 'rare', ['edge_essence']);
  def('essence_of_the_draw', 'Essence of the Draw', 'rare', ['draw_essence']);
  def('essence_of_the_word', 'Essence of the Word', 'rare', ['word_essence']);
  soul('soul_of_the_bladesworn', 'Soul of the Bladesworn', EDGE, 1, ['essence_of_the_edge']);
  soul('soul_of_the_farsight', 'Soul of the Farsight', DRAW, 1, ['essence_of_the_draw']);
  soul('soul_of_the_invoker', 'Soul of the Invoker', WORD, 1, ['essence_of_the_word']);

  // ---- the Pilgrim's line: charms -> sub-Souls -> Soul of the Pilgrim ------------------------
  def('hearthward_aegis', 'Hearthward Aegis', 'rare', ['hearthward']);
  def('wayfarers_anklet', "Wayfarer's Anklet", 'rare', ['wayfarers_step']);
  def('tidewing_mantle', 'Tidewing Mantle', 'rare', ['tidewing']);
  def('delvers_lantern', "Delver's Lantern", 'rare', ['delvers_lamp']);
  soul('soul_of_the_bulwark', 'Soul of the Bulwark', BULWARK, 1, ['hearthward_aegis']);
  soul('soul_of_the_wayfarer', 'Soul of the Wayfarer', WAYFARER, 1, ['wayfarers_anklet']);
  soul('soul_of_the_skybound', 'Soul of the Skybound', SKYBOUND, 1, ['tidewing_mantle']);
  soul('soul_of_the_delver', 'Soul of the Delver', DELVER, 1, ['delvers_lantern']);
  soul('soul_of_the_pilgrim', 'Soul of the Pilgrim', PILGRIM, 1,
    ['soul_of_the_bulwark', 'soul_of_the_wayfarer', 'soul_of_the_skybound', 'soul_of_the_delver']);

  // ---- the Sciences line (Theoretical Sciences suits) ----------------------------------------
  [
    ['pressure_vestige', 'Pressure Vestige', 'pressure_seal'],
    ['heated_pressure_vestige', 'Heated Pressure Vestige', 'heat_seal'],
    ['refractory_vestige', 'Refractory Vestige', 'refractory'],
    ['whipple_vestige', 'Whipple Vestige', 'whipple'],
    ['spacefarer_vestige', 'Spacefarer Vestige', 'spacefarer'],
    ['frontier_vestige', 'Frontier Vestige', 'frontier']
  ].forEach(function (v) { vestige(v[0], v[1], v[2]); });
  def('force_of_matter', 'Force of Matter', 'rare', MATTER,
    { own: 1, carries: ['pressure_vestige', 'heated_pressure_vestige', 'refractory_vestige'] });
  def('force_of_the_cosmos', 'Force of the Cosmos', 'rare', COSMOS,
    { own: 1, carries: ['whipple_vestige', 'spacefarer_vestige', 'frontier_vestige'] });
  def('force_of_the_abstract', 'Force of the Abstract', 'rare', ['abstract_ward']);
  soul('soul_of_the_sciences', 'Soul of the Sciences', SCIENCES, 1,
    ['force_of_matter', 'force_of_the_cosmos', 'force_of_the_abstract']);

  soul('soul_of_the_seeker', 'Soul of the Seeker', SEEKER, 1,
    ['soul_of_the_bladesworn', 'soul_of_the_farsight', 'soul_of_the_invoker']);
  soul('soul_of_the_one', 'Soul of The One', ONE, 2, ['soul_of_the_worlds', 'soul_of_conquest', 'soul_of_the_pilgrim',
    'soul_of_the_seeker', 'soul_of_the_sciences', 'the_first_prayer']);

  StartupEvents.registry('item', function (event) {
    S.order.forEach(function (id) {
      var def = S.items[id];
      var b = event.create(id).displayName(def.name).maxStackSize(1).rarity(def.rarity).tag('curios:seeker_accessory');
      if (def.fireResistant) b.fireResistant();
    });
  });
})();
