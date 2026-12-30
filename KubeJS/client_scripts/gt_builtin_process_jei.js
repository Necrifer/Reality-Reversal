// JEI information pages for GregTech addon multiblocks whose process is built into the machine, so they have no recipe page.
// Figures are from the code of Apex Additions 0.2.2 and Nexus Addon 0.5.2 plus this pack's config. L = mB.
// Machines that are not registered (turned off in config/gtna.yaml) are skipped.
(function () {
  var BPJ_INTRO = 'This process is built into the machine, so it has no recipe page.'
  var BPJ_BEAM = 'Beams travel up to 128 Beam Pipes in a straight line. The receiving Beam Input Hatch must face the output. A beam that cannot be delivered is lost.'

  var BPJ_PAGES = {
    // ---- Apex Additions: power ----
    'gtapexadditions:antimatter_forge': [
      'Turns Protomatter into Semi-Stable Antimatter, once every second.',
      'Needs: all 16 Antimatter Hatches, Protomatter in a fluid input hatch, and power from energy or laser hatches. It can start with no antimatter.',
      'Output: each hatch gains or loses a random amount, on average a small gain. More stored antimatter means bigger changes. Protomatter used equals the size of the total change.',
      'Power: 10,000,000 EU/t or more to hold antimatter, plus a cost every second. Both rise with the amount stored.',
      'If power or Protomatter runs out, 10% of the antimatter is lost and the machine switches off.',
      'Hatches holding more than the emptiest one lose half the difference every second.',
      'Optional stabilizer fluids, one of each kind at a time, weakest to strongest:',
      '- Lower holding cost: Purified Tengam, Temporal Fluid, Magmatter',
      '- Lower cycle cost: SpaceTime, Spatial Fluid, Eternity',
      '- Bigger changes: Shirabon, Magnetohydrodynamically Constrained Star Matter',
      '- Better average gain: Depleted Naquadah Fuel MkV, Depleted Naquadah Fuel MkVI'
    ],
    'gtapexadditions:antimatter_generator': [
      'Makes EU from Semi-Stable Antimatter and matter. Every 5 seconds it takes ALL fluids in its input hatches.',
      'Use equal amounts of both. With unequal amounts, the EU is multiplied by the smaller amount divided by the larger.',
      'Base EU: 1,000,000,000,000 per L of antimatter. Better matter raises the amount to a power:',
      '- Molten Copper: 1.00',
      '- Molten Superconductor Base UIV: 1.02',
      '- Molten Superconductor Base UMV: 1.03',
      'A missing fluid, the wrong matter, or more than two fluids destroys everything taken and gives no EU.',
      'The EU leaves through dynamo or laser source hatches over the next 5 seconds. What they cannot take is lost.',
      'Needs: 2 fluid input hatches and at least 1 dynamo or laser source hatch. Wireless mode does not work in this pack.'
    ],
    'gtapexadditions:real_annihilation_generator': [
      'WARNING: gives no EU in this pack. It sends power only to the wireless network of GTM Things, which is not installed, and it still burns its fuel.',
      'Every 5 seconds it burns all Antimatter, Antimatter Fuel Rods, Strange Annihilation Fuel Rods and Semi-Stable Antimatter in its inputs.',
      'Use the Shielded Lagrangian Annihilation Matrix to turn antimatter into EU instead.'
    ],
    'gtapexadditions:lightning_spire': [
      'Makes EU from its own lightning. One strike every 12.8 seconds gives 28,000,000 EU per Spire Lightning Rod.',
      'That is about 109,375 EU/t per rod, or 56,000,000 EU/t with the full 512 rods.',
      'Rods go in through an input bus and are not used up. Breaking the controller drops them.',
      'Each strike uses 128 L Cryotheum in total, plus 72 L Molten Iron per rod.',
      'If fluid is missing there is no strike, and nothing is used.',
      'Stores 280,000,000 EU per rod. When full, fluids are still used but the extra EU is lost.',
      'Needs: 1 input bus and 1 dynamo or laser source hatch. Works in any weather and dimension.'
    ],

    // ---- Apex Additions: beamline ----
    'gtapexadditions:linac': [
      'Raises the energy of a beam of charged particles, once every second. The amount of particles stays the same.',
      'Length: 19 to 83 blocks, always odd. Longer gives more energy but less focus.',
      'Coolant every second: 1,000 L per block of length of Liquid Oxygen, Liquid Nitrogen or Liquid Helium. It comes back as gas. Use one kind only. Colder gives better focus.',
      'Power: 1 or 2 energy hatches. One hatch counts as 1 A, two count with all their amps. More power gives more energy.',
      'Input energy above 7,500 keV adds nothing more.',
      'Works with Electrons, Protons, Omega and Alpha particles. Uncharged particles do not work.',
      'Without enough coolant or power, that second\'s beam is lost.',
      BPJ_BEAM
    ],
    'gtapexadditions:synchrotron': [
      'Turns a beam of charged particles into Photons, once every second.',
      'The beam needs a focus of at least 25.',
      'Coolant: 32,000 L every second of Liquid Oxygen, Liquid Nitrogen or Liquid Helium. It comes back as gas.',
      'Power: exactly 4 energy or laser hatches, all with the same voltage and amps.',
      'More power gives more Photons. Tier 2 antenna casings give 2.5 times as many as tier 1. All antenna casings must match.',
      'Photon energy rises with the beam\'s energy, the voltage and the antenna tier.',
      'With too little power there are no Photons. Any failure loses that second\'s beam.',
      BPJ_BEAM
    ],
    'gtapexadditions:beam_mirror': [
      'Changes the direction of a particle beam. Energy, focus and amount stay the same. Uses no power.',
      'The small build turns the beam upwards. The tall build sends it back, four blocks higher.',
      BPJ_BEAM
    ],
    'gtapexadditions:beam_splitter': [
      'Splits one particle beam over four Filtered Beam Output Hatches. Uses no power.',
      'Choose the allowed particles in each hatch\'s screen. The amount is shared equally between the hatches that accept the particle.',
      'If no hatch accepts it, the beam is lost. Alpha particles cannot be chosen, so they cannot pass.',
      BPJ_BEAM
    ],
    'gtapexadditions:beam_stabilizer': [
      'Evens out a particle beam. Stores up to 100,000 particles and sends a fixed amount every second. Uses no power.',
      'Set the amount in its screen, from 1 to 100,000. The default is 100.',
      'Holds one kind of particle at one energy. A different beam that arrives before the store is empty is lost.',
      BPJ_BEAM
    ],

    // ---- Apex Additions: condensate network ----
    'gtapexadditions:bec_containment_field': [
      'Stores entangled condensate for a condensate network. The condensate is made in the Entanglement Apparatus.',
      'Set the field strength in its screen. Each point stores 1 L and costs 1 EU/t.',
      'If it holds more than its strength allows, it loses 10% of each condensate every second.',
      'WARNING: losing power, switching it off or breaking the structure destroys everything stored.',
      'Needs: at least 1 energy or laser hatch and 1 BEC Hatch. Conduits and hatches of one network must have the same colour.'
    ],
    'gtapexadditions:bec_maxwell_gate': [
      'A one-way gate between two condensate networks. The network on the right can use condensate from the left, but not the other way round.',
      'Power: 31,457,280 EU/t while on. Without power the gate is closed.',
      'Its screen has a filter for each kind of condensate. With no filter, everything passes.',
      'Optional: fluids in its input hatches replace the filter.',
      'Needs: a BEC Hatch on both sides and at least 1 energy or laser hatch.'
    ],

    // ---- Apex Additions: other ----
    'gtapexadditions:bottled_chaos_prototype': [
      'The small version of Bottled Chaos. It runs a whole production chain in one machine, with recipes up to UV.',
      'It uses the same credentials, modules and chains. See the Bottled Chaos Routes and Bottled Chaos Packaging pages.',
      'Put a credential in a Credential Hatch to choose the chain. Right-click the controller with a packed Structure Module for every machine in it. Sneak and right-click with an empty hand to take the last one out.',
      'Credential Hatches: 3, or 4 with a ZPM Parallel Hatch and 5 with a UV one.',
      'Energy hatches up to 64 A, no laser hatches. A power shortage only pauses it.'
    ],
    'gtapexadditions:eye_of_harmony_injector': [
      'Feeds Hydrogen and Helium to linked Eyes of Harmony. Once a second it tops up each Eye to what its planet needs.',
      'To link: sneak and right-click the Injector with a Data Stick, then right-click the Eye. You can link any number of Eyes in the same dimension.',
      'Sneak and use a screwdriver on it to clear all links.',
      'The Eye must be loaded and have a planet set.',
      'Needs: at least 1 fluid input hatch. Uses no energy.'
    ],
    'gtapexadditions:space_elevator': [
      'Powers and links Space Elevator modules. The modules do the work and have their own recipe pages.',
      'Once a second it shares its stored energy evenly between its modules. Modules have no energy hatch of their own.',
      'Module limit by motor tier, MK-I to MK-V: 6, 12, 15, 18, 24. With too many modules, all of them stop. All motors must be the same tier.',
      'Motor each module needs:',
      '- Space Assembler Mk-I / II / III: MK-I / III / V',
      '- Space Mining Mk-I / II / III: MK-I / II / III',
      '- Space Pumping Mk-I / II / III: MK-I / II / IV',
      '- Resource Collection: MK-IV. Space Drill: MK-V',
      'A screwdriver switches to the larger build with 24 module places. This needs MK-III motors or better.',
      'The cable must see the sky. Needs at least 1 energy or laser hatch.'
    ],
    'gtapexadditions:laser_meteor_miner': [
      'Mines a mass of blocks high above itself, up to 40 blocks from the centre. It mines anything built there, not only meteors.',
      'Centre for structure tier 1: 61 blocks above the controller and 2 behind it. Tiers 2 and 3: 63 above and 6 behind.',
      'Each cycle, tier 1 mines one block, tier 2 a row and tier 3 a whole layer.',
      'Power: 120 EU/t, 2 seconds per cycle. More power makes it faster.',
      'Fortune: tier 1 uses the pickaxe in its input bus, up to V. Tier 2 has III and tier 3 has IV.',
      'It looks for a target every 10 seconds. It skips unbreakable blocks and blocks with contents. The area must be loaded.',
      'Its own crafting recipe and its meteors need Blood Magic, which is not in this pack.'
    ],
    'gtapexadditions:singularity_data_hub': [
      'A huge store for items and fluids: any number of kinds, up to about 9.22e18 of each.',
      'Connect the controller to an ME network to use it as storage. It also takes in everything from its input buses and hatches once a second.',
      'Power: 98,304 EU/t. It needs an energy hatch, although the structure forms without one.',
      'Without power the contents are locked but safe. Breaking the controller keeps them inside the item.'
    ],
    'gtapexadditions:purification_plant': [
      'Powers the eight water purification units. The units do the work and have the recipe pages for water grades 1 to 8.',
      'Each unit links to the nearest finished plant within 32 blocks. Once a second the plant shares its energy evenly between them.',
      'Units: 1,000 L in, 900 L out, 120 seconds per cycle, up to 64 at once.',
      'A cycle can fail. Then the inputs are used up and no water comes out.',
      'To raise the chance by 15%, add 100 L of the next grade of water for each parallel.',
      'If the plant breaks, its units stop. Needs at least 1 energy or laser hatch.'
    ],
    'gtapexadditions:extreme_entity_crusher': [
      'Makes mob drops without mobs. Put a Spawn Egg in an input bus. It is not used up.',
      'Every 5 seconds it rolls the mob\'s drops. Drops that do not fit are destroyed.',
      'Power: 4 EU/t for each health point, at least 30 EU/t. More power works on more mobs at once, up to 256. Too little power is slower.',
      'A sword with Looting in the input bus raises the drops, up to Looting IV.',
      'Bosses need a Hostile Neural Networks Data Model instead of an egg. The machine expects an older version of that mod, so Data Models may not work here.',
      'Do not put in Rare, Ultra or Infernal Sigils. Infernal mobs are off in this pack, so sigils only raise the cost.',
      'Needs: at least 1 input bus and 1 energy hatch. Laser hatches do not fit.'
    ],
    'gtapexadditions:machine_control_unit': [
      'Makes nothing. Right-click it when built to see and control your team\'s loaded multiblocks.',
      'Switch machines on or off one by one, by type or by group. A machine that is switched off first finishes its current run.',
      'The power page shows a graph of the last hour. Four Overview Screens can join into one display.',
      'Needs no power and no hatches.'
    ],

    // ---- Nexus Addon: steam ----
    'gtna:large_steam_storage_tank': [
      'Stores 120,000,000 L of plain Steam. Denser steams do not fit.',
      'Steam goes in and out through Steel Tank Valves, at most 2. A valve that faces down outputs by itself.'
    ],
    'gtna:large_steam_solar_boiler': [
      'Boils Water into Steam with sunlight. Uses no fuel and no EU.',
      'Each run, every Solar Boiling Cell in sunlight makes 4,000 L Steam from 25 L Water. A run takes 1 second.',
      'Works only by day and without rain. Every cell needs open sky directly above it. Shaded cells do not count.',
      'Smallest field: 3 x 3 cells, 36,000 L Steam each run. Largest: 127 x 125 cells, 63,500,000 L.',
      'Without enough Water for all cells it does not run. Steam that does not fit in the output hatch is lost.'
    ],
    'gtna:thermal_power_pump': [
      'Turns Steam into the same amount of Water, once every second. Uses no EU.',
      'The biome sets the most it can turn each second:',
      '- Ocean, beach, river: 256,000 L',
      '- Swamp and other wet biomes: 204,800 L',
      '- Jungle: 89,600 L',
      '- Snowy: 76,800 L',
      '- Plains, forest: 64,000 L',
      '- Cold: 44,800 L. Sandy: 43,520 L',
      '- Any other: 25,600 L. Does not work in the Nether.',
      'Rain or snow gives 1.5 times as much. The screen says per tick, but the figures are per second.',
      'If the output hatch is full, the Steam is still used and the Water is lost.'
    ],

    // ---- Nexus Addon: ME network ----
    'gtna:nexus_molecular_forge': [
      'Does autocrafting for an ME network, with all waiting crafts in one batch.',
      'Put encoded crafting, stonecutting or smithing patterns in Nexus Craft Pattern Hatches, 72 in each. Processing patterns do not work.',
      'The hatches must be on a powered ME network. Start crafts from an ME terminal as usual.',
      'Power: 1 EU for each item made. A batch no larger than the energy hatch voltage takes 1 tick.',
      'The export bus must lead back into the ME network, for example an ME output bus.',
      'WARNING: if the export bus is full or energy is short when a batch starts, the whole batch is lost. Changing a pattern deletes its waiting results.'
    ],
    'gtna:nexus_me_hypercore': [
      'One shared crafting CPU for an ME network. It runs any number of jobs at once while it has storage left.',
      'Needs exactly 1 Crafting CPU Interface on the ME network. It has 320 module places.',
      'Storage and co-processors for each module:',
      '- Crafting Unit: 4 MiB, 64',
      '- T1 Matrix Crafting Module: 256 MiB, 64',
      '- T2: 1 GiB, 4,096',
      '- T3: 4 GiB, 262,144',
      '- T4: 16 GiB, 16,777,216',
      '- T5: 64 GiB, 16,777,216',
      'With all 320 places T4 or T5, storage has no limit.',
      'All jobs together do at most 2,048 crafting steps per tick. It slows down when the network\'s stored power falls below 50%.'
    ],
    'gtna:me_storage': [
      'One large storage for an ME network, with no limit on the number of kinds. Uses no energy hatch.',
      'Needs exactly 1 access hatch: ME Storage Access Hatch, ME Big Storage Access Hatch or ME IO Port Hatch.',
      'The core has 1 to 128 sections with 6 Matrix Storage Modules each.',
      'Storage for each module, T1 to T5: 256 MiB, 1 GiB, 4 GiB, 16 GiB, 64 GiB.',
      'No limit: at least 15 T5 modules (or the same size in others) and 64 Infinite Cell Components in the controller.',
      'WARNING: the contents are saved in the access hatch. Do not break it while the storage holds anything.'
    ],

    // ---- Nexus Addon: Forge of the Gods ----
    'gtna:forge_of_gods': [
      'Powers Godforge modules. The modules do the work: smelting, molten metals, plasma and exotic matter.',
      'To start: Blocks of Neutronium in the input bus, 30 at fuel factor 1 and about 311 at factor 5. Until it starts, it takes every such block in the bus.',
      'Then it needs one fuel, chosen in its screen. At fuel factor 1, each second:',
      '- Dimensionally Transcendent Residue: 345 L',
      '- Raw Star Matter: about 2.2 L',
      '- Magnetohydrodynamically Constrained Star Matter: 1 L every 5 seconds',
      'Without fuel the battery drains. When empty, the forge goes out and needs Neutronium again.',
      'Modules: up to 8, and 12 or 16 with upgrades. With more than allowed, none of them connect.',
      'Modules take EU from the owner\'s wireless Nexus energy network, not from energy hatches.',
      'Upgrades cost Graviton Shards, earned by milestones: EU used, recipes run, fuel used and different modules.',
      'Needs: exactly 1 item input bus, 1 item output bus and 1 fluid input hatch.'
    ],
    'gtna:godforge_exotic_module': [
      'Makes Quark Gluon Plasma, or Magmatter in its second mode. Must sit in a module place of a Forge of the Gods.',
      'Needs the upgrade Quark-Gluon Plasma Isolation Unit. Magmatter needs Effortless Existence. Switch mode with a screwdriver or in the screen.',
      'It first puts hint dusts and fluids into its outputs, then waits for matching fluids in its input hatches.',
      'Quark Gluon Plasma, 7 hints: for each piece of dust, return 1,296 L of its plasma. For each L of fluid, return 1,000 L of its plasma.',
      'Magmatter, 3 hints: return the same amounts of Temporal Fluid and Spatial Fluid. Add 144 L of the dust\'s plasma for each L that the Spatial Fluid is more than the Temporal Fluid.',
      'The input hatches must hold exactly these amounts. Too much also blocks it.',
      'Each run without upgrades: 25,769,803,776,000 EU at once from the wireless Nexus network, 10 seconds.',
      'Output without upgrades: 64,000 L Quark Gluon Plasma or 36,864 L Magmatter. What does not fit is lost.',
      'You can ask for new hints in its screen once every 60 seconds.'
    ]
  }

  RecipeViewerEvents.addInformation('item', function (event) {
    var added = 0
    Object.keys(BPJ_PAGES).forEach(function (id) {
      if (!Item.exists(id)) return
      var lines = []
      ;[BPJ_INTRO].concat(BPJ_PAGES[id]).forEach(function (line, i, all) {
        // An empty line between paragraphs, but not inside a list.
        if (i > 0 && !(line.charAt(0) === '-' && all[i - 1].charAt(0) === '-')) lines.push(Text.of(''))
        lines.push(Text.of(line))
      })
      event.add(id, lines)
      added++
    })
    console.info('[gt_builtin_process_jei] ' + added + ' of ' + Object.keys(BPJ_PAGES).length + ' machine pages added')
  })
})()
