// KubeJS freezes the global map in server scripts, but allows nested JS state.
// Shared functions are refreshed by server scripts on each data reload.
// Containers that server scripts only fill must be made here: one made by a server script keeps the script engine and
// recipes of the first world opened in memory for the whole session.
global.rrServerHooks = {
  asorahs: [],        // server_scripts/legacy_mods/asorah_flight.js
  legacyMachines: {}  // server_scripts/legacy_mods/machine_recipes.js
};
