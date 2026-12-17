// Tensura: adamantite and hihiirokane WEAPONS smelt/blast into 1 nugget, like Tensura's own armor recipes
// (data/minecraft/recipe/<metal>_nugget_from_<smelting|blasting>_<metal>_<armor>.json). These two metals have no other
// source than evolved gear, and an Excessive Utilities Mechanical User can only evolve the weapon it holds, not armor.
// See migration/tensura-gear-20261213/NOTES.md (2026-12-13).
const RR_TENSURA_NUGGET_METALS = ['adamantite', 'hihiirokane']
const RR_TENSURA_NUGGET_WEAPONS = ['sword', 'short_sword', 'long_sword', 'great_sword', 'katana', 'kodachi', 'tachi',
  'odachi', 'spear', 'scythe', 'sickle', 'axe']

ServerEvents.recipes(event => {
  RR_TENSURA_NUGGET_METALS.forEach(metal => {
    RR_TENSURA_NUGGET_WEAPONS.forEach(weapon => {
      const input = `tensura:${metal}_${weapon}`
      const output = `tensura:${metal}_nugget`
      event.smelting(output, input).xp(2.5).cookingTime(200).id(`modpack:tensura/${metal}_nugget_from_smelting_${weapon}`)
      event.blasting(output, input).xp(2.5).cookingTime(100).id(`modpack:tensura/${metal}_nugget_from_blasting_${weapon}`)
    })
  })
})
