// Ascension: opens the Codex gate set up in startup_scripts/rr_ascension_codex_gate.js.
// Current trigger: right-click kubejs:codex_awakening_item (test item, not used up, no recipe). The item use is
// handled in the startup script (HIGHEST priority native event): ItemEvents.rightClicked never fired in testing
// because another mod cancels the right-click first. This file keeps openCodexGate() for other triggers.
// After the gate opens, Ascension plays "Ascend." on the next tick, or once play time reaches
// unlockMinutes (config/tensura/ascension-common.toml) if the player has not played that long yet.
//
// Converting to an advancement or quest later: keep the startup script and add one of these below:
//   Advancement (e.g. a new kubejs/data/<ns>/advancement/<name>.json):
//     PlayerEvents.advancement(event => {
//       if (String(event.advancement.id) === 'modpack:codex_awakening') openCodexGate(event.player)
//     })
//   FTB Quests, option 1 (no code): make kubejs:codex_awakening_item the quest's item reward.
//   FTB Quests, option 2 (ftb-xmod-compat is installed): quest id = the hex id from the quest editor
//     FTBQuestsEvents.completed('0123456789ABCDEF', event => openCodexGate(event.player))
//   Either way, check the event's player accessor in logs/kubejs/server.log on first test.
// When the item is no longer needed, also remove its registration in the startup script.
(function () {
  const GATED = 'rr_codex_gated'

  // Same NBT path as Ascension's CodexResearch.data() (NeoForge data). In KubeJS, getPersistentData()
  // returns KubeJS's own data; NeoForge's is getForgePersistentData().
  const codexData = player => {
    const root = player.getForgePersistentData()
    const persisted = root.getCompound('PlayerPersisted')
    const codex = persisted.getCompound('ascension:codex')
    persisted.put('ascension:codex', codex)
    root.put('PlayerPersisted', persisted)
    return codex
  }

  // Returns false if the Codex was not gated (already awakened, or the gate is already open).
  const openCodexGate = player => {
    if (!player.persistentData.getBoolean(GATED)) return false
    player.persistentData.putBoolean(GATED, false)
    codexData(player).putBoolean('awakened', false) // Ascension's tick check now runs its awakening
    return true
  }
})()
