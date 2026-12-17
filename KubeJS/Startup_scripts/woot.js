WootStartupEvents.registerFactoryMob("minecraft:ender_dragon", event => {
  // This sets the tier required for the mob
  event.factoryMobPatcher()
    .tier("tier_5")
    .setImportItems("botania:dragonstone")
    
    .patch();
  // 1.21: setItemDrops takes ItemStacks; build them with Item.of (the 1.20 {item, count} form throws in the Factory Heart tick).
  event.registerDropsModifier(properties => {
    let itemDrops = Array.from(properties.getItemDrops());
    itemDrops.push(Item.of("draconicevolution:dragon_heart", 1));
    itemDrops.push(Item.of("mysticalagradditions:dragon_scale", 1));
    itemDrops.push(Item.of("iceandfire:dragonsteel_ice_ingot", 1));
    itemDrops.push(Item.of("iceandfire:dragonsteel_fire_ingot", 1));
    itemDrops.push(Item.of("iceandfire:dragonsteel_lightning_ingot", 1));
    properties.setItemDrops(itemDrops);
  })
// This modifiers the loot table of the mob
// The example below give stone based on Looting level.
//    let looting = properties.getEnchantmentLevel("looting"); // or minecraft:looting
//    let itemDrops = Array.from(properties.getItemDrops());
//    itemDrops.push(Item.of("minecraft:stone", looting));
//    properties.setItemDrops(itemDrops);
});
WootStartupEvents.registerFactoryMob("draconicevolution:draconic_guardian", event => event.blacklistMob());
WootStartupEvents.registerFactoryMob("theoreticalsciences:black_swan", event => event.blacklistMob());

