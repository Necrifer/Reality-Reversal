// Keeps the Wither Storm locked until a player has the KubeJS stage 'withering' (FTB Quests "gamestage" rewards go there).
// The mod builds a nearly finished altar near 0, 0 of the Overworld and only needs its last skull. It adds the storm
// straight to the world, so Mob Stages never sees it.
//
// 1) Without the stage, a Wither Skeleton Skull can't be placed beside a command block. Normal Withers are unaffected.
// 2) Backup: a new storm is stopped unless an online player has the stage or is in Creative (covers dispensers, spawn eggs
//    and /summon). Storms that already started growing, or were allowed once, are never removed.
// Testing: /kubejs stages add @s withering   Edit, then /reload.
(function () {
  const WSG_STAGE = 'withering'
  const WSG_STORM = 'witherstormmod:wither_storm'
  const WSG_SKULL = 'minecraft:wither_skeleton_skull'
  const WSG_COMMAND_BLOCKS = 'witherstormmod:wither_storm_summon_command_blocks'
  const WSG_MARK = 'rrWitheringAllowed'

  if (!Platform.isLoaded('witherstormmod')) return

  const WSG_unlocked = player => player.isCreative() || player.stages.has(WSG_STAGE)

  // In the altar every skull touches the command block, at least by a corner.
  const WSG_besideCommandBlock = (level, pos) => {
    for (let x = -1; x <= 1; x++) {
      for (let y = -1; y <= 1; y++) {
        for (let z = -1; z <= 1; z++) {
          if (level.getBlock(pos.offset(x, y, z)).hasTag(WSG_COMMAND_BLOCKS)) return true
        }
      }
    }
    return false
  }

  BlockEvents.rightClicked(event => {
    let { player, level } = event
    if (!player || level.isClientSide()) return
    if (String(player.getItemInHand(event.hand).getId()) !== WSG_SKULL || WSG_unlocked(player)) return
    let blocked = false
    try {
      let clicked = event.block.pos
      let pos = level.getBlockState(clicked).canBeReplaced() ? clicked : clicked.relative(event.facing)
      blocked = WSG_besideCommandBlock(level, pos)
      if (blocked) {
        player.setStatusMessage(Text.red('Something holds the skull back. You are not ready to awaken this yet.'))
        // The client already took the skull out of the hand: send the real inventory again.
        player.containerMenu.sendAllDataToRemote()
      }
    } catch (e) {
      console.error('[wither storm gate] skull check failed: ' + e)
    }
    if (blocked) event.cancel()
  })

  EntityEvents.spawned(WSG_STORM, event => {
    let storm = event.entity
    let stop = false
    try {
      let data = storm.persistentData
      if (data.getBoolean(WSG_MARK)) return
      // Phase 0 with nothing eaten: just created, not loaded from an older save.
      let fresh = Number(storm.getPhase()) === 0 && Number(storm.getConsumedEntities()) === 0
      let allowed = !fresh
      if (fresh) {
        for (let player of event.server.players) {
          if (WSG_unlocked(player)) allowed = true
        }
      }
      if (allowed) data.putBoolean(WSG_MARK, true)
      else stop = true
    } catch (e) {
      console.error('[wither storm gate] spawn check failed: ' + e)
    }
    if (stop) {
      console.info('[wither storm gate] Stopped a Wither Storm at ' + storm.blockPosition().toShortString() + ': nobody online has the stage ' + WSG_STAGE)
      event.cancel()
    }
  })
})()
