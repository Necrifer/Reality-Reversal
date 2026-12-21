// Lets Survival players place command blocks, which the Wither Storm's summoning structure needs.
// Minecraft itself only allows that in Creative with operator rights, and the mod doesn't change it.
//
// Right-click: places the block, but only next to a block the structure is built from (Soul Sand, Soul Soil).
// It is always empty: a command saved in the item is dropped, and Survival players can't open the block.
// Sneak + left-click: takes an empty one back, since Survival players can't break command blocks.
// Creative keeps the normal rules. Edit, then /reload.
(function () {
  const CBS_ITEMS = ['minecraft:command_block', 'minecraft:chain_command_block', 'minecraft:repeating_command_block']
  const CBS_BASE = 'witherstormmod:wither_storm_summon_base_blocks'

  if (!Platform.isLoaded('witherstormmod')) return

  const CBS_Direction = Java.loadClass('net.minecraft.core.Direction')
  const CBS_PlaceContext = Java.loadClass('net.minecraft.world.item.context.DirectionalPlaceContext')

  const CBS_allowed = player => !player.isCreative() && !player.isSpectator() && player.mayBuild()

  const CBS_besideBase = (level, pos) => {
    for (let side of CBS_Direction.values()) {
      if (level.getBlock(pos.relative(side)).hasTag(CBS_BASE)) return true
    }
    return false
  }

  // True when the click was handled here.
  const CBS_place = (event, stack) => {
    let { level, player } = event
    let clicked = event.block.pos
    let pos = level.getBlockState(clicked).canBeReplaced() ? clicked : clicked.relative(event.facing)
    if (!level.isInWorldBounds(pos) || !level.mayInteract(player, pos)) return false
    if (!CBS_besideBase(level, pos)) {
      player.setStatusMessage(Text.red('In Survival, command blocks can only be placed next to Soul Sand or Soul Soil.'))
      return true
    }
    // Placed as a dispenser would: without a player the game skips the operator check. The fresh item carries no command.
    let fresh = Item.of(stack.getId())
    let result = fresh.getItem().place(new CBS_PlaceContext(level, pos, player.getHorizontalFacing(), fresh, event.facing))
    if (!result.consumesAction()) return false
    stack.shrink(1)
    player.swing(event.hand, true)
    return true
  }

  BlockEvents.rightClicked(event => {
    let player = event.player
    if (!player || event.level.isClientSide()) return
    let stack = player.getItemInHand(event.hand)
    if (!CBS_ITEMS.includes(String(stack.getId())) || !CBS_allowed(player)) return
    let handled = false
    try {
      handled = CBS_place(event, stack)
    } catch (e) {
      console.error('[command block] placing failed: ' + e)
    }
    if (handled) event.cancel()
  })

  BlockEvents.leftClicked(CBS_ITEMS, event => {
    let { player, level } = event
    if (!player || level.isClientSide() || !player.isShiftKeyDown() || !CBS_allowed(player)) return
    let taken = false
    try {
      let pos = event.block.pos
      let be = level.getBlockEntity(pos)
      if (!be || String(be.getCommandBlock().getCommand()) !== '' || !level.mayInteract(player, pos)) return
      let id = String(event.block.id)
      if (level.removeBlock(pos, false)) {
        player.give(Item.of(id))
        taken = true
      }
    } catch (e) {
      console.error('[command block] taking back failed: ' + e)
    }
    if (taken) event.cancel()
  })
})()
