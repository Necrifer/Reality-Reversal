// Shared natural-spawn gate (2026-12-12).
// Mobs in #modpack:no_natural_spawn are removed from every biome spawn list by
// kubejs/data/modpack/neoforge/biome_modifier/rr_no_natural_spawn.json (applied at server start, not on /reload).
// This handler also cancels any that still arrive through a natural/chunk-generation spawn path
// (custom spawners that bypass biome spawn lists). Spawn eggs, spawners, commands, structures and summons are untouched.
// Fill the tag from the per-mod files in this folder (eternal_tales.js, tensura.js, ...).
// Note: KubeJS remaps Entity.getType() to the ID string, so the EntityType is looked up in the registry.
//
// Stage-gated spawns (2026-12-13): mobs in a tag of `stageTags` keep their biome spawns, but a natural/chunk-generation
// spawn is cancelled unless the NEAREST player has the KubeJS stage (FTB Quests "gamestage" rewards go to KubeJS stages
// through FTB XMod Compat). Fill the tags from the per-mod files (tensura.js -> stage 'tensura').
var RR_SpawnGate = (() => {
  var RR_GateBuiltIn = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
  var RR_GateResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation')
  return {
    tagId: 'modpack:no_natural_spawn',
    // Dimensions that use another gate tag (zz_sunken_city.js: ET mobs allowed in their relocated biomes).
    dimensionTags: { 'sunken_city:template': 'modpack:no_natural_spawn_sunken_city' },
    blockedTypes: ['NATURAL', 'CHUNK_GENERATION'],
    stageTags: { 'modpack:stage_spawn/tensura': 'tensura' },
    typeOf: id => RR_GateBuiltIn.ENTITY_TYPE.get(RR_GateResourceLocation.parse(id)),
    // Nearest player in the mob's level (any distance); no player -> false.
    nearestPlayerHasStage: (entity, stage) => {
      var players = entity.level.getPlayers()
      var nearest = null
      var best = 0
      for (var i = 0; i < players.size(); i++) {
        var p = players.get(i)
        var d = p.distanceToEntitySqr(entity)
        if (nearest == null || d < best) { nearest = p; best = d }
      }
      return nearest != null && nearest.stages.has(stage)
    }
  }
})()

EntityEvents.spawned(event => {
  var entity = event.entity
  // Only mobs have a spawn type; check it first so items, projectiles etc. return immediately.
  if (!entity.getSpawnType) return
  var spawnType = entity.getSpawnType()
  if (spawnType == null || RR_SpawnGate.blockedTypes.indexOf(String(spawnType)) < 0) return
  var type = RR_SpawnGate.typeOf(String(entity.getType()))
  var tagId = RR_SpawnGate.dimensionTags[String(entity.level.dimension)] || RR_SpawnGate.tagId
  // Holder.is() is overloaded and Rhino picks the ResourceLocation one, so compare the tag list directly.
  if (type == null) return
  var tags = type.builtInRegistryHolder().tags().map(t => String(t.location())).toList()
  if (tags.contains(tagId)) { event.cancel(); return }
  var stageTagIds = Object.keys(RR_SpawnGate.stageTags)
  for (var i = 0; i < stageTagIds.length; i++) {
    if (tags.contains(stageTagIds[i]) && !RR_SpawnGate.nearestPlayerHasStage(entity, RR_SpawnGate.stageTags[stageTagIds[i]])) {
      event.cancel()
      return
    }
  }
})
