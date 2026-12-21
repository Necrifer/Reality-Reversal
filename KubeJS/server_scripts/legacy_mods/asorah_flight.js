// Asorah (AbyssalCraft): keeps her in the world and makes her fly around the place she was summoned.
//
// Despawning: the mod stops her from despawning in a way Legacy Connector doesn't pass on, so she vanished as soon as
// she was 128 blocks away from every player. She is marked as persistent here instead.
//
// Flight: she has no AI goals and flies from point to point like the Ender Dragon. The mod picks those points around
// x 0, z 0 of the world, wherever she was summoned, and drops points more than 150 blocks away. Each new point is moved
// to her home here, right after she picks it. Attacks on players (half of her picks) and the height range (y 70-120)
// are the mod's own.
//
// Home is where she first appeared; it is saved with her. Edit, then /reload.
(function () {
  const ASO_ID = 'abyssalcraft:dragonboss'
  const ASO_HOME_X = 'rrAsorahHomeX'
  const ASO_HOME_Z = 'rrAsorahHomeZ'
  // Flight points lie at most this far from home on each axis. The mod picks them within 60 of 0,0.
  const ASO_RANGE = 45
  const ASO_MOD_RANGE = 60.5
  // When she is away from home, points lie around a spot this many blocks closer to it.
  const ASO_RETURN_STEP = 60
  // Her point drifts a few blocks per tick; a larger jump is a new pick.
  const ASO_JUMP = 20

  if (!Platform.isLoaded('abyssalcraft')) return

  // Kept outside this script so a /reload doesn't lose the ones that are already flying.
  const ASO_all = () => {
    if (!global.rrServerHooks.asorahs) global.rrServerHooks.asorahs = []
    return global.rrServerHooks.asorahs
  }

  // New ones and ones loaded with their chunk
  EntityEvents.spawned(ASO_ID, event => {
    let entity = event.entity
    let data = entity.persistentData
    entity.setPersistenceRequired()
    if (!data.contains(ASO_HOME_X)) {
      data.putDouble(ASO_HOME_X, entity.x)
      data.putDouble(ASO_HOME_Z, entity.z)
      console.info('[asorah] home set to ' + Math.round(entity.x) + ', ' + Math.round(entity.z))
    }
    ASO_all().push({ entity: entity, x: entity.x, z: entity.z })
  })

  const ASO_steer = (one, entity) => {
    let boss = entity.mcc$legacy()
    if (!boss) return
    let x = Number(boss.targetX)
    let z = Number(boss.targetZ)
    let picked = Math.abs(x) <= ASO_MOD_RANGE && Math.abs(z) <= ASO_MOD_RANGE
      && (Math.abs(x - one.x) > ASO_JUMP || Math.abs(z - one.z) > ASO_JUMP)
    if (picked) {
      let dx = entity.persistentData.getDouble(ASO_HOME_X) - entity.x
      let dz = entity.persistentData.getDouble(ASO_HOME_Z) - entity.z
      let distance = Math.sqrt(dx * dx + dz * dz)
      let step = distance > ASO_RETURN_STEP ? ASO_RETURN_STEP / distance : 1
      x = x * ASO_RANGE / 60 + entity.x + dx * step
      z = z * ASO_RANGE / 60 + entity.z + dz * step
      boss.targetX = x
      boss.targetZ = z
    }
    one.x = x
    one.z = z
  }

  ServerEvents.tick(event => {
    let all = ASO_all()
    for (let i = all.length - 1; i >= 0; i--) {
      let one = all[i]
      if (one.entity.isRemoved()) {
        console.info('[asorah] gone at ' + Math.round(one.entity.x) + ', ' + Math.round(one.entity.y) + ', ' + Math.round(one.entity.z)
          + ': ' + one.entity.getRemovalReason())
        all.splice(i, 1)
        continue
      }
      try {
        ASO_steer(one, one.entity)
      } catch (e) {
        all.splice(i, 1) // once, not every tick
        console.error('[asorah] failed: ' + e)
      }
    }
  })
})()
