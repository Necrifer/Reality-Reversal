// AbyssalCraft ritual altar: lets rituals start, and says why when one doesn't.
//
// Fix: an altar only starts a ritual when its list holds exactly eight pedestals. Under Legacy Connector a new
// pedestal adds itself twice (it finishes loading a tick late), so a new altar counted 16 and refused every ritual
// without a message. A wrong list is cleared here and the mod finds its eight pedestals again by itself.
//
// Messages: the mod stays silent about most failed checks. They are repeated here in its own order and the first
// one that fails is shown above the hotbar. Nothing here starts or changes a ritual.
//
// Edit, then /reload.
(function () {
  // Necronomicon -> its tier in the mod
  const RALT_BOOKS = {
    'abyssalcraft:necronomicon': 0,
    'abyssalcraft:necronomicon_cor': 1,
    'abyssalcraft:necronomicon_dre': 2,
    'abyssalcraft:necronomicon_omt': 3,
    'abyssalcraft:abyssalnomicon': 4
  }
  const RALT_BOOK_NAMES = ['Necronomicon', 'Abyssal Wasteland Necronomicon', 'Dreadlands Necronomicon', 'Omothol Necronomicon', 'Abyssalnomicon']

  // Legacy Connector renamed its package (org.kylebeep from nightly 726, org.kylepitcock before).
  const RALT_connectorClass = name => Java.tryLoadClass('org.kylebeep.legacyconnector.' + name) || Java.loadClass('org.kylepitcock.legacyconnector.' + name)

  const RALT_altarAt = (level, pos) => {
    const RALT_BlockEntity = RALT_connectorClass('v1_12_2.adapter.Legacy1122BlockEntity')
    const RALT_Altar = Java.loadClass('com.shinoow.abyssalcraft.common.blocks.tile.TileEntityRitualAltar')
    let be = level.getBlockEntity(pos)
    let tile = be instanceof RALT_BlockEntity ? be.legacy() : null
    return tile instanceof RALT_Altar ? tile : null
  }

  const RALT_dimensionName = (server, id) => {
    const RALT_Manager = Java.loadClass('legacyconnector.v1_12_2.net.minecraftforge.common.DimensionManager')
    let name = 'another dimension'
    server.levelKeys().forEach(key => {
      if (Number(RALT_Manager.mcc$idOf(key)) === id) name = String(key.location())
    })
    return name
  }

  // append has several overloads, so the one for text components is named explicitly.
  const RALT_about = (ritual, text) =>
    Text.translate(String(ritual.getUnlocalizedName()))['append(net.minecraft.network.chat.Component)'](Text.of(text))

  // The first failed check as text, or null when the mod should accept the ritual.
  // found.ritual is set once a ritual matches.
  const RALT_problem = (server, tile, book, found) => {
    const RALT_World = Java.loadClass('legacyconnector.v1_12_2.net.minecraft.world.World')
    const RALT_Rituals = Java.loadClass('com.shinoow.abyssalcraft.api.ritual.RitualRegistry').instance()
    const RALT_Utils = Java.loadClass('com.shinoow.abyssalcraft.api.APIUtils')

    let dimension = Number(RALT_World.mcc$get$provider(tile.getWorld()).getDimension())
    if (!RALT_Rituals.canPerformAction(dimension, book)) return Text.of('This Necronomicon is too weak for rituals in this dimension.')

    let offerings = []
    tile.getPedestals().forEach(pedestal => { offerings.push(pedestal.getItem()) })
    if (offerings.length !== 8) return Text.of('The altar can\'t find its eight pedestals.')
    if (!offerings.some(stack => !stack.isEmpty())) return Text.of('Place the offerings on the pedestals first.')

    let centre = tile.getItem()
    found.ritual = RALT_Rituals.getRitual(dimension, book, offerings, centre)
    if (found.ritual) return null

    // No ritual accepted: use the one that comes closest, meaning the same offerings and the fewest other problems.
    let best = null
    RALT_Rituals.getRituals().forEach(ritual => {
      let wanted = ritual.getOfferings()
      if (!wanted || !RALT_Utils.areItemStackArraysEqual(wanted, offerings, false)) return
      let sacrifice = ritual.getSacrifice()
      let problems = []
      if (!ritual.requiresItemSacrifice()) {
        if (!sacrifice && !centre.isEmpty()) problems.push(': the altar itself must be empty.')
        else if (sacrifice && !RALT_Utils.areObjectsEqual(centre, sacrifice, ritual.isSacrificeNBTSensitive())) {
          problems.push(': the altar needs ' + RALT_Utils.convertToStack(sacrifice).getDisplayName() + ' on it.')
        }
      }
      let wantedDimension = Number(ritual.getDimension())
      if (wantedDimension !== -1 && wantedDimension !== dimension) problems.push(': only works in ' + RALT_dimensionName(server, wantedDimension) + '.')
      if (Number(ritual.getBookType()) > book) problems.push(': needs at least the ' + RALT_BOOK_NAMES[Number(ritual.getBookType())] + '.')
      if (!problems.length) problems.push(': an offering has the wrong contents or data.')
      if (!best || problems.length < best.count) best = { ritual: ritual, text: problems[0], count: problems.length }
    })
    return best ? RALT_about(best.ritual, best.text) : Text.of('No ritual uses exactly these offerings.')
  }

  BlockEvents.rightClicked(event => {
    let player = event.player
    if (event.level.isClientSide() || !player) return
    let book = RALT_BOOKS[String(player.getMainHandItem().getId())]
    if (book === undefined || String(event.hand) !== 'MAIN_HAND' || !player.isShiftKeyDown()) return
    try {
      let tile = RALT_altarAt(event.level, event.block.pos)
      if (!tile || tile.isPerformingRitual()) return

      let count = Number(tile.getPedestals().size())
      if (count !== 8) {
        tile.getPedestals().clear()
        tile.canPerform() // finds the pedestals again
        console.info('[ritual altar] pedestal list reset: ' + count + ' -> ' + tile.getPedestals().size())
      }

      let found = { ritual: null }
      let problem = RALT_problem(event.server, tile, book, found)
      if (problem) {
        player.setStatusMessage(problem.red())
        return
      }
      // Everything above passed. Living sacrifices and each ritual's own conditions are only known to the mod.
      let ritual = found.ritual
      event.server.scheduleInTicks(2, () => {
        try {
          if (tile.isPerformingRitual()) return
          let text = ritual.requiresSacrifice()
            ? ': needs a suitable adult animal or villager within 4 blocks of the altar.'
            : ': its own conditions aren\'t met here.'
          player.setStatusMessage(RALT_about(ritual, text).red())
        } catch (e) {
          console.error('[ritual altar] check after the click failed: ' + e)
        }
      })
    } catch (e) {
      console.error('[ritual altar] failed: ' + e)
    }
  })
})()
