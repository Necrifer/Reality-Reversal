// Names and descriptions of the rituals in server_scripts/legacy_mods/rituals.js (keep both short, the book page is small).
// Edit, then F3+T.
ClientEvents.lang('en_us', event => {
  const RITN_TEXTS = {
    // rrTest: ['Test Infusion', 'A Name Tag is created by infusing a Feather with Paper and String.']
  }
  Object.keys(RITN_TEXTS).forEach(name => {
    event.add('ac.ritual.' + name, RITN_TEXTS[name][0])
    event.add('ac.ritual.' + name + '.desc', RITN_TEXTS[name][1])
  })
})
