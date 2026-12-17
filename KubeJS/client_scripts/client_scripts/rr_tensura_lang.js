// Missing Tensura / Tensura More Skills lang keys (2026-12-12, see migration/tensura-fixes-20261212/CHANGES.md).
// Kept in its own script (not realityreversal/lang/en_us.json) so the keys stay under the owning mod's namespace.
// Names default to the id in Title Case; RR_TENSURA_LANG_NAMES overrides that where the mod has a better name
// (several moreskills names exist under the wrong namespace, entity.moreskills.*).
const RR_TENSURA_LANG_KEYS = {
  tensura: ['entity.tensura.poisonous_breath', 'entity.tensura.water_blade'],
  tensuramoreskills: [
    'entity.tensuramoreskills.feldway', 'entity.tensuramoreskills.beretta', 'entity.tensuramoreskills.michael_meteor',
    'entity.tensuramoreskills.feldway_angel', 'entity.tensuramoreskills.michael_manas',
    'entity.tensuramoreskills.feldway_awakening', 'entity.tensuramoreskills.feldway_awakened',
    'entity.tensuramoreskills.the_coordinate', 'entity.tensuramoreskills.avalon_novari',
    'entity.tensuramoreskills.avalon_novari_transition',
    'item.tensuramoreskills.asmoday_prison_cube', 'item.tensuramoreskills.caedros_ashen_halberd',
    'block.tensuramoreskills.paths_block', 'block.tensuramoreskills.paths_portal',
    'block.tensuramoreskills.blood_flower_root', 'block.tensuramoreskills.blood_flower_petal',
    'block.tensuramoreskills.blood_flower_core', 'block.tensuramoreskills.blood_world_heart_core',
    'tensuramoreskills.skill.void_archive', 'tensuramoreskills.skill.void_archive.description',
    'tensuramoreskills.race.parasite.description'
  ]
}

const RR_TENSURA_LANG_NAMES = {
  'entity.tensuramoreskills.beretta': 'Beretta, Chaos Doll',
  'entity.tensuramoreskills.michael_meteor': "Michael's Meteor",
  'entity.tensuramoreskills.michael_manas': 'Michael (Manas)',
  'entity.tensuramoreskills.feldway_awakening': 'Feldway (Awakening)',
  'entity.tensuramoreskills.feldway_awakened': 'Feldway, Awakened',
  'entity.tensuramoreskills.avalon_novari_transition': 'Avalon Novari (Transition)',
  'item.tensuramoreskills.caedros_ashen_halberd': "Caedros' Ashen Halberd",
  'tensuramoreskills.skill.void_archive.description':
    'Records the damage, effects and shapes of abilities that hit you, and forges them into your own archived moves.',
  // the mod ships this text under .notes, but the race screen reads .description
  'tensuramoreskills.race.parasite.description':
    'A fragile 5-health parasite race with no intrinsic skills and no evolutions.'
}

;(function () {
  const titleCase = key => {
    const parts = key.split('.')
    return parts[parts.length - 1].split('_').map(word => word.charAt(0).toUpperCase() + word.substring(1)).join(' ')
  }
  ClientEvents.lang('en_us', event => {
    Object.keys(RR_TENSURA_LANG_KEYS).forEach(namespace => {
      if (!Platform.isLoaded(namespace)) return
      RR_TENSURA_LANG_KEYS[namespace].forEach(key => {
        const name = RR_TENSURA_LANG_NAMES[key]
        event.add(namespace, key, name != null ? name : titleCase(key))
      })
    })
  })
})();
