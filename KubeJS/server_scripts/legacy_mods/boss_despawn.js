// AbyssalCraft bosses vanished once they were 128 blocks away from every player: the mod stops them from despawning in
// a way Legacy Connector doesn't pass on. They are marked as persistent here instead.
// Asorah has the same fix in asorah_flight.js. Edit, then /reload.
(function () {
  const BDS_BOSSES = [
    'abyssalcraft:chagaroth',
    'abyssalcraft:jzahar',
    'abyssalcraft:shadowboss' // Sacthoth
  ]

  if (!Platform.isLoaded('abyssalcraft')) return

  // Runs for new bosses and for ones loaded with their chunk.
  BDS_BOSSES.forEach(id => EntityEvents.spawned(id, event => { event.entity.setPersistenceRequired() }))
})()
