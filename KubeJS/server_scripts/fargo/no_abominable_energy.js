// Removes Fargo's Talismans Abominable Energy (fargostalismans:abominable_energy) as a drop (2026-12-13).
// - Wither / Warden / Ender Dragon: fargostalismans LootDropHandler (LivingDeathEvent, Java, not a loot table) spawns
//   1-4 + looting bonus as plain ItemEntities at the dead mob's block position. Those items are cancelled when they
//   join the level next to a dead (health <= 0) mob of these types. Player-dropped/other items are untouched.
// - Fargo dungeon chest: removed from fargostalismans:chests/dungeon_chest.
// See migration/et-sunken-city-20261213/NOTES.md (2026-12-13, Abominable Energy).
const RR_ABOM_ITEM = 'fargostalismans:abominable_energy'
const RR_ABOM_SOURCES = ['minecraft:wither', 'minecraft:warden', 'minecraft:ender_dragon']
const RR_AbomAABB = Java.loadClass('net.minecraft.world.phys.AABB')

EntityEvents.spawned('minecraft:item', event => {
  const entity = event.entity
  if (String(entity.item.id) != RR_ABOM_ITEM) return
  const r = 3
  const box = new RR_AbomAABB(entity.x - r, entity.y - r, entity.z - r, entity.x + r, entity.y + r, entity.z + r)
  const nearby = entity.level.getEntitiesWithin(box)
  for (let i = 0; i < nearby.size(); i++) {
    const mob = nearby.get(i)
    if (RR_ABOM_SOURCES.indexOf(String(mob.type)) >= 0 && mob.isLiving() && mob.health <= 0) {
      event.cancel()
      return
    }
  }
})

LootJS.modifiers(event => {
  event.addTableModifier('fargostalismans:chests/dungeon_chest').removeLoot(RR_ABOM_ITEM)
})
