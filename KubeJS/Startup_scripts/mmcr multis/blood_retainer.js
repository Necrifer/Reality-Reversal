MMCREvents.startup(event => {
    const builder = event
        .createMachine("mmcr:blood_retainer") // Global machine identifier.
        .recipePool("mmcr:blood_retainer") // Bind the recipe pool.
        .displayNameKey("machine.mmcr.blood_retainer") // Translation key for the display name... Supposedly
        .appearance('bloodmagic:special_dungeon_seal') // Controller skin: textured like this block.
    builder
        .allowMultithreading()
        .allowParallelism()
        .maxParallelAmount(3)
    builder.register()
})
