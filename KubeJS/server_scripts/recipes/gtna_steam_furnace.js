// The Large Steam Furnace stays on in config/gtna.yaml only because Nexus crashes its own recipe loading without it
// (the Dimensionally Transcendent Steam Oven recipe uses it unchecked). It is not meant to be craftable in this pack.
ServerEvents.recipes(event => {
  if (!Platform.isLoaded('gtna')) return
  event.remove({ output: 'gtna:large_steam_furnace' })
})
