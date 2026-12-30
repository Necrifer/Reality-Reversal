// Recipes for the machines of the old mods that run through Legacy Connector.
// Their lists live in Java code, not in the recipe manager, so ServerEvents.recipes can't see them.
// (Crafting and smelting recipes of these mods ARE normal recipes: edit those in a ServerEvents.recipes script.)
//
// Edit LM_EDITS below, then /reload. Every reload first undoes what the previous one did, so nothing piles up.
// The one exception is circuitFabricator.remove: its list is private, so removed recipes only return after a restart.
//
// Items are KubeJS item strings ('minecraft:paper', '2x minecraft:paper').
// Compressor inputs also take 1.7.10 ore names: 'ore:ingotSteel'. remove = output item IDs, whatever the count.
//
// /rr_recipe_ids              lists the recipe IDs of all these mods in local/kubejs/legacy_recipe_ids.json
// /rr_recipe_ids <namespace>  the same for one mod, e.g. /rr_recipe_ids mna
(function () {
  const LM_EDITS = {
    // Galacticraft (Electric) Compressor, shapeless, 1-9 inputs
    compressor: {
      remove: [],
      add: [
        { output: 'minecraft:string', inputs: ['minecraft:feather', 'minecraft:feather', 'minecraft:feather'] } // TEST
      ]
    },
    // Galacticraft Circuit Fabricator, always 5 slots: diamond, silicon, silicon, redstone, the varying item
    circuitFabricator: {
      remove: [],
      add: [
        { output: 'minecraft:lever', inputs: ['minecraft:diamond', 'galacticraftcore:raw_silicon', 'galacticraftcore:raw_silicon', 'minecraft:redstone', 'minecraft:feather'] } // TEST
      ]
    },
    // More Planets Candy Extractor
    candyExtractor: {
      remove: [],
      add: [
        { output: 'minecraft:string', input: 'minecraft:feather', xp: 0 } // TEST
      ]
    },
    // AbyssalCraft Transmutator
    transmutator: {
      remove: [],
      add: [
        { output: 'minecraft:paper', input: 'minecraft:feather', xp: 0 } // TEST
      ]
    },
    // AbyssalCraft Crystallizer, two outputs. remove matches either output.
    crystallizer: {
      remove: [],
      add: [
        { output: 'minecraft:string', output2: 'minecraft:paper', input: 'minecraft:feather', xp: 0 } // TEST
      ]
    }
  }

  const LM_NAMESPACES = ['terramity', 'lethality', 'mna', 'magichem', 'witherstormmod', 'galacticraftcore', 'galacticraftmars',
    'moreplanet', 'abyssalcraft', 'modularmachinery', 'modularmachineryaddons', 'legacyconnector']

  // ---- Helpers ----

  // What the last reload changed, kept outside this script so the next reload can undo it.
  const LM_state = () => {
    if (!global.rrServerHooks.legacyMachines) global.rrServerHooks.legacyMachines = {}
    return global.rrServerHooks.legacyMachines
  }

  const LM_modernStack = text => {
    let stack = Item.of(text)
    if (stack.isEmpty()) throw new Error('unknown item ' + text)
    return stack
  }
  const LM_idOf = stack => String(stack.getId())

  // 1.7.10 items (Galacticraft, More Planets)
  const LM_Stack1710 = () => Java.loadClass('legacyconnector.v1_7_10.net.minecraft.item.ItemStack')
  const LM_old1710 = text => LM_Stack1710().mcc$wrap(LM_modernStack(text))
  const LM_id1710 = stack => LM_idOf(stack.mcc$modern())

  // Legacy Connector renamed its package (org.kylebeep from nightly 726, org.kylepitcock before).
  const LM_connectorClass = name => Java.tryLoadClass('org.kylebeep.legacyconnector.' + name) || Java.loadClass('org.kylepitcock.legacyconnector.' + name)

  // 1.12.2 items (AbyssalCraft)
  const LM_Stacks1122 = () => LM_connectorClass('v1_12_2.bridge.Stacks1122')
  const LM_old1122 = text => LM_Stacks1122().fromModern(LM_modernStack(text))
  const LM_id1122 = stack => LM_idOf(LM_Stacks1122().toModern(stack))

  // Walks a Java collection; visit returns true to remove the entry.
  const LM_sweep = (collection, visit) => {
    let it = collection.iterator()
    while (it.hasNext()) if (visit(it.next())) it.remove()
  }

  // Machines whose recipes are an open Java map of input -> output.
  const LM_editMap = (name, map, outputIds, addOne) => {
    let state = LM_state()
    let last = state[name]
    if (last) {
      last.added.forEach(key => map.remove(key))
      last.removed.forEach(pair => map.put(pair.key, pair.value))
    }
    let now = state[name] = { added: [], removed: [] }
    let edits = LM_EDITS[name]
    if (edits.remove.length > 0) {
      LM_sweep(map.entrySet(), entry => {
        let value = entry.getValue()
        if (!outputIds(value, entry.getKey()).some(id => edits.remove.includes(id))) return false
        now.removed.push({ key: entry.getKey(), value: value })
        return true
      })
    }
    edits.add.forEach(def => now.added.push(addOne(def)))
    return now
  }

  // ---- Machines: mod that must be present, how to apply the edits, how to list the current outputs ----

  const LM_compressorList = () => Java.loadClass('micdoodle8.mods.galacticraft.api.recipe.CompressorRecipes').getRecipeList()
  const LM_candy = () => Java.loadClass('stevekung.mods.moreplanets.core.recipe.CandyExtractorRecipes').extracting()
  const LM_transmutator = () => Java.loadClass('com.shinoow.abyssalcraft.api.recipe.TransmutatorRecipes').instance()
  const LM_crystallizer = () => Java.loadClass('com.shinoow.abyssalcraft.api.recipe.CrystallizerRecipes').instance()
  // The map hands out its output pair as an untyped Java array that scripts can't index, so ask the registry instead.
  const LM_both = (value, key) => {
    let outputs = LM_crystallizer().getCrystallizationResult(key)
    return [LM_id1122(outputs[0]), LM_id1122(outputs[1])]
  }

  const LM_listMap = (map, inputId, outputIds) => {
    let out = []
    LM_sweep(map.entrySet(), entry => { out.push(inputId(entry.getKey()) + ' -> ' + outputIds(entry.getValue(), entry.getKey()).join(' + ')); return false })
    return out.sort()
  }

  const LM_MACHINES = {
    compressor: {
      mod: 'galacticraftcore',
      apply: () => {
        const LM_Shapeless = Java.loadClass('legacyconnector.v1_7_10.net.minecraftforge.oredict.ShapelessOreRecipe')
        let list = LM_compressorList()
        let state = LM_state()
        let last = state.compressor
        if (last) {
          last.added.forEach(recipe => LM_sweep(list, r => r == recipe))
          last.removed.forEach(recipe => list.add(recipe))
        }
        let now = state.compressor = { added: [], removed: [] }
        let edits = LM_EDITS.compressor
        if (edits.remove.length > 0) {
          LM_sweep(list, recipe => {
            if (!edits.remove.includes(LM_id1710(recipe.getRecipeOutput()))) return false
            now.removed.push(recipe)
            return true
          })
        }
        edits.add.forEach(def => {
          let inputs = def.inputs.map(text => text.startsWith('ore:') ? text.substring(4) : LM_old1710(text))
          let recipe = new LM_Shapeless(LM_old1710(def.output), inputs)
          list.add(recipe)
          now.added.push(recipe)
        })
        return now
      },
      list: () => {
        let out = []
        LM_sweep(LM_compressorList(), recipe => { out.push(LM_id1710(recipe.getRecipeOutput())); return false })
        return out.sort()
      }
    },

    circuitFabricator: {
      mod: 'galacticraftcore',
      apply: () => {
        const LM_Fabricator = Java.loadClass('micdoodle8.mods.galacticraft.api.recipe.CircuitFabricatorRecipes')
        let state = LM_state()
        let last = state.circuitFabricator
        // Only removeRecipe(output) is open. Giving our own output an odd count first makes it match nothing else.
        if (last) last.added.forEach(output => { output.mcc$setCount(63); LM_Fabricator.removeRecipe(output) })
        let now = state.circuitFabricator = { added: [], removed: [] }
        let edits = LM_EDITS.circuitFabricator
        edits.remove.forEach(id => {
          for (let n = 1; n <= 64; n++) LM_Fabricator.removeRecipe(LM_old1710(n + 'x ' + id))
          now.removed.push(id)
        })
        edits.add.forEach(def => {
          if (def.inputs.length != 5) throw new Error('needs exactly 5 inputs: ' + def.output)
          let output = LM_old1710(def.output)
          LM_Fabricator.addRecipe(output, def.inputs.map(LM_old1710))
          now.added.push(output)
        })
        return now
      }
    },

    candyExtractor: {
      mod: 'moreplanet',
      apply: () => LM_editMap('candyExtractor', LM_candy().getExtractingList(), out => [LM_id1710(out)], def => {
        let input = LM_old1710(def.input)
        LM_candy().itemStackToItemStack(input, LM_old1710(def.output), def.xp || 0)
        return input
      }),
      list: () => LM_listMap(LM_candy().getExtractingList(), LM_id1710, out => [LM_id1710(out)])
    },

    transmutator: {
      mod: 'abyssalcraft',
      apply: () => LM_editMap('transmutator', LM_transmutator().getTransmutationList(), out => [LM_id1122(out)], def => {
        let input = LM_old1122(def.input)
        LM_transmutator().transmute(input, LM_old1122(def.output), def.xp || 0)
        return input
      }),
      list: () => LM_listMap(LM_transmutator().getTransmutationList(), LM_id1122, out => [LM_id1122(out)])
    },

    crystallizer: {
      mod: 'abyssalcraft',
      apply: () => LM_editMap('crystallizer', LM_crystallizer().getCrystallizationList(), LM_both, def => {
        let input = LM_old1122(def.input)
        LM_crystallizer().crystallize(input, LM_old1122(def.output), LM_old1122(def.output2), def.xp || 0)
        return input
      }),
      list: () => LM_listMap(LM_crystallizer().getCrystallizationList(), LM_id1122, LM_both)
    }
  }

  // Runs at world load and on every /reload. Each machine is separate: one failing doesn't stop the others.
  ServerEvents.recipes(event => {
    Object.keys(LM_MACHINES).forEach(name => {
      let machine = LM_MACHINES[name]
      if (!Platform.isLoaded(machine.mod)) return
      try {
        let done = machine.apply()
        console.info('[legacy machines] ' + name + ': ' + done.added.length + ' added, ' + done.removed.length + ' removed')
      } catch (e) {
        console.error('[legacy machines] ' + name + ' failed: ' + e)
      }
    })
  })

  // ---- /rr_recipe_ids [namespace] ----

  const LM_writeIds = (source, namespaces) => {
    const LM_JsonParser = Java.loadClass('com.google.gson.JsonParser')
    const LM_BuiltIn = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
    let say = msg => { console.info('[rr_recipe_ids] ' + msg); source.sendSystemMessage(Text.of('[rr_recipe_ids] ' + msg)) }
    let server = source.server
    let access = server.registryAccess()
    let result = { recipes: {}, machines: {} }
    let counts = {}

    server.getRecipeManager().getRecipes().forEach(holder => {
      let id = String(holder.id())
      let ns = id.split(':')[0]
      if (!namespaces.includes(ns)) return
      let recipe = holder.value()
      let type = 'unknown', output = ''
      try { type = String(LM_BuiltIn.RECIPE_SERIALIZER.getKey(recipe.getSerializer())) } catch (e) { }
      try { output = LM_idOf(recipe.getResultItem(access)) } catch (e) { }
      if (!result.recipes[ns]) { result.recipes[ns] = {}; counts[ns] = 0 }
      if (!result.recipes[ns][type]) result.recipes[ns][type] = {}
      result.recipes[ns][type][id] = output
      counts[ns]++
    })
    Object.keys(LM_MACHINES).forEach(name => {
      let machine = LM_MACHINES[name]
      if (!machine.list || !namespaces.includes(machine.mod) || !Platform.isLoaded(machine.mod)) return
      try { result.machines[name] = machine.list() } catch (e) { result.machines[name] = ['failed: ' + e] }
    })

    let file = 'local/kubejs/legacy_recipe_ids' + (namespaces.length == 1 ? '_' + namespaces[0] : '') + '.json'
    JsonIO.write(file, LM_JsonParser.parseString(JSON.stringify(result)))
    let found = Object.keys(counts)
    say(found.length == 0 ? 'no recipes found for ' + namespaces.join(', ') : found.map(ns => ns + ' ' + counts[ns]).join(', '))
    Object.keys(result.machines).forEach(name => say(name + ': ' + result.machines[name].length + ' machine recipes'))
    say('written to ' + file)
    return 1
  }

  ServerEvents.commandRegistry(event => {
    const LM_Commands = event.commands
    const LM_Arguments = event.arguments
    event.register(LM_Commands.literal('rr_recipe_ids')
      .requires(src => src.hasPermission(2))
      .executes(ctx => LM_writeIds(ctx.source, LM_NAMESPACES))
      .then(LM_Commands.argument('namespace', LM_Arguments.WORD.create(event))
        .executes(ctx => LM_writeIds(ctx.source, [String(LM_Arguments.WORD.getResult(ctx, 'namespace'))]))))
  })
})()