// Bosses (#c:bosses) need a high factory tier; unregistered mobs default to tier_1 (Copper).
// A Mob Shard is only programmed after the player kills the boss once (config/woot_revived-common.toml numOfKills).
// Woot resolves an unknown id to minecraft:pig, so each id is checked against the registry before patching.
// Mods that aren't installed are skipped. The Ender Dragon is configured above.
// See migration/boss-immunity-spawns-20261208/NOTES.md.
(function () {
  var BuiltInRegistries = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries');
  var ResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation');

  // Prefix 'ns:' expands a list of paths in one namespace.
  function ids(ns, paths) { return paths.map(function (p) { return ns + ':' + p; }); }

  // Netherite: endgame bosses.
  var NETHERITE = [].concat(
    ['minecraft:wither', 'theoreticalsciences:alpha_omega', 'extrabotany:void_herrscher'],
    ids('avaritia_expand', ['extreme_wither', 'blaze_vindicator']),
    ids('trnightmare', ['sentient_boss_agera', 'sentient_boss_ancient_daemon', 'sentient_boss_arios',
      'sentient_boss_blanc', 'sentient_boss_bleu', 'sentient_boss_frey', 'sentient_boss_gii_crimson',
      'sentient_boss_glenda', 'sentient_boss_jaune', 'sentient_boss_kokuyou', 'sentient_boss_lucius',
      'sentient_boss_mariabell_rosso', 'sentient_boss_masayuuki', 'sentient_boss_michael_manas',
      'sentient_boss_milim_wrath', 'sentient_boss_noir', 'sentient_boss_primordial_daemon', 'sentient_boss_raymond',
      'sentient_boss_rimuru_demon_lord', 'sentient_boss_veldanava', 'sentient_boss_veldora',
      'sentient_boss_veldora_against', 'sentient_boss_velgrynd', 'sentient_boss_velzard', 'sentient_boss_vert',
      'sentient_boss_violet', 'sentient_boss_yuuki_desire', 'dragon_clone_veldora', 'dragon_clone_velgrynd',
      'dragon_clone_velzard']),
    ids('tensuramoreskills', ['avalon_novari', 'feldway', 'feldway_awakened', 'michael_manas', 'beretta'])
  );

  // Diamond: every other boss.
  var DIAMOND = [].concat(
    ['botania:doppleganger', 'undergarden:forgotten_guardian', 'ars_nouveau:wilden_boss', 'spectrum:monstrosity',
     'dog:devourer_head', 'nuclearcraft:feral_ghoul_boss', 'gaiadimension:malachite_guard', 'iceandfire:dread_queen',
     'mecrh:ender_chicken', 'nightmareutils:shinro_nakuba_maximum', 'mysticism:memoires', 'aquamirae:captain_cornelia'],
    ids('extrabotany', ['gaia_legacy', 'gaia_3rd', 'ego']),
    ids('cataclysm', ['ignis', 'netherite_monstrosity', 'ender_guardian', 'the_harbinger', 'the_leviathan',
      'ancient_remnant', 'maledictus', 'scylla']),
    ids('aether', ['slider', 'valkyrie_queen', 'sun_spirit']),
    ids('ascension', ['halo_vessel', 'blood_elemental']),
    ids('irons_spellbooks', ['dead_king', 'fire_boss']),
    ids('divinerpg', ['ancient_entity', 'the_watcher', 'king_of_scorchers', 'kitra', 'ayeraco', 'dramix', 'parasecta',
      'sunstorm', 'termasect', 'eternal_archer', 'experienced_cori', 'vamacheron', 'karot', 'twilight_demon', 'densos',
      'reyvor', 'soul_fiend', 'hive_queen', 'karos', 'lady_luna', 'quadro', 'raglok', 'wreck']),
    ids('twilightforest', ['naga', 'lich', 'minoshroom', 'hydra', 'knight_phantom', 'ur_ghast', 'alpha_yeti',
      'snow_queen']),
    ids('tensura', ['akash', 'charybdis', 'elemental_colossus', 'ifrit', 'orc_lord', 'orc_disaster', 'sylphide',
      'undine', 'war_gnome', 'gazel_dwargo', 'hinata_sakaguchi', 'supermassive_slime']),
    ids('voidscape', ['null_servant', 'corrupted_pawn']),
    ids('astral_dimension', ['anomal', 'jailor', 'tower_of_malice', 'void_giant', 'void_titan', 'void_visage']),
    ids('thaumaturge', ['eldritch_hierophant', 'eldritch_warden', 'taintacle_giant']),
    ids('fdbosses', ['chesed', 'malkuth', 'geburah']),
    ids('dateaslime', ['kurumi', 'mukuro', 'origami']),
    ids('trnightmare', ['chaos_dragon', 'dragon_lord', 'void_serpent', 'true_void_serpent', 'cath_palug', 'derieri',
      'drole', 'fraudrin', 'galand', 'grayroad', 'hendrickson', 'zeldris', 'gloxinia', 'monspeet', 'drago_warden',
      'lich_of_gehenna', 'baruja', 'gorehorn', 'ashmane', 'vesperine', 'morvaine', 'kaedric', 'pyrrhaxis', 'kythrax',
      'greater_light_spirit', 'greater_dark_spirit', 'hell_moth_empress', 'grandmaw', 'garrow', 'nameless_duke',
      'cinder_ferryman', 'sporeking_mycelor', 'magma_abbot', 'ignatia', 'chorus_gardener', 'vault_lock', 'vault_key',
      'astrolabe_engine', 'unmade_king'])
  );

  // Boss phases or placeholders with nothing to farm.
  var BLACKLIST = ['twilightforest:plateau_boss', 'tensuramoreskills:avalon_novari_transition',
    'tensuramoreskills:feldway_awakening'];

  function exists(id) {
    return BuiltInRegistries.ENTITY_TYPE.containsKey(ResourceLocation.parse(id));
  }
  function register(id, apply) {
    if (!Platform.isLoaded(id.split(':')[0])) return;
    WootStartupEvents.registerFactoryMob(id, function (event) {
      if (!exists(id)) { console.warn('[RR Woot] Unknown boss id ' + id + ', not registered'); return; }
      apply(event);
    });
  }

  NETHERITE.forEach(function (id) { register(id, function (e) { e.factoryMobPatcher().tier('tier_5').patch(); }); });
  DIAMOND.forEach(function (id) { register(id, function (e) { e.factoryMobPatcher().tier('tier_4').patch(); }); });
  BLACKLIST.forEach(function (id) { register(id, function (e) { e.blacklistMob(); }); });
})();
