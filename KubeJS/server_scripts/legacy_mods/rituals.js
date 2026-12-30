// Own AbyssalCraft rituals, and removal of the mod's.
// Names and descriptions are in client_scripts/legacy_mods/ritual_names.js, under the same ritual name.
//
// Edit, then /reload. Every reload first undoes what the previous one did. The Necronomicon shows changes when its
// page is opened again, JEI after it has restarted (a /reload does that).
// On a dedicated server the clients don't run this file, so they won't show these rituals in the book or in JEI.
//
// infuse: turns the item on the altar into another.
//   name       unique, used for the language keys
//   book       weakest book: 0 Necronomicon, 1 Abyssal Wasteland, 2 Dreadlands, 3 Omothol, 4 Abyssalnomicon
//   energy     PE taken from the player's charged item during the ritual
//   altar      the item on the altar
//   result     what it becomes
//   offerings  1-8 items for the pedestals, in any order. 'ore:gemDiamond' takes a 1.12.2 ore name.
//   sacrifice  true = also needs a living animal or villager near the altar (optional)
// remove: ritual names without 'ac.ritual.', e.g. 'transmutationGem'
// anywhere: infusion rituals of the mod to allow in every dimension, same names
(function () {
  const RIT_EDITS = {
    remove: [],
    // The mod ties the Spirit Altar to dimension 32767, which doesn't exist, so it could never be performed.
    anywhere: ['spiritAltar'],
    infuse: [
      // Example, tested and working. Its texts are in ritual_names.js.
      // {
      //   name: 'rrTest', book: 0, energy: 100,
      //   altar: 'minecraft:feather', result: 'minecraft:name_tag',
      //   offerings: ['minecraft:paper', 'minecraft:paper', 'minecraft:string', 'minecraft:string']
      // }
    ]
  }

  const RIT_ANY_DIMENSION = -1

  // Legacy Connector renamed its package (org.kylebeep from nightly 726, org.kylepitcock before).
  const RIT_connectorClass = name => Java.tryLoadClass('org.kylebeep.legacyconnector.' + name) || Java.loadClass('org.kylepitcock.legacyconnector.' + name)

  const RIT_stack = text => {
    let stack = Item.of(text)
    if (stack.isEmpty()) throw new Error('unknown item ' + text)
    return RIT_connectorClass('v1_12_2.bridge.Stacks1122').fromModern(stack)
  }
  const RIT_input = text => text.startsWith('ore:') ? text.substring(4) : RIT_stack(text)

  const RIT_infusion = def => {
    const RIT_Infusion = Java.loadClass('com.shinoow.abyssalcraft.api.ritual.NecronomiconInfusionRitual')
    if (def.offerings.length < 1 || def.offerings.length > 8) throw new Error('needs 1 to 8 offerings')
    let o = []
    for (let i = 0; i < 8; i++) o.push(i < def.offerings.length ? RIT_input(def.offerings[i]) : null)
    return new RIT_Infusion(def.name, def.book, RIT_ANY_DIMENSION, def.energy, def.sacrifice === true,
      RIT_stack(def.result), RIT_input(def.altar), o[0], o[1], o[2], o[3], o[4], o[5], o[6], o[7])
  }

  // The dimension can't be changed on an existing ritual, so this makes a copy without one.
  const RIT_anywhereCopy = ritual => {
    const RIT_Infusion = Java.loadClass('com.shinoow.abyssalcraft.api.ritual.NecronomiconInfusionRitual')
    let given = ritual.getOfferings()
    let o = []
    for (let i = 0; i < 8; i++) o.push(i < given.length ? given[i] : null)
    let copy = new RIT_Infusion(String(ritual.getUnlocalizedName()).substring('ac.ritual.'.length), ritual.getBookType(),
      RIT_ANY_DIMENSION, ritual.getReqEnergy(), ritual.requiresSacrifice(),
      ritual.getItem(), ritual.getSacrifice(), o[0], o[1], o[2], o[3], o[4], o[5], o[6], o[7])
    if (ritual.isNBTSensitive()) copy.setNBTSensitive()
    if (ritual.isSacrificeNBTSensitive()) copy.setNBTSensitiveSacrifice()
    return copy
  }

  // Walks the mod's list; visit returns true to remove the entry.
  const RIT_sweep = (list, visit) => {
    let it = list.iterator()
    while (it.hasNext()) if (visit(it.next())) it.remove()
  }

  const RIT_apply = () => {
    const RIT_Registry = Java.loadClass('com.shinoow.abyssalcraft.api.ritual.RitualRegistry').instance()
    let list = RIT_Registry.getRituals()
    let last = global.rrServerHooks.rituals
    if (last) {
      RIT_sweep(list, ritual => last.added.includes(String(ritual.getUnlocalizedName())))
      last.removed.forEach(ritual => list.add(ritual))
    }
    let now = global.rrServerHooks.rituals = { added: [], removed: [] }

    let unwanted = RIT_EDITS.remove.map(name => 'ac.ritual.' + name)
    RIT_sweep(list, ritual => {
      if (!unwanted.includes(String(ritual.getUnlocalizedName()))) return false
      now.removed.push(ritual)
      return true
    })
    RIT_EDITS.anywhere.forEach(name => {
      try {
        let old = null
        list.forEach(ritual => { if (String(ritual.getUnlocalizedName()) === 'ac.ritual.' + name) old = ritual })
        if (!old) throw new Error('no such ritual')
        let copy = RIT_anywhereCopy(old)
        list.set(list.indexOf(old), copy)
        now.removed.push(old)
        now.added.push('ac.ritual.' + name)
        console.info('[own rituals] ' + name + ' now works in every dimension')
      } catch (e) {
        console.error('[own rituals] ' + name + ' could not be allowed everywhere: ' + e)
      }
    })
    RIT_EDITS.infuse.forEach(def => {
      try {
        let ritual = RIT_infusion(def)
        let before = list.size()
        RIT_Registry.registerRitual(ritual)
        if (list.size() === before) throw new Error('refused by the mod: name already used, or book not 0 to 4')
        now.added.push(String(ritual.getUnlocalizedName()))
      } catch (e) {
        console.error('[own rituals] ' + def.name + ' failed: ' + e)
      }
    })
    console.info('[own rituals] ' + now.added.length + ' added, ' + now.removed.length + ' removed')
  }

  // Runs at world load and on every /reload.
  ServerEvents.recipes(event => {
    if (!Platform.isLoaded('abyssalcraft')) return
    try {
      RIT_apply()
    } catch (e) {
      console.error('[own rituals] failed: ' + e)
    }
  })
})()
