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
    ids('avaritia_expand', ['extreme_wither', 'blaze_vindicator'])
  );

  // Diamond: every other boss.
  var DIAMOND = [].concat(
    ['botania:doppleganger', 'undergarden:forgotten_guardian', 'ars_nouveau:wilden_boss', 'spectrum:monstrosity',
     'dog:devourer_head', 'nuclearcraft:feral_ghoul_boss', 'gaiadimension:malachite_guard', 'iceandfire:dread_queen',
     'mecrh:ender_chicken', 'aquamirae:captain_cornelia'],
    ids('extrabotany', ['gaia_legacy', 'gaia_3rd', 'ego']),
    ids('cataclysm', ['ignis', 'netherite_monstrosity', 'ender_guardian', 'the_harbinger', 'the_leviathan',
      'ancient_remnant', 'maledictus', 'scylla']),
    ids('aether', ['slider', 'valkyrie_queen', 'sun_spirit']),
    ids('irons_spellbooks', ['dead_king', 'fire_boss']),
    ids('divinerpg', ['ancient_entity', 'the_watcher', 'king_of_scorchers', 'kitra', 'ayeraco', 'dramix', 'parasecta',
      'sunstorm', 'termasect', 'eternal_archer', 'experienced_cori', 'vamacheron', 'karot', 'twilight_demon', 'densos',
      'reyvor', 'soul_fiend', 'hive_queen', 'karos', 'lady_luna', 'quadro', 'raglok', 'wreck']),
    ids('twilightforest', ['naga', 'lich', 'minoshroom', 'hydra', 'knight_phantom', 'ur_ghast', 'alpha_yeti',
      'snow_queen']),
    ids('voidscape', ['null_servant', 'corrupted_pawn']),
    ids('astral_dimension', ['anomal', 'jailor', 'tower_of_malice', 'void_giant', 'void_titan', 'void_visage']),
    ids('thaumaturge', ['eldritch_hierophant', 'eldritch_warden', 'taintacle_giant']),
    ids('fdbosses', ['chesed', 'malkuth', 'geburah'])
  );

  // Boss phases or placeholders with nothing to farm.
  var BLACKLIST = ['twilightforest:plateau_boss'];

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
