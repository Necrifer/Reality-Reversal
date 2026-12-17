// priority: 100
// Seeker accessories (ported from Divinity Seeker): item registry for KubeJS. global.RRSeeker = S.
// What the effects DO is Java in rr_compat (io.github.necrifer.rrcompat.seeker: WorldEffects, ScienceEffects,
// BossEffects), moved there for tick cost on 2026-12-08 (migration/rr-compat-scripts-20261208/).
// This file only keeps the item list for items.js (registration) and the tooltip script, and hands each item's
// effect names to rr_compat.
//
//   S.item(id, {name, rarity, effects:[...], own, carries:[...], fireResistant})  registers kubejs:<id> (items.js)
//   S.active(effect)   is that effect coded in rr_compat (not a placeholder)? Tooltips mark the rest "not yet active".
//
// An item's effects[0..own-1] are its own; the rest are carried (shown under "Carries every effect of:").
// Full game restart after edits.
;(function () {
  var S = global.RRSeeker = {items: {}, effects: {}, order: []}
  var Seeker = null
  try {
    Seeker = Java.loadClass('io.github.necrifer.rrcompat.seeker.Seeker')
  } catch (e) {
    console.error('[seeker] rr_compat 1.1.0+ is not installed; Seeker accessories have no effects: ' + e)
  }

  S.item = function (id, def) {
    def.id = id
    def.own = def.own === undefined ? def.effects.length : def.own
    S.items[id] = def
    S.order.push(id)
    if (Seeker !== null) Seeker.item(id, def.effects)
    return def
  }
  S.active = function (name) { return Seeker !== null && Seeker.isActive(name) === true }
})()
