// Industrial Foregoing blacklists for bosses (#c:bosses, see kubejs/data/c/tags/entity_type/bosses.json).
// The crusher blacklist only stops instant-kill mode; the crusher's fake-player hits are blocked in
// startup_scripts/rr_boss_guard.js. The Mob Duplicator is covered by #modpack:duplication_blacklist
// (server_scripts/rr_mob_duplication_blacklist.js).
const IF_BOSS_BLACKLISTS = [
  'industrialforegoing:mob_crusher_blacklist',
  'industrialforegoing:mob_imprisonment_tool_blacklist'
];

ServerEvents.tags('entity_type', event => {
  IF_BOSS_BLACKLISTS.forEach(tag => event.add(tag, '#c:bosses'));
  event.add('industrialforegoing:mob_crusher_blacklist', 'draconicevolution:draconic_guardian');
});
