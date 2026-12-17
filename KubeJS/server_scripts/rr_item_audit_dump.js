// One-shot data dump for the unused-item audit (2026-12-12). Does nothing until an op runs /rr_item_audit.
// Writes local/kubejs/item_audit_*.json: every item (with tags), every final recipe (after KubeJS edits),
// every IA_loot table (after LootTableLoadEvent edits) and every configured worldgen feature.
// The command freezes the IA_server for a minute or two while it encodes ~140k recipes; run it in a test world.
// Analysis lives in migration/item-audit-20261212/. Safe to delete this file once the audit is finished.
ServerEvents.commandRegistry(event => {
  var IA_Commands = event.commands
  event.register(IA_Commands.literal('rr_item_audit')
    .requires(src => src.hasPermission(2))
    .executes(ctx => {
      var IA_BuiltIn = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
      var IA_Registries = Java.loadClass('net.minecraft.core.registries.Registries')
      var IA_ResourceKey = Java.loadClass('net.minecraft.resources.ResourceKey')
      var IA_RegistryOps = Java.loadClass('net.minecraft.resources.RegistryOps')
      var IA_JsonOps = Java.loadClass('com.mojang.serialization.JsonOps')
      var IA_JsonParser = Java.loadClass('com.google.gson.JsonParser')
      var IA_JsonObject = Java.loadClass('com.google.gson.JsonObject')
      var IA_Recipe = Java.loadClass('net.minecraft.world.item.crafting.Recipe')
      var IA_LootTable = Java.loadClass('net.minecraft.world.level.storage.loot.LootTable')
      var IA_ConfiguredFeature = Java.loadClass('net.minecraft.world.level.levelgen.feature.ConfiguredFeature')
      var IA_BlockItem = Java.loadClass('net.minecraft.world.item.BlockItem')

      var IA_server = ctx.source.server
      var IA_access = IA_server.registryAccess()
      var IA_ops = IA_RegistryOps.create(IA_JsonOps.INSTANCE, IA_access)
      var IA_DIR = 'local/kubejs/item_audit_'
      var IA_say = msg => { console.info('[item_audit] ' + msg); ctx.source.sendSystemMessage(Text.of('[item_audit] ' + msg)) }
      // Small JS values -> JsonElement via text, avoiding Gson's overloaded addProperty/JsonArray.add.
      var IA_js = v => IA_JsonParser.parseString(JSON.stringify(v))
      var IA_encode = (codec, value) => {
        try { return codec.encodeStart(IA_ops, value).result().orElse(null) } catch (e) { return null }
      }
      var IA_meta = { time: String(new Date()), recipes: 0, recipes_fallback: 0, loot_tables: 0, loot_failed: 0, features: 0, features_failed: 0, items: 0 }

      // Items: id -> { block: bool, tags: [...] }
      var IA_items = new IA_JsonObject()
      IA_BuiltIn.ITEM.entrySet().forEach(e => {
        var id = String(e.getKey().location())
        var item = e.getValue()
        var tags = []
        item.builtInRegistryHolder().tags().forEach(t => tags.push(String(t.location())))
        IA_items.add(id, IA_js({ block: item instanceof IA_BlockItem, tags: tags }))
        IA_meta.items++
      })
      JsonIO.write(IA_DIR + 'items.json', IA_items)
      IA_say(IA_meta.items + ' items written')

      // Recipes, 10k per file: id -> { json } or { fallback: true, in: [...], out: [...] }
      var IA_chunk = new IA_JsonObject(), IA_chunkNo = 0, IA_inChunk = 0
      var IA_flush = () => { JsonIO.write(IA_DIR + 'recipes_' + IA_chunkNo + '.json', IA_chunk); IA_chunk = new IA_JsonObject(); IA_chunkNo++; IA_inChunk = 0 }
      IA_server.getRecipeManager().getRecipes().forEach(holder => {
        var id = String(holder.id())
        var recipe = holder.value()
        var el = IA_encode(IA_Recipe.CODEC, recipe)
        if (el == null) {
          var ins = [], outs = []
          try { recipe.getIngredients().forEach(ing => ing.getItems().forEach(st => ins.push(String(st.getId())))) } catch (e) { }
          try { outs.push(String(recipe.getResultItem(IA_access).getId())) } catch (e) { }
          var type = ''
          try { type = String(recipe.getType()) } catch (e) { }
          el = IA_js({ fallback: true, type: type, in: ins, out: outs })
          IA_meta.recipes_fallback++
        }
        IA_chunk.add(id, el)
        IA_meta.recipes++
        if (++IA_inChunk >= 10000) IA_flush()
      })
      if (IA_inChunk > 0) IA_flush()
      IA_meta.recipe_files = IA_chunkNo
      IA_say(IA_meta.recipes + ' recipes written (' + IA_meta.recipes_fallback + ' without a codec)')

      // Loot tables
      var IA_loot = new IA_JsonObject()
      var IA_reloadable = IA_server.reloadableRegistries()
      IA_reloadable.getKeys(IA_Registries.LOOT_TABLE).forEach(rl => {
        var table = IA_reloadable.getLootTable(IA_ResourceKey.create(IA_Registries.LOOT_TABLE, rl))
        var el = IA_encode(IA_LootTable.DIRECT_CODEC, table)
        if (el == null) { IA_meta.loot_failed++; return }
        IA_loot.add(String(rl), el)
        IA_meta.loot_tables++
      })
      JsonIO.write(IA_DIR + 'loot.json', IA_loot)
      IA_say(IA_meta.loot_tables + ' loot tables written (' + IA_meta.loot_failed + ' failed)')

      // Configured features (ores, trees, plants... anything placed by worldgen)
      var IA_features = new IA_JsonObject()
      IA_access.registryOrThrow(IA_Registries.CONFIGURED_FEATURE).entrySet().forEach(e => {
        var el = IA_encode(IA_ConfiguredFeature.DIRECT_CODEC, e.getValue())
        if (el == null) { IA_meta.features_failed++; return }
        IA_features.add(String(e.getKey().location()), el)
        IA_meta.features++
      })
      JsonIO.write(IA_DIR + 'features.json', IA_features)
      JsonIO.write(IA_DIR + 'meta.json', IA_js(IA_meta))
      IA_say('done: ' + IA_meta.features + ' features (' + IA_meta.features_failed + ' failed). Files in local/kubejs/')
      return 1
    }))
})
