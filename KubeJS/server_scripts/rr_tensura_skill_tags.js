// Tensura More Skills skill tags, re-added in the folder Tensura actually reads (2026-12-12,
// see migration/tensura-fixes-20261212/CHANGES.md).
// tensuramoreskills 0.0.5.2 ships them in data/tensura/tags/skill/ (registry "minecraft:skill", which does not exist),
// so they were never loaded. Tensura's skill tags live in the "manascore_skill:skills" registry
// (data/tensura/tags/manascore_skill/skills/), which is what the tag event below targets.
// Effect: Arthur / Avalon / Parasite / Nirvana can no longer be plundered, and Arthur / Avalon are excluded from
// tome copying and from casting while unlearnt, as the addon intended.
const RR_MORESKILLS_SKILL_TAGS = {
  'tensura:no_plundering': ['arthur_once_and_future_king', 'avalon_god_of_eternal_kingdom', 'parasite', 'nirvana'],
  'tensura:tome_copy_excluded': ['arthur_once_and_future_king', 'avalon_god_of_eternal_kingdom'],
  'tensura:unlearnt_cast_excluded': ['arthur_once_and_future_king', 'avalon_god_of_eternal_kingdom']
}

if (Platform.isLoaded('tensura') && Platform.isLoaded('tensuramoreskills')) {
  ServerEvents.tags('manascore_skill:skills', event => {
    Object.keys(RR_MORESKILLS_SKILL_TAGS).forEach(tag => {
      RR_MORESKILLS_SKILL_TAGS[tag].forEach(skill => event.add(tag, 'tensuramoreskills:' + skill))
    })
  })
}
