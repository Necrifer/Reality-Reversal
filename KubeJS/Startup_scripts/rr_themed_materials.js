// Reality Reversal themed materials: Divine, Fantasy, Sci-Fi, Otherworldly, Corrupted and Broken metals.
// Registered through the pack's native GregTech adapter (see gregtech_materials.js). Full restart required after editing.
//
// How to read an entry:
//   name       - registry name; items become gtceu:<name>_ingot, gtceu:<name>_plate and so on
//   set        - which animated look it uses (textures live in kubejs/assets/gtceu/textures/*/material_sets/<set>)
//   color      - main tint, secondary - the tint of the animated energy running through the metal
//   blast      - [Electric Blast Furnace temperature, gas tier]; liquid - temperature of the molten fluid
//   ore        - [ore multiplier, byproduct multiplier, glows in the dark]
//   KIT        - the extra parts every metal gets (plate, rod, gear); ingot, nugget, block, dusts and the
//                molten fluid come with every ingot material automatically
//   plasma/gas - extra fluid forms
// Display names are in kubejs/assets/realityreversal/lang/en_us.json (material.gtceu.<name>).
// No ore veins are placed by this file; the ores only exist as blocks until a vein or void-miner entry uses them.
;(function () {
  // The looks: nine per theme, each used by at most five metals. They are "root" icon sets, so every shape they need is supplied by this pack
  // (models come from client_scripts/rr_themed_icon_models.js).
  var SETS = {"rr_divine": "BRIGHT", "rr_arcane": "SHINY", "rr_scifi": "METALLIC", "rr_void": "SHINY", "rr_corrupt": "METALLIC", "rr_glitch": "METALLIC", "rr_divine_2": "BRIGHT", "rr_divine_3": "BRIGHT", "rr_divine_4": "BRIGHT", "rr_divine_5": "BRIGHT", "rr_divine_6": "BRIGHT", "rr_divine_7": "BRIGHT", "rr_divine_8": "BRIGHT", "rr_divine_9": "BRIGHT", "rr_arcane_2": "SHINY", "rr_arcane_3": "SHINY", "rr_arcane_4": "SHINY", "rr_arcane_5": "SHINY", "rr_arcane_6": "SHINY", "rr_arcane_7": "SHINY", "rr_arcane_8": "SHINY", "rr_arcane_9": "SHINY", "rr_scifi_2": "METALLIC", "rr_scifi_3": "METALLIC", "rr_scifi_4": "METALLIC", "rr_scifi_5": "METALLIC", "rr_scifi_6": "METALLIC", "rr_scifi_7": "METALLIC", "rr_scifi_8": "METALLIC", "rr_scifi_9": "METALLIC", "rr_void_2": "SHINY", "rr_void_3": "SHINY", "rr_void_4": "SHINY", "rr_void_5": "SHINY", "rr_void_6": "SHINY", "rr_void_7": "SHINY", "rr_void_8": "SHINY", "rr_void_9": "SHINY", "rr_corrupt_2": "METALLIC", "rr_corrupt_3": "METALLIC", "rr_corrupt_4": "METALLIC", "rr_corrupt_5": "METALLIC", "rr_corrupt_6": "METALLIC", "rr_corrupt_7": "METALLIC", "rr_corrupt_8": "METALLIC", "rr_corrupt_9": "METALLIC", "rr_glitch_2": "METALLIC", "rr_glitch_3": "METALLIC", "rr_glitch_4": "METALLIC", "rr_glitch_5": "METALLIC", "rr_glitch_6": "METALLIC", "rr_glitch_7": "METALLIC", "rr_glitch_8": "METALLIC", "rr_glitch_9": "METALLIC"};
  var KIT = ["GENERATE_PLATE", "GENERATE_ROD", "GENERATE_GEAR"];
  var materials = [
    // ---- Divine (rr_divine)
    { name: "seraphium", set: "rr_divine", color: 0xFFE9A8, secondary: 0xFFFFFF, blast: [9000, "highest"], liquid: 9000, formula: "Sph", ore: [1, 1, true], plasma: true },
    { name: "empyrean_gold", set: "rr_divine", color: 0xFFC83D, secondary: 0xFFF6D0, blast: [5400, "high"], liquid: 5400, formula: "Au*", ore: [1, 1, false] },
    { name: "hallowed_silver", set: "rr_divine", color: 0xE8F1F7, secondary: 0xFFE9A8, blast: [3600, "mid"], liquid: 3600, formula: "Ag*", ore: [1, 1, false] },
    { name: "aureolite", set: "rr_divine", color: 0xFFF2C2, secondary: 0xFF9E3D, blast: [4500, "mid"], liquid: 4500, formula: "Aur", ore: [1, 1, true] },
    { name: "testament_steel", set: "rr_divine", color: 0xD9D2C0, secondary: 0xE0A82E, blast: [2700, "low"], liquid: 2700, formula: "Fe*Ts", ore: [1, 1, false] },
    // ---- Divine (rr_divine_2)
    { name: "dawnforged_alloy", set: "rr_divine_2", color: 0xFF9E6B, secondary: 0xFFE27A, blast: [7200, "higher"], liquid: 7200, formula: "Dw", plasma: true, ore: [1, 1, false] },
    { name: "thronium", set: "rr_divine_2", color: 0xFFFFFF, secondary: 0x7FE8FF, blast: [10800, "highest"], liquid: 10800, formula: "Th*", plasma: true, gas: true, ore: [1, 1, false] },
    { name: "archonite", set: "rr_divine_2", color: 0xF79AB8, secondary: 0xFAFFB0, blast: [1800, "low"], liquid: 1800, formula: "Arc", ore: [1, 1, false] },
    { name: "cherubium", set: "rr_divine_2", color: 0xEADFD4, secondary: 0x92AAFF, blast: [10800, "highest"], liquid: 10800, formula: "Che", ore: [1, 1, true] },
    { name: "sanctum_steel", set: "rr_divine_2", color: 0x6EC1F4, secondary: 0xFFADB3, blast: [10600, "highest"], liquid: 10600, formula: "Ss", plasma: true, ore: [1, 1, false] },
    // ---- Divine (rr_divine_3)
    { name: "paradisium", set: "rr_divine_3", color: 0xF2EDD4, secondary: 0xFFFDEA, blast: [10300, "highest"], liquid: 10300, formula: "Par", ore: [1, 1, false] },
    { name: "benedictine_silver", set: "rr_divine_3", color: 0xEA85AF, secondary: 0x93C4FF, blast: [10100, "highest"], liquid: 10100, formula: "Bs", ore: [1, 1, false] },
    { name: "lumenite", set: "rr_divine_3", color: 0xE8AA3A, secondary: 0xFFA9B2, blast: [9800, "highest"], liquid: 9800, formula: "Lum", ore: [1, 1, false] },
    { name: "gloriam", set: "rr_divine_3", color: 0xF1E7D8, secondary: 0xFFF6B2, blast: [9600, "highest"], liquid: 9600, formula: "Glo", ore: [1, 1, false] },
    { name: "exaltium", set: "rr_divine_3", color: 0x84BEFD, secondary: 0xFFC6BB, blast: [9300, "highest"], liquid: 9300, formula: "Exa", ore: [1, 1, false] },
    // ---- Divine (rr_divine_4)
    { name: "psalmsteel", set: "rr_divine_4", color: 0xE7838C, secondary: 0xFFF55D, blast: [9100, "highest"], liquid: 9100, formula: "Psa", plasma: true, ore: [1, 1, false] },
    { name: "halcyon_gold", set: "rr_divine_4", color: 0xE7A6B3, secondary: 0xFFEE7B, blast: [8900, "highest"], liquid: 8900, formula: "Hg", ore: [1, 1, true] },
    { name: "covenant_bronze", set: "rr_divine_4", color: 0xEBDCBF, secondary: 0xF8FFA2, blast: [8600, "highest"], liquid: 8600, formula: "Cb", ore: [1, 1, false] },
    { name: "angelus_alloy", set: "rr_divine_4", color: 0xE5D3BD, secondary: 0xF7FF6E, blast: [8400, "highest"], liquid: 8400, formula: "Aa", ore: [1, 1, false] },
    { name: "rapturite", set: "rr_divine_4", color: 0xEFDFCB, secondary: 0xFFFB82, blast: [8100, "highest"], liquid: 8100, formula: "Rap", ore: [1, 1, false] },
    // ---- Divine (rr_divine_5)
    { name: "celestine_steel", set: "rr_divine_5", color: 0xF8E2CC, secondary: 0xFFB4AC, blast: [7900, "highest"], liquid: 7900, formula: "Cs", ore: [1, 1, false] },
    { name: "ophanium", set: "rr_divine_5", color: 0x98D2FB, secondary: 0xC6DCFF, blast: [7600, "highest"], liquid: 7600, formula: "Oph", plasma: true, ore: [1, 1, false] },
    { name: "dominion_gold", set: "rr_divine_5", color: 0xFED36C, secondary: 0xFFC7C5, blast: [7400, "high"], liquid: 7400, formula: "Dg", ore: [1, 1, false] },
    { name: "virtuesteel", set: "rr_divine_5", color: 0xF9B735, secondary: 0xFFF6E2, blast: [7200, "high"], liquid: 7200, formula: "Vir", ore: [1, 1, false] },
    { name: "principality_silver", set: "rr_divine_5", color: 0xFBA4B6, secondary: 0xF9FFB0, blast: [6900, "high"], liquid: 6900, formula: "Ps", ore: [1, 1, true] },
    // ---- Divine (rr_divine_6)
    { name: "elysian_brass", set: "rr_divine_6", color: 0xE5BB78, secondary: 0xA7D2FF, blast: [6700, "high"], liquid: 6700, formula: "Eb", ore: [1, 1, false] },
    { name: "reverie_platinum", set: "rr_divine_6", color: 0xEFDC93, secondary: 0xFFBAC5, blast: [6400, "high"], liquid: 6400, formula: "Rp", ore: [1, 1, false] },
    { name: "graceforged_iron", set: "rr_divine_6", color: 0xE781A8, secondary: 0xA7C0FF, blast: [6200, "high"], liquid: 6200, formula: "Gi", plasma: true, ore: [1, 1, false] },
    { name: "hosanna_alloy", set: "rr_divine_6", color: 0xF387A6, secondary: 0xCBE0FF, blast: [5900, "high"], liquid: 5900, formula: "Ha", ore: [1, 1, false] },
    { name: "sacrament_silver", set: "rr_divine_6", color: 0xFCDC3F, secondary: 0xFFBCBA, blast: [5700, "high"], liquid: 5700, formula: "Sc", ore: [1, 1, false] },
    // ---- Divine (rr_divine_7)
    { name: "miracle_steel", set: "rr_divine_7", color: 0xF4A0B4, secondary: 0xFFD9D1, blast: [5400, "high"], liquid: 5400, formula: "Ms", ore: [1, 1, false] },
    { name: "epiphanium", set: "rr_divine_7", color: 0xF9B1C3, secondary: 0xFFFAEB, blast: [5200, "high"], liquid: 5200, formula: "Epi", ore: [1, 1, false] },
    { name: "zenithal_gold", set: "rr_divine_7", color: 0xE8AEC0, secondary: 0xF7FF83, blast: [5000, "mid"], liquid: 5000, formula: "Zg", ore: [1, 1, true] },
    { name: "morningstar_alloy", set: "rr_divine_7", color: 0xFAE5C9, secondary: 0xCBDFFF, blast: [4700, "mid"], liquid: 4700, formula: "Ma", plasma: true, ore: [1, 1, false] },
    { name: "radiant_electrum", set: "rr_divine_7", color: 0xFDB3BF, secondary: 0xFFFCA3, blast: [4500, "mid"], liquid: 4500, formula: "Re", ore: [1, 1, false] },
    // ---- Divine (rr_divine_8)
    { name: "consecrated_copper", set: "rr_divine_8", color: 0xF7F1E8, secondary: 0x9CACFF, blast: [4200, "mid"], liquid: 4200, formula: "Cc", ore: [1, 1, false] },
    { name: "pilgrim_iron", set: "rr_divine_8", color: 0xE6CC57, secondary: 0xFFA7AB, blast: [4000, "mid"], liquid: 4000, formula: "Pi", ore: [1, 1, false] },
    { name: "martyr_steel", set: "rr_divine_8", color: 0xE8A7C2, secondary: 0xFFF1A0, blast: [3700, "mid"], liquid: 3700, formula: "Mr", ore: [1, 1, false] },
    { name: "vesper_silver", set: "rr_divine_8", color: 0x80BEED, secondary: 0xF7FF82, blast: [3500, "mid"], liquid: 3500, formula: "Vs", ore: [1, 1, false] },
    { name: "canticle_bronze", set: "rr_divine_8", color: 0xAFE2FD, secondary: 0xFFC6BF, blast: [3300, "mid"], liquid: 3300, formula: "Cn", plasma: true, ore: [1, 1, false] },
    // ---- Divine (rr_divine_9)
    { name: "apotheon", set: "rr_divine_9", color: 0xFDBFD4, secondary: 0xFFD5D6, blast: [3000, "low"], liquid: 3000, formula: "Apo", ore: [1, 1, true] },
    { name: "trinitas_alloy", set: "rr_divine_9", color: 0xEC8396, secondary: 0xFFFBF1, blast: [2800, "low"], liquid: 2800, formula: "Ta", ore: [1, 1, false] },
    { name: "solemnium", set: "rr_divine_9", color: 0x74B1FC, secondary: 0xFEFFE6, blast: [2500, "low"], liquid: 2500, formula: "Sol", ore: [1, 1, false] },
    { name: "litany_steel", set: "rr_divine_9", color: 0xFEF7E3, secondary: 0xAFC4FF, blast: [2300, "low"], liquid: 2300, formula: "Ls", ore: [1, 1, false] },
    { name: "firmament_alloy", set: "rr_divine_9", color: 0xFAF4E4, secondary: 0xB5D4FF, blast: [2000, "low"], liquid: 2000, formula: "Fa", ore: [1, 1, false] },
    // ---- Fantasy (rr_arcane)
    { name: "runegold", set: "rr_arcane", color: 0xC9962B, secondary: 0x36E0D0, blast: [2200, "low"], liquid: 2200, formula: "Rg", ore: [1, 1, false] },
    { name: "leysilver", set: "rr_arcane", color: 0x9FB7D9, secondary: 0x8C6BFF, blast: [3000, "mid"], liquid: 3000, formula: "Ly", ore: [1, 1, false] },
    { name: "wyrmscale_bronze", set: "rr_arcane", color: 0x8A3B1E, secondary: 0xFF8A2A, blast: [2500, "low"], liquid: 2500, formula: "Wy3Cu", ore: [1, 1, false] },
    { name: "faesteel", set: "rr_arcane", color: 0xF2A7E6, secondary: 0x7CFFE6, blast: [3900, "mid"], liquid: 3900, formula: "Fae", gas: true, ore: [1, 1, false] },
    { name: "spellforged_steel", set: "rr_arcane", color: 0x4B3FA8, secondary: 0x6FF2E0, blast: [4500, "high"], liquid: 4500, formula: "Fe*Sp", ore: [1, 1, false] },
    // ---- Fantasy (rr_arcane_2)
    { name: "verdite", set: "rr_arcane_2", color: 0x2E7D4F, secondary: 0xB6FF7A, blast: [2000, "low"], liquid: 2000, formula: "Vd", ore: [1, 1, false] },
    { name: "sorcerite", set: "rr_arcane_2", color: 0x7A2FB8, secondary: 0xFF7AE0, blast: [6000, "higher"], liquid: 6000, formula: "Sc*", ore: [1, 1, true], plasma: true },
    { name: "elderwood_bronze", set: "rr_arcane_2", color: 0xEBBB3B, secondary: 0xFBFF81, blast: [1800, "low"], liquid: 1800, formula: "Ed", ore: [1, 1, false] },
    { name: "dragonbone_steel", set: "rr_arcane_2", color: 0x9B5BBA, secondary: 0x8496F5, blast: [10800, "highest"], liquid: 10800, formula: "Ds", ore: [1, 1, true] },
    { name: "witchsilver", set: "rr_arcane_2", color: 0xE7B44F, secondary: 0x84FFF1, blast: [10600, "highest"], liquid: 10600, formula: "Wit", plasma: true, ore: [1, 1, false] },
    // ---- Fantasy (rr_arcane_3)
    { name: "stormcalled_iron", set: "rr_arcane_3", color: 0xE1C432, secondary: 0xE68EFF, blast: [10300, "highest"], liquid: 10300, formula: "Si", ore: [1, 1, false] },
    { name: "feywild_copper", set: "rr_arcane_3", color: 0xE7C858, secondary: 0x6CFF93, blast: [10100, "highest"], liquid: 10100, formula: "Fc", ore: [1, 1, false] },
    { name: "druidic_brass", set: "rr_arcane_3", color: 0xEB54B4, secondary: 0xFF97C2, blast: [9800, "highest"], liquid: 9800, formula: "Db", ore: [1, 1, false] },
    { name: "enchanter_gold", set: "rr_arcane_3", color: 0x5474B9, secondary: 0xFFA5E0, blast: [9600, "highest"], liquid: 9600, formula: "Eg", ore: [1, 1, false] },
    { name: "griffon_steel", set: "rr_arcane_3", color: 0x5165D1, secondary: 0x636FFF, blast: [9300, "highest"], liquid: 9300, formula: "Gs", ore: [1, 1, false] },
    // ---- Fantasy (rr_arcane_4)
    { name: "phoenix_alloy", set: "rr_arcane_4", color: 0x3748CA, secondary: 0x706AFF, blast: [9100, "highest"], liquid: 9100, formula: "Pa", plasma: true, ore: [1, 1, false] },
    { name: "basilisk_bronze", set: "rr_arcane_4", color: 0xE47BD8, secondary: 0xFF9EDC, blast: [8900, "highest"], liquid: 8900, formula: "Bb", ore: [1, 1, true] },
    { name: "manticore_iron", set: "rr_arcane_4", color: 0x2D40C1, secondary: 0xDD86FF, blast: [8600, "highest"], liquid: 8600, formula: "Mi", ore: [1, 1, false] },
    { name: "unicorn_silver", set: "rr_arcane_4", color: 0xD0AB44, secondary: 0xA093FF, blast: [8400, "highest"], liquid: 8400, formula: "Us", ore: [1, 1, false] },
    { name: "hexsteel", set: "rr_arcane_4", color: 0x9059DF, secondary: 0x60FFEF, blast: [8100, "highest"], liquid: 8100, formula: "Hex", ore: [1, 1, false] },
    // ---- Fantasy (rr_arcane_5)
    { name: "wardmetal", set: "rr_arcane_5", color: 0x5D6DE7, secondary: 0x6B81FF, blast: [7900, "highest"], liquid: 7900, formula: "War", ore: [1, 1, false] },
    { name: "glamour_gold", set: "rr_arcane_5", color: 0xEB4ABF, secondary: 0x7164FF, blast: [7600, "highest"], liquid: 7600, formula: "Gg", plasma: true, ore: [1, 1, false] },
    { name: "thaumic_steel", set: "rr_arcane_5", color: 0x42D9D0, secondary: 0x6FFDFF, blast: [7400, "high"], liquid: 7400, formula: "Ts", ore: [1, 1, false] },
    { name: "oathbound_iron", set: "rr_arcane_5", color: 0xE6BE46, secondary: 0x78FF95, blast: [7200, "high"], liquid: 7200, formula: "Oi", ore: [1, 1, false] },
    { name: "bardic_brass", set: "rr_arcane_5", color: 0x31BF91, secondary: 0x8DF9ED, blast: [6900, "high"], liquid: 6900, formula: "Br", ore: [1, 1, true] },
    // ---- Fantasy (rr_arcane_6)
    { name: "alchemist_electrum", set: "rr_arcane_6", color: 0x6CDDB8, secondary: 0xFFF05F, blast: [6700, "high"], liquid: 6700, formula: "Ae", ore: [1, 1, false] },
    { name: "conjurite", set: "rr_arcane_6", color: 0x47C653, secondary: 0xFF73AE, blast: [6400, "high"], liquid: 6400, formula: "Con", ore: [1, 1, false] },
    { name: "evokite", set: "rr_arcane_6", color: 0xDEAC2E, secondary: 0xFFF167, blast: [6200, "high"], liquid: 6200, formula: "Evo", plasma: true, ore: [1, 1, false] },
    { name: "abjurium", set: "rr_arcane_6", color: 0x55B8B7, secondary: 0x5AF9EF, blast: [5900, "high"], liquid: 5900, formula: "Abj", ore: [1, 1, false] },
    { name: "auguryte", set: "rr_arcane_6", color: 0x2C56CE, secondary: 0x81F2FF, blast: [5700, "high"], liquid: 5700, formula: "Aug", ore: [1, 1, false] },
    // ---- Fantasy (rr_arcane_7)
    { name: "illusium", set: "rr_arcane_7", color: 0x4C65F0, secondary: 0x7FF5FF, blast: [5400, "high"], liquid: 5400, formula: "Ill", ore: [1, 1, false] },
    { name: "transmutite", set: "rr_arcane_7", color: 0x35AC2E, secondary: 0xF5FF60, blast: [5200, "high"], liquid: 5200, formula: "Tra", ore: [1, 1, false] },
    { name: "elemental_bronze", set: "rr_arcane_7", color: 0x59C4B1, secondary: 0x948AFF, blast: [5000, "mid"], liquid: 5000, formula: "Ee", ore: [1, 1, true] },
    { name: "kraken_steel", set: "rr_arcane_7", color: 0x3A53E3, secondary: 0xFF7AAC, blast: [4700, "mid"], liquid: 4700, formula: "Ks", plasma: true, ore: [1, 1, false] },
    { name: "hydra_alloy", set: "rr_arcane_7", color: 0x823FCA, secondary: 0x8FFCA8, blast: [4500, "mid"], liquid: 4500, formula: "Hd", ore: [1, 1, false] },
    // ---- Fantasy (rr_arcane_8)
    { name: "chimera_alloy", set: "rr_arcane_8", color: 0x6FCC54, secondary: 0xFFFC79, blast: [4200, "mid"], liquid: 4200, formula: "Ca", ore: [1, 1, false] },
    { name: "sylvan_silver", set: "rr_arcane_8", color: 0x712FCF, secondary: 0xCD7BFF, blast: [4000, "mid"], liquid: 4000, formula: "Sl", ore: [1, 1, false] },
    { name: "dwarven_steel", set: "rr_arcane_8", color: 0x54B7B3, secondary: 0xDC8BFF, blast: [3700, "mid"], liquid: 3700, formula: "Da", ore: [1, 1, false] },
    { name: "elven_silver", set: "rr_arcane_8", color: 0xD670AE, secondary: 0xFF8FC0, blast: [3500, "mid"], liquid: 3500, formula: "Es", ore: [1, 1, false] },
    { name: "giantforged_iron", set: "rr_arcane_8", color: 0x48DBBE, secondary: 0x80FFB2, blast: [3300, "mid"], liquid: 3300, formula: "Ga", plasma: true, ore: [1, 1, false] },
    // ---- Fantasy (rr_arcane_9)
    { name: "titanbone_alloy", set: "rr_arcane_9", color: 0xA349C1, secondary: 0x67E0FF, blast: [3000, "low"], liquid: 3000, formula: "Tt", ore: [1, 1, true] },
    { name: "wispsteel", set: "rr_arcane_9", color: 0x5D8BD7, secondary: 0x8E93FF, blast: [2800, "low"], liquid: 2800, formula: "Wis", ore: [1, 1, false] },
    { name: "crystalforged_gold", set: "rr_arcane_9", color: 0x6CC856, secondary: 0xFBFF68, blast: [2500, "low"], liquid: 2500, formula: "Cg", ore: [1, 1, false] },
    { name: "arcanum_alloy", set: "rr_arcane_9", color: 0xCE64EE, secondary: 0x6E68F8, blast: [2300, "low"], liquid: 2300, formula: "Ac", ore: [1, 1, false] },
    { name: "starcaller_platinum", set: "rr_arcane_9", color: 0x56C74C, secondary: 0xFFA2C4, blast: [2000, "low"], liquid: 2000, formula: "Sp", ore: [1, 1, false] },
    // ---- Sci-Fi (rr_scifi)
    { name: "quantium", set: "rr_scifi", color: 0x3A4658, secondary: 0x35E0FF, blast: [9600, "highest"], liquid: 9600, formula: "Qn", plasma: true, ore: [1, 1, false] },
    { name: "tachyonite", set: "rr_scifi", color: 0x1B6FA8, secondary: 0xB8F4FF, blast: [7200, "higher"], liquid: 7200, formula: "Tq", ore: [1, 1, true] },
    { name: "graviton_alloy", set: "rr_scifi", color: 0x4B4F5E, secondary: 0xB06BFF, blast: [8400, "higher"], liquid: 8400, formula: "Gv2Qn", ore: [1, 1, false] },
    { name: "positronic_steel", set: "rr_scifi", color: 0x8FA3B5, secondary: 0xFF4FD8, blast: [5400, "high"], liquid: 5400, formula: "Fe*e+", ore: [1, 1, false] },
    { name: "hyperlattice", set: "rr_scifi", color: 0x1C1F24, secondary: 0x39FF9E, blast: [4500, "mid"], liquid: 4500, formula: "C*", ore: [1, 1, false] },
    // ---- Sci-Fi (rr_scifi_2)
    { name: "dysonite", set: "rr_scifi_2", color: 0xFFB347, secondary: 0xFFF2B0, blast: [10000, "highest"], liquid: 10000, formula: "Dy*", ore: [1, 1, true], plasma: true },
    { name: "chronosteel", set: "rr_scifi_2", color: 0x5E7A8C, secondary: 0xFFD45A, blast: [6300, "high"], liquid: 6300, formula: "Fe*Ch", ore: [1, 1, false] },
    { name: "neutrino_steel", set: "rr_scifi_2", color: 0xE04EBC, secondary: 0x79FFD2, blast: [1800, "low"], liquid: 1800, formula: "Ns", ore: [1, 1, false] },
    { name: "photonic_alloy", set: "rr_scifi_2", color: 0xF438C7, secondary: 0xC7C9F8, blast: [10800, "highest"], liquid: 10800, formula: "Po", ore: [1, 1, true] },
    { name: "fermionite", set: "rr_scifi_2", color: 0xEA9438, secondary: 0xB4BEDD, blast: [10600, "highest"], liquid: 10600, formula: "Fer", plasma: true, ore: [1, 1, false] },
    // ---- Sci-Fi (rr_scifi_3)
    { name: "bosonium", set: "rr_scifi_3", color: 0x9EADC8, secondary: 0x83CCFF, blast: [10300, "highest"], liquid: 10300, formula: "Bos", ore: [1, 1, false] },
    { name: "quark_alloy", set: "rr_scifi_3", color: 0x8398B6, secondary: 0xFF74BD, blast: [10100, "highest"], liquid: 10100, formula: "Qa", ore: [1, 1, false] },
    { name: "gluonite", set: "rr_scifi_3", color: 0x70869B, secondary: 0x6BD4FF, blast: [9800, "highest"], liquid: 9800, formula: "Glu", ore: [1, 1, false] },
    { name: "muon_steel", set: "rr_scifi_3", color: 0x44EA79, secondary: 0x54D7FF, blast: [9600, "highest"], liquid: 9600, formula: "Mo", ore: [1, 1, false] },
    { name: "plasmaforged_alloy", set: "rr_scifi_3", color: 0x919AB8, secondary: 0xFF84C6, blast: [9300, "highest"], liquid: 9300, formula: "Pm", ore: [1, 1, false] },
    // ---- Sci-Fi (rr_scifi_4)
    { name: "cryo_alloy", set: "rr_scifi_4", color: 0xB3BACE, secondary: 0xFFC255, blast: [9100, "highest"], liquid: 9100, formula: "Cy", plasma: true, ore: [1, 1, false] },
    { name: "fusionite", set: "rr_scifi_4", color: 0x56E396, secondary: 0x73FFC6, blast: [8900, "highest"], liquid: 8900, formula: "Fus", ore: [1, 1, true] },
    { name: "warpsteel", set: "rr_scifi_4", color: 0x58C7DD, secondary: 0xD0D5F7, blast: [8600, "highest"], liquid: 8600, formula: "Wr", ore: [1, 1, false] },
    { name: "ionite", set: "rr_scifi_4", color: 0xFD42C9, secondary: 0xC4C8F5, blast: [8400, "highest"], liquid: 8400, formula: "Ion", ore: [1, 1, false] },
    { name: "nanocarbide", set: "rr_scifi_4", color: 0xE346C8, secondary: 0xCDD7FF, blast: [8100, "highest"], liquid: 8100, formula: "Nan", ore: [1, 1, false] },
    // ---- Sci-Fi (rr_scifi_5)
    { name: "monopole_alloy", set: "rr_scifi_5", color: 0xDE832E, secondary: 0x75FFDE, blast: [7900, "highest"], liquid: 7900, formula: "Mn", ore: [1, 1, false] },
    { name: "singularity_steel", set: "rr_scifi_5", color: 0x7284A0, secondary: 0x8BC3FF, blast: [7600, "highest"], liquid: 7600, formula: "Sn", plasma: true, ore: [1, 1, false] },
    { name: "darkmatter_alloy", set: "rr_scifi_5", color: 0x46E585, secondary: 0x77FFD7, blast: [7400, "high"], liquid: 7400, formula: "Dr", ore: [1, 1, false] },
    { name: "antiproton_steel", set: "rr_scifi_5", color: 0xABB9C7, secondary: 0xFFC464, blast: [7200, "high"], liquid: 7200, formula: "As", ore: [1, 1, false] },
    { name: "superconductite", set: "rr_scifi_5", color: 0x51CF75, secondary: 0x70FFDA, blast: [6900, "high"], liquid: 6900, formula: "Sup", ore: [1, 1, true] },
    // ---- Sci-Fi (rr_scifi_6)
    { name: "metamaterial_x", set: "rr_scifi_6", color: 0x53CEE3, secondary: 0xFFC86E, blast: [6700, "high"], liquid: 6700, formula: "Mx", ore: [1, 1, false] },
    { name: "flux_alloy", set: "rr_scifi_6", color: 0xE633B5, secondary: 0xFF5CBC, blast: [6400, "high"], liquid: 6400, formula: "Fu", ore: [1, 1, false] },
    { name: "cybersteel", set: "rr_scifi_6", color: 0xF27A26, secondary: 0x7FBEFF, blast: [6200, "high"], liquid: 6200, formula: "Cyb", plasma: true, ore: [1, 1, false] },
    { name: "synthium", set: "rr_scifi_6", color: 0x808A99, secondary: 0xFF61B3, blast: [5900, "high"], liquid: 5900, formula: "Syn", ore: [1, 1, false] },
    { name: "orbital_steel", set: "rr_scifi_6", color: 0x3ADDEB, secondary: 0x6AFFE5, blast: [5700, "high"], liquid: 5700, formula: "Os", ore: [1, 1, false] },
    // ---- Sci-Fi (rr_scifi_7)
    { name: "stellar_alloy", set: "rr_scifi_7", color: 0xB2BFCD, secondary: 0xFFB357, blast: [5400, "high"], liquid: 5400, formula: "Sa", ore: [1, 1, false] },
    { name: "pulsar_steel", set: "rr_scifi_7", color: 0x2AC8D5, secondary: 0xFFB965, blast: [5200, "high"], liquid: 5200, formula: "Pl", ore: [1, 1, false] },
    { name: "quasarite", set: "rr_scifi_7", color: 0x67E9E2, secondary: 0x72FFD9, blast: [5000, "mid"], liquid: 5000, formula: "Qua", ore: [1, 1, true] },
    { name: "magnetar_alloy", set: "rr_scifi_7", color: 0xFE56C6, secondary: 0x7EFFC6, blast: [4700, "mid"], liquid: 4700, formula: "Mg", plasma: true, ore: [1, 1, false] },
    { name: "ringworld_steel", set: "rr_scifi_7", color: 0xEA7E26, secondary: 0x57C8FF, blast: [4500, "mid"], liquid: 4500, formula: "Rs", ore: [1, 1, false] },
    // ---- Sci-Fi (rr_scifi_8)
    { name: "subspace_alloy", set: "rr_scifi_8", color: 0xF8A445, secondary: 0xFFC85E, blast: [4200, "mid"], liquid: 4200, formula: "Sb", ore: [1, 1, false] },
    { name: "hadronite", set: "rr_scifi_8", color: 0xFD39CF, secondary: 0x7AFFD0, blast: [4000, "mid"], liquid: 4000, formula: "Had", ore: [1, 1, false] },
    { name: "leptonium", set: "rr_scifi_8", color: 0x36D89D, secondary: 0x8BC8FF, blast: [3700, "mid"], liquid: 3700, formula: "Lep", ore: [1, 1, false] },
    { name: "zero_point_alloy", set: "rr_scifi_8", color: 0xFA7327, secondary: 0x74FFE7, blast: [3500, "mid"], liquid: 3500, formula: "Zp", ore: [1, 1, false] },
    { name: "phase_steel", set: "rr_scifi_8", color: 0xF547D0, secondary: 0xFFCA61, blast: [3300, "mid"], liquid: 3300, formula: "Pe", plasma: true, ore: [1, 1, false] },
    // ---- Sci-Fi (rr_scifi_9)
    { name: "hardlight_alloy", set: "rr_scifi_9", color: 0xDB8937, secondary: 0x8AE0FF, blast: [3000, "low"], liquid: 3000, formula: "Hr", ore: [1, 1, true] },
    { name: "exotic_lattice", set: "rr_scifi_9", color: 0x41B5DA, secondary: 0x8CE6FF, blast: [2800, "low"], liquid: 2800, formula: "El", ore: [1, 1, false] },
    { name: "kugelblitz_alloy", set: "rr_scifi_9", color: 0xEE3AC4, secondary: 0x5CC9FF, blast: [2500, "low"], liquid: 2500, formula: "Ka", ore: [1, 1, false] },
    { name: "strangelet_steel", set: "rr_scifi_9", color: 0x8391AB, secondary: 0xFFDC64, blast: [2300, "low"], liquid: 2300, formula: "Sr", ore: [1, 1, false] },
    { name: "axionite", set: "rr_scifi_9", color: 0x25C2F7, secondary: 0x77FFCD, blast: [2000, "low"], liquid: 2000, formula: "Axi", ore: [1, 1, false] },
    // ---- Otherworldly (rr_void)
    { name: "voidsteel", set: "rr_void", color: 0x1B1236, secondary: 0x9A6BFF, blast: [7000, "higher"], liquid: 7000, formula: "Fe*Vo", ore: [1, 1, false] },
    { name: "astralith", set: "rr_void", color: 0x2B3A7A, secondary: 0x9FD8FF, blast: [5000, "high"], liquid: 5000, formula: "As*", ore: [1, 1, false] },
    { name: "nebulium", set: "rr_void", color: 0x6B2FA8, secondary: 0xFF7AE0, blast: [8000, "higher"], liquid: 8000, formula: "Nb*", ore: [1, 1, true], plasma: true, gas: true },
    { name: "umbral_iron", set: "rr_void", color: 0x15131C, secondary: 0x5B5470, blast: [3300, "mid"], liquid: 3300, formula: "Fe*Um", ore: [1, 1, false] },
    { name: "eldritch_brass", set: "rr_void", color: 0x5A6B2C, secondary: 0xB8FF5A, blast: [2900, "low"], liquid: 2900, formula: "El3Zn", ore: [1, 1, false] },
    // ---- Otherworldly (rr_void_2)
    { name: "xenotite", set: "rr_void_2", color: 0x0F4A45, secondary: 0x3CFFD0, blast: [6100, "high"], liquid: 6100, formula: "Xn", ore: [1, 1, true] },
    { name: "riftsilver", set: "rr_void_2", color: 0xB9A6E8, secondary: 0x2A0F45, blast: [9000, "highest"], liquid: 9000, formula: "Rf", plasma: true, ore: [1, 1, false] },
    { name: "farstar_silver", set: "rr_void_2", color: 0xC139AE, secondary: 0x9378BF, blast: [1800, "low"], liquid: 1800, formula: "Fs", ore: [1, 1, false] },
    { name: "deepspace_iron", set: "rr_void_2", color: 0x912A91, secondary: 0x874EAF, blast: [10800, "highest"], liquid: 10800, formula: "Di", ore: [1, 1, true] },
    { name: "outer_brass", set: "rr_void_2", color: 0xA44A97, secondary: 0x794A92, blast: [10600, "highest"], liquid: 10600, formula: "Ob", plasma: true, ore: [1, 1, false] },
    // ---- Otherworldly (rr_void_3)
    { name: "unseen_steel", set: "rr_void_3", color: 0x3E346D, secondary: 0x508D88, blast: [10300, "highest"], liquid: 10300, formula: "Ue", ore: [1, 1, false] },
    { name: "dreaming_gold", set: "rr_void_3", color: 0x366F67, secondary: 0x67B4AD, blast: [10100, "highest"], liquid: 10100, formula: "De", ore: [1, 1, false] },
    { name: "sleeper_bronze", set: "rr_void_3", color: 0x803F70, secondary: 0x825FA1, blast: [9800, "highest"], liquid: 9800, formula: "Se", ore: [1, 1, false] },
    { name: "madness_alloy", set: "rr_void_3", color: 0x4A3E71, secondary: 0x70AAAE, blast: [9600, "highest"], liquid: 9600, formula: "Md", ore: [1, 1, false] },
    { name: "whisper_silver", set: "rr_void_3", color: 0x5D4A85, secondary: 0x6AB5B7, blast: [9300, "highest"], liquid: 9300, formula: "Ws", ore: [1, 1, false] },
    // ---- Otherworldly (rr_void_4)
    { name: "tidal_iron", set: "rr_void_4", color: 0x46887D, secondary: 0x797187, blast: [9100, "highest"], liquid: 9100, formula: "Ti", plasma: true, ore: [1, 1, false] },
    { name: "cosmic_bronze", set: "rr_void_4", color: 0xA439A0, secondary: 0xD560A1, blast: [8900, "highest"], liquid: 8900, formula: "Cm", ore: [1, 1, true] },
    { name: "hollow_star_alloy", set: "rr_void_4", color: 0x2D6153, secondary: 0x6299A4, blast: [8600, "highest"], liquid: 8600, formula: "Hs", ore: [1, 1, false] },
    { name: "lunar_steel", set: "rr_void_4", color: 0x91387C, secondary: 0x82C7C5, blast: [8400, "highest"], liquid: 8400, formula: "Ln", ore: [1, 1, false] },
    { name: "eclipse_alloy", set: "rr_void_4", color: 0x33685F, secondary: 0x7C65D0, blast: [8100, "highest"], liquid: 8100, formula: "Ea", ore: [1, 1, false] },
    // ---- Otherworldly (rr_void_5)
    { name: "penumbrite", set: "rr_void_5", color: 0x2E285E, secondary: 0x64B1B8, blast: [7900, "highest"], liquid: 7900, formula: "Pen", ore: [1, 1, false] },
    { name: "nadir_steel", set: "rr_void_5", color: 0x626275, secondary: 0xE36ED0, blast: [7600, "highest"], liquid: 7600, formula: "Nd", plasma: true, ore: [1, 1, false] },
    { name: "oblivium", set: "rr_void_5", color: 0xA23B90, secondary: 0xF57DDD, blast: [7400, "high"], liquid: 7400, formula: "Obl", ore: [1, 1, false] },
    { name: "liminal_silver", set: "rr_void_5", color: 0x2F504C, secondary: 0x78B2B4, blast: [7200, "high"], liquid: 7200, formula: "Lm", ore: [1, 1, false] },
    { name: "threshold_iron", set: "rr_void_5", color: 0x28554B, secondary: 0x685292, blast: [6900, "high"], liquid: 6900, formula: "Tr", ore: [1, 1, true] },
    // ---- Otherworldly (rr_void_6)
    { name: "beyonder_alloy", set: "rr_void_6", color: 0x2A5A49, secondary: 0xAA76CE, blast: [6700, "high"], liquid: 6700, formula: "Ba", ore: [1, 1, false] },
    { name: "stranger_brass", set: "rr_void_6", color: 0x437764, secondary: 0xB2ADBC, blast: [6400, "high"], liquid: 6400, formula: "Sg", ore: [1, 1, false] },
    { name: "unlight_steel", set: "rr_void_6", color: 0x3B7B65, secondary: 0x9897A9, blast: [6200, "high"], liquid: 6200, formula: "Ul", plasma: true, ore: [1, 1, false] },
    { name: "gloam_silver", set: "rr_void_6", color: 0xB3429B, secondary: 0xA19CB7, blast: [5900, "high"], liquid: 5900, formula: "Go", ore: [1, 1, false] },
    { name: "farplane_alloy", set: "rr_void_6", color: 0x3B2F94, secondary: 0xC4588E, blast: [5700, "high"], liquid: 5700, formula: "Fr", ore: [1, 1, false] },
    // ---- Otherworldly (rr_void_7)
    { name: "emptiness_alloy", set: "rr_void_7", color: 0x525160, secondary: 0x9578C5, blast: [5400, "high"], liquid: 5400, formula: "Ep", ore: [1, 1, false] },
    { name: "darkstar_steel", set: "rr_void_7", color: 0x515259, secondary: 0xF180C6, blast: [5200, "high"], liquid: 5200, formula: "Dk", ore: [1, 1, false] },
    { name: "cometary_iron", set: "rr_void_7", color: 0x383691, secondary: 0xAFAEBA, blast: [5000, "mid"], liquid: 5000, formula: "Ci", ore: [1, 1, true] },
    { name: "meteoric_silver", set: "rr_void_7", color: 0x803277, secondary: 0x9492A0, blast: [4700, "mid"], liquid: 4700, formula: "Mt", plasma: true, ore: [1, 1, false] },
    { name: "zodiacal_gold", set: "rr_void_7", color: 0x6A6B77, secondary: 0x62AFAC, blast: [4500, "mid"], liquid: 4500, formula: "Zd", ore: [1, 1, false] },
    // ---- Otherworldly (rr_void_8)
    { name: "aphelion_alloy", set: "rr_void_8", color: 0x953A8B, secondary: 0x787785, blast: [4200, "mid"], liquid: 4200, formula: "Ah", ore: [1, 1, false] },
    { name: "parallax_steel", set: "rr_void_8", color: 0xA548A2, secondary: 0x63A49E, blast: [4000, "mid"], liquid: 4000, formula: "Pr", ore: [1, 1, false] },
    { name: "wanderer_bronze", set: "rr_void_8", color: 0x4B8684, secondary: 0x7D518F, blast: [3700, "mid"], liquid: 3700, formula: "Wb", ore: [1, 1, false] },
    { name: "drifter_iron", set: "rr_void_8", color: 0x3E3B70, secondary: 0x817E87, blast: [3500, "mid"], liquid: 3500, formula: "Df", ore: [1, 1, false] },
    { name: "silent_gold", set: "rr_void_8", color: 0x893374, secondary: 0x7C7686, blast: [3300, "mid"], liquid: 3300, formula: "St", plasma: true, ore: [1, 1, false] },
    // ---- Otherworldly (rr_void_9)
    { name: "vastness_alloy", set: "rr_void_9", color: 0x366559, secondary: 0x5D999B, blast: [3000, "low"], liquid: 3000, formula: "Va", ore: [1, 1, true] },
    { name: "dimensium", set: "rr_void_9", color: 0x488473, secondary: 0x4C8691, blast: [2800, "low"], liquid: 2800, formula: "Dim", ore: [1, 1, false] },
    { name: "aetherial_silver", set: "rr_void_9", color: 0x357C66, secondary: 0x797781, blast: [2500, "low"], liquid: 2500, formula: "At", ore: [1, 1, false] },
    { name: "tenebrite", set: "rr_void_9", color: 0x962782, secondary: 0xB282D5, blast: [2300, "low"], liquid: 2300, formula: "Ten", ore: [1, 1, false] },
    { name: "noctium", set: "rr_void_9", color: 0x497A76, secondary: 0x7E4E90, blast: [2000, "low"], liquid: 2000, formula: "Noc", ore: [1, 1, false] },
    // ---- Corrupted (rr_corrupt)
    { name: "blightsteel", set: "rr_corrupt", color: 0x3B1030, secondary: 0xFF2E7A, blast: [4200, "mid"], liquid: 4200, formula: "Fe*Bl", ore: [1, 1, false] },
    { name: "festerite", set: "rr_corrupt", color: 0x4A5A1E, secondary: 0xB86BFF, blast: [2400, "low"], liquid: 2400, formula: "Fs", ore: [1, 1, false] },
    { name: "desecrated_gold", set: "rr_corrupt", color: 0x6B5A1E, secondary: 0x8A0018, blast: [3100, "mid"], liquid: 3100, formula: "Au?", ore: [1, 1, false] },
    { name: "ichorium", set: "rr_corrupt", color: 0x1E0A1C, secondary: 0xC2267F, blast: [5600, "high"], liquid: 5600, formula: "Ic", ore: [1, 1, true] },
    { name: "hollow_silver", set: "rr_corrupt", color: 0x8C8577, secondary: 0x3A0C14, blast: [2800, "low"], liquid: 2800, formula: "Ag?", ore: [1, 1, false] },
    // ---- Corrupted (rr_corrupt_2)
    { name: "usurper_iron", set: "rr_corrupt_2", color: 0x1F1B22, secondary: 0xFF2A3D, blast: [6600, "higher"], liquid: 6600, formula: "Fe?Us", ore: [1, 1, false] },
    { name: "blasphemite", set: "rr_corrupt_2", color: 0x5A0030, secondary: 0xFFB3CC, blast: [8800, "highest"], liquid: 8800, formula: "Bp?", ore: [1, 1, true], plasma: true },
    { name: "plaguesteel", set: "rr_corrupt_2", color: 0xA49A81, secondary: 0xC96A5C, blast: [1800, "low"], liquid: 1800, formula: "Pla", ore: [1, 1, false] },
    { name: "rustbitten_iron", set: "rr_corrupt_2", color: 0x898476, secondary: 0xBC6BAA, blast: [10800, "highest"], liquid: 10800, formula: "Ri", ore: [1, 1, true] },
    { name: "gangrene_bronze", set: "rr_corrupt_2", color: 0x9A9480, secondary: 0xE4E0B6, blast: [10600, "highest"], liquid: 10600, formula: "Gb", plasma: true, ore: [1, 1, false] },
    // ---- Corrupted (rr_corrupt_3)
    { name: "withered_gold", set: "rr_corrupt_3", color: 0x783A7E, secondary: 0xD1CDB6, blast: [10300, "highest"], liquid: 10300, formula: "Wg", ore: [1, 1, false] },
    { name: "carrion_alloy", set: "rr_corrupt_3", color: 0x603270, secondary: 0x7DBF5B, blast: [10100, "highest"], liquid: 10100, formula: "Cr", ore: [1, 1, false] },
    { name: "maggot_brass", set: "rr_corrupt_3", color: 0x7D1E2F, secondary: 0x80A85C, blast: [9800, "highest"], liquid: 9800, formula: "Mb", ore: [1, 1, false] },
    { name: "sinsteel", set: "rr_corrupt_3", color: 0xA49C8A, secondary: 0x8ABC78, blast: [9600, "highest"], liquid: 9600, formula: "Sin", ore: [1, 1, false] },
    { name: "heretic_iron", set: "rr_corrupt_3", color: 0x782F1E, secondary: 0xEC6B52, blast: [9300, "highest"], liquid: 9300, formula: "Hi", ore: [1, 1, false] },
    // ---- Corrupted (rr_corrupt_4)
    { name: "apostate_silver", set: "rr_corrupt_4", color: 0x482555, secondary: 0xD0CCB6, blast: [9100, "highest"], liquid: 9100, formula: "Ao", plasma: true, ore: [1, 1, false] },
    { name: "profaned_copper", set: "rr_corrupt_4", color: 0x9D8E73, secondary: 0x65B45C, blast: [8900, "highest"], liquid: 8900, formula: "Pc", ore: [1, 1, true] },
    { name: "defiler_steel", set: "rr_corrupt_4", color: 0xA89E8F, secondary: 0x72B764, blast: [8600, "highest"], liquid: 8600, formula: "Dl", ore: [1, 1, false] },
    { name: "wretched_alloy", set: "rr_corrupt_4", color: 0x9E937C, secondary: 0x9E659E, blast: [8400, "highest"], liquid: 8400, formula: "Wa", ore: [1, 1, false] },
    { name: "cursed_electrum", set: "rr_corrupt_4", color: 0x72301C, secondary: 0xDB6450, blast: [8100, "highest"], liquid: 8100, formula: "Ce", ore: [1, 1, false] },
    // ---- Corrupted (rr_corrupt_5)
    { name: "tainted_platinum", set: "rr_corrupt_5", color: 0xA69876, secondary: 0xA45BA6, blast: [7900, "highest"], liquid: 7900, formula: "Tp", ore: [1, 1, false] },
    { name: "bloodrust", set: "rr_corrupt_5", color: 0x5F3763, secondary: 0xD29B5B, blast: [7600, "highest"], liquid: 7600, formula: "Blo", plasma: true, ore: [1, 1, false] },
    { name: "pestilent_bronze", set: "rr_corrupt_5", color: 0xAB1D23, secondary: 0x97D275, blast: [7400, "high"], liquid: 7400, formula: "Pb", ore: [1, 1, false] },
    { name: "miasmite", set: "rr_corrupt_5", color: 0x566939, secondary: 0xCAC8AD, blast: [7200, "high"], liquid: 7200, formula: "Mia", ore: [1, 1, false] },
    { name: "necrosteel", set: "rr_corrupt_5", color: 0xA2967C, secondary: 0xAD8358, blast: [6900, "high"], liquid: 6900, formula: "Nec", ore: [1, 1, true] },
    // ---- Corrupted (rr_corrupt_6)
    { name: "gravecold_iron", set: "rr_corrupt_6", color: 0xB02D31, secondary: 0xDAA867, blast: [6700, "high"], liquid: 6700, formula: "Gv", ore: [1, 1, false] },
    { name: "tombsilver", set: "rr_corrupt_6", color: 0x9E2A2F, secondary: 0x8CDF68, blast: [6400, "high"], liquid: 6400, formula: "Tom", ore: [1, 1, false] },
    { name: "bonemeld_alloy", set: "rr_corrupt_6", color: 0x741720, secondary: 0x9E6291, blast: [6200, "high"], liquid: 6200, formula: "Bn", plasma: true, ore: [1, 1, false] },
    { name: "fleshweld_alloy", set: "rr_corrupt_6", color: 0x7B1319, secondary: 0xD3CFBB, blast: [5900, "high"], liquid: 5900, formula: "Fe", ore: [1, 1, false] },
    { name: "tyrant_steel", set: "rr_corrupt_6", color: 0x761E25, secondary: 0xDDDDB5, blast: [5700, "high"], liquid: 5700, formula: "Tn", ore: [1, 1, false] },
    // ---- Corrupted (rr_corrupt_7)
    { name: "traitor_gold", set: "rr_corrupt_7", color: 0x774027, secondary: 0x9BC176, blast: [5400, "high"], liquid: 5400, formula: "Tg", ore: [1, 1, false] },
    { name: "oathbreaker_iron", set: "rr_corrupt_7", color: 0x751A24, secondary: 0xA0579A, blast: [5200, "high"], liquid: 5200, formula: "Ot", ore: [1, 1, false] },
    { name: "fallen_silver", set: "rr_corrupt_7", color: 0x512A57, secondary: 0x94D583, blast: [5000, "mid"], liquid: 5000, formula: "Fl", ore: [1, 1, true] },
    { name: "scourge_alloy", set: "rr_corrupt_7", color: 0x728345, secondary: 0x92D466, blast: [4700, "mid"], liquid: 4700, formula: "So", plasma: true, ore: [1, 1, false] },
    { name: "venomsteel", set: "rr_corrupt_7", color: 0x6C8432, secondary: 0xB17E52, blast: [4500, "mid"], liquid: 4500, formula: "Ven", ore: [1, 1, false] },
    // ---- Corrupted (rr_corrupt_8)
    { name: "canker_bronze", set: "rr_corrupt_8", color: 0x5C3969, secondary: 0x945A96, blast: [4200, "mid"], liquid: 4200, formula: "Ck", ore: [1, 1, false] },
    { name: "wormwood_alloy", set: "rr_corrupt_8", color: 0x752230, secondary: 0xC45D40, blast: [4000, "mid"], liquid: 4000, formula: "Wm", ore: [1, 1, false] },
    { name: "malignite", set: "rr_corrupt_8", color: 0x7F7968, secondary: 0x915F8D, blast: [3700, "mid"], liquid: 3700, formula: "Mal", ore: [1, 1, false] },
    { name: "vilesteel", set: "rr_corrupt_8", color: 0xA31E31, secondary: 0xDAA15F, blast: [3500, "mid"], liquid: 3500, formula: "Vil", ore: [1, 1, false] },
    { name: "despoiled_gold", set: "rr_corrupt_8", color: 0x586A26, secondary: 0xB378B3, blast: [3300, "mid"], liquid: 3300, formula: "Dp", plasma: true, ore: [1, 1, false] },
    // ---- Corrupted (rr_corrupt_9)
    { name: "ruinous_alloy", set: "rr_corrupt_9", color: 0x54375E, secondary: 0xB18D57, blast: [3000, "low"], liquid: 3000, formula: "Ra", ore: [1, 1, true] },
    { name: "sepulchral_steel", set: "rr_corrupt_9", color: 0x4F2751, secondary: 0xE5715F, blast: [2800, "low"], liquid: 2800, formula: "Su", ore: [1, 1, false] },
    { name: "lichen_iron", set: "rr_corrupt_9", color: 0x9A2C32, secondary: 0xA8773E, blast: [2500, "low"], liquid: 2500, formula: "Li", ore: [1, 1, false] },
    { name: "morbid_brass", set: "rr_corrupt_9", color: 0x4C2C4F, secondary: 0xEBE3B4, blast: [2300, "low"], liquid: 2300, formula: "Mm6", ore: [1, 1, false] },
    { name: "charnel_alloy", set: "rr_corrupt_9", color: 0x5A7928, secondary: 0x72AF5C, blast: [2000, "low"], liquid: 2000, formula: "Cl", ore: [1, 1, false] },
    // ---- Broken (rr_glitch)
    { name: "nullmetal", set: "rr_glitch", color: 0x8A8F99, secondary: 0xFF00FF, blast: [10400, "highest"], liquid: 10400, formula: "NULL", plasma: true, ore: [1, 1, false] },
    { name: "errorite", set: "rr_glitch", color: 0x6A6F78, secondary: 0x39FF14, blast: [3700, "mid"], liquid: 3700, formula: "Err", ore: [1, 1, true] },
    { name: "segfault_steel", set: "rr_glitch", color: 0x4A4F5A, secondary: 0xFF3B3B, blast: [5200, "high"], liquid: 5200, formula: "Fe*0x0", ore: [1, 1, false] },
    { name: "bitrot_alloy", set: "rr_glitch", color: 0x7A4A2A, secondary: 0x39FF14, blast: [2600, "low"], liquid: 2600, formula: "Bt2Rt", ore: [1, 1, false] },
    { name: "undefinium", set: "rr_glitch", color: 0xB9BEC7, secondary: 0x00E5FF, blast: [7700, "higher"], liquid: 7700, formula: "NaN", ore: [1, 1, true] },
    // ---- Broken (rr_glitch_2)
    { name: "paradox_alloy", set: "rr_glitch_2", color: 0x2B2D33, secondary: 0xFFE600, blast: [9300, "highest"], liquid: 9300, formula: "Px", plasma: true, ore: [1, 1, false] },
    { name: "entropium", set: "rr_glitch_2", color: 0x5C5456, secondary: 0xC23A3A, blast: [4800, "high"], liquid: 4800, formula: "En", gas: true, ore: [1, 1, false] },
    { name: "overflow_steel", set: "rr_glitch_2", color: 0xFB0DF4, secondary: 0xFF3DDD, blast: [1800, "low"], liquid: 1800, formula: "Oe", ore: [1, 1, false] },
    { name: "underflow_iron", set: "rr_glitch_2", color: 0xAEAFAF, secondary: 0xFF3ADB, blast: [10800, "highest"], liquid: 10800, formula: "Ui", ore: [1, 1, true] },
    { name: "deadlock_alloy", set: "rr_glitch_2", color: 0xD70CE8, secondary: 0xDBD9DA, blast: [10600, "highest"], liquid: 10600, formula: "Dd", plasma: true, ore: [1, 1, false] },
    // ---- Broken (rr_glitch_3)
    { name: "race_condition_alloy", set: "rr_glitch_3", color: 0x5B5B5A, secondary: 0x52C0FF, blast: [10300, "highest"], liquid: 10300, formula: "Rc", ore: [1, 1, false] },
    { name: "stacktrace_steel", set: "rr_glitch_3", color: 0x6E7372, secondary: 0x5DCBFF, blast: [10100, "highest"], liquid: 10100, formula: "Sk", ore: [1, 1, false] },
    { name: "heapsteel", set: "rr_glitch_3", color: 0xC5C9C8, secondary: 0xF7F6FF, blast: [9800, "highest"], liquid: 9800, formula: "Hea", ore: [1, 1, false] },
    { name: "dangling_iron", set: "rr_glitch_3", color: 0x9A25EB, secondary: 0xFF45D5, blast: [9600, "highest"], liquid: 9600, formula: "Dn", ore: [1, 1, false] },
    { name: "bad_sector_alloy", set: "rr_glitch_3", color: 0xD0D1D1, secondary: 0x8A8C8C, blast: [9300, "highest"], liquid: 9300, formula: "Bd", ore: [1, 1, false] },
    // ---- Broken (rr_glitch_4)
    { name: "missing_texture_alloy", set: "rr_glitch_4", color: 0x8944FE, secondary: 0xFF38D1, blast: [9100, "highest"], liquid: 9100, formula: "Mm7", plasma: true, ore: [1, 1, false] },
    { name: "placeholderium", set: "rr_glitch_4", color: 0xE505F2, secondary: 0x767275, blast: [8900, "highest"], liquid: 8900, formula: "Ph", ore: [1, 1, true] },
    { name: "unreachable_alloy", set: "rr_glitch_4", color: 0x5C5C5C, secondary: 0x747377, blast: [8600, "highest"], liquid: 8600, formula: "Ua", ore: [1, 1, false] },
    { name: "deprecated_steel", set: "rr_glitch_4", color: 0xF20CD0, secondary: 0xFFFCFD, blast: [8400, "highest"], liquid: 8400, formula: "Dc", ore: [1, 1, false] },
    { name: "legacy_iron", set: "rr_glitch_4", color: 0x383A39, secondary: 0xFF41DF, blast: [8100, "highest"], liquid: 8100, formula: "Lg", ore: [1, 1, false] },
    // ---- Broken (rr_glitch_5)
    { name: "checksum_silver", set: "rr_glitch_5", color: 0x46FE82, secondary: 0xFF6AC5, blast: [7900, "highest"], liquid: 7900, formula: "Cu", ore: [1, 1, false] },
    { name: "parity_gold", set: "rr_glitch_5", color: 0xED0ECA, secondary: 0xD2D9DB, blast: [7600, "highest"], liquid: 7600, formula: "Pg", plasma: true, ore: [1, 1, false] },
    { name: "bitflip_alloy", set: "rr_glitch_5", color: 0xF40FD8, secondary: 0x9D9EA2, blast: [7400, "high"], liquid: 7400, formula: "Bt", ore: [1, 1, false] },
    { name: "kernel_panic_steel", set: "rr_glitch_5", color: 0xF00BE9, secondary: 0xFF37B8, blast: [7200, "high"], liquid: 7200, formula: "Kp", ore: [1, 1, false] },
    { name: "bluescreen_alloy", set: "rr_glitch_5", color: 0xD8202C, secondary: 0xFF3EDE, blast: [6900, "high"], liquid: 6900, formula: "Bu", ore: [1, 1, true] },
    // ---- Broken (rr_glitch_6)
    { name: "timeout_iron", set: "rr_glitch_6", color: 0x3EE7A5, secondary: 0x4AFFF4, blast: [6700, "high"], liquid: 6700, formula: "Tm", ore: [1, 1, false] },
    { name: "latency_alloy", set: "rr_glitch_6", color: 0x525455, secondary: 0x4DFF80, blast: [6400, "high"], liquid: 6400, formula: "La", ore: [1, 1, false] },
    { name: "packet_loss_alloy", set: "rr_glitch_6", color: 0xF109D8, secondary: 0xFF39C0, blast: [6200, "high"], liquid: 6200, formula: "Pk", plasma: true, ore: [1, 1, false] },
    { name: "desync_steel", set: "rr_glitch_6", color: 0xF60DDB, secondary: 0xFF7757, blast: [5900, "high"], liquid: 5900, formula: "Dy", ore: [1, 1, false] },
    { name: "rollback_alloy", set: "rr_glitch_6", color: 0x83DA40, secondary: 0xFFCD40, blast: [5700, "high"], liquid: 5700, formula: "Rl", ore: [1, 1, false] },
    // ---- Broken (rr_glitch_7)
    { name: "hotfix_alloy", set: "rr_glitch_7", color: 0x039FD2, secondary: 0x4FFBFF, blast: [5400, "high"], liquid: 5400, formula: "Ht", ore: [1, 1, false] },
    { name: "patchwork_steel", set: "rr_glitch_7", color: 0xFA17FA, secondary: 0xFFB06E, blast: [5200, "high"], liquid: 5200, formula: "Pt", ore: [1, 1, false] },
    { name: "memory_leak_alloy", set: "rr_glitch_7", color: 0x6E6E6D, secondary: 0xFF45CB, blast: [5000, "mid"], liquid: 5000, formula: "Ml", ore: [1, 1, true] },
    { name: "infinite_loop_alloy", set: "rr_glitch_7", color: 0xB6F01F, secondary: 0xFF3FD5, blast: [4700, "mid"], liquid: 4700, formula: "Il", plasma: true, ore: [1, 1, false] },
    { name: "off_by_one_steel", set: "rr_glitch_7", color: 0x2BA3E6, secondary: 0xFF6CC4, blast: [4500, "mid"], liquid: 4500, formula: "Of", ore: [1, 1, false] },
    // ---- Broken (rr_glitch_8)
    { name: "floating_point_gold", set: "rr_glitch_8", color: 0xE805D3, secondary: 0xFF45E0, blast: [4200, "mid"], liquid: 4200, formula: "Fp", ore: [1, 1, false] },
    { name: "not_a_number_alloy", set: "rr_glitch_8", color: 0x59595D, secondary: 0xBAFF6F, blast: [4000, "mid"], liquid: 4000, formula: "Na", ore: [1, 1, false] },
    { name: "garbage_collected_iron", set: "rr_glitch_8", color: 0xEC09FE, secondary: 0xFF793E, blast: [3700, "mid"], liquid: 3700, formula: "Gc", ore: [1, 1, false] },
    { name: "zero_day_steel", set: "rr_glitch_8", color: 0x8B878D, secondary: 0xCEC9CD, blast: [3500, "mid"], liquid: 3500, formula: "Zr", ore: [1, 1, false] },
    { name: "fragmented_alloy", set: "rr_glitch_8", color: 0x676364, secondary: 0xBEC3C3, blast: [3300, "mid"], liquid: 3300, formula: "Fg", plasma: true, ore: [1, 1, false] },
    // ---- Broken (rr_glitch_9)
    { name: "unhandled_exception_alloy", set: "rr_glitch_9", color: 0xA2A2A2, secondary: 0xE9FF42, blast: [3000, "low"], liquid: 3000, formula: "Uh", ore: [1, 1, true] },
    { name: "wireframe_steel", set: "rr_glitch_9", color: 0xF901FA, secondary: 0xFF45D6, blast: [2800, "low"], liquid: 2800, formula: "We", ore: [1, 1, false] },
    { name: "lowpoly_alloy", set: "rr_glitch_9", color: 0xED02FE, secondary: 0x58A5FF, blast: [2500, "low"], liquid: 2500, formula: "Lw", ore: [1, 1, false] },
    { name: "clipping_alloy", set: "rr_glitch_9", color: 0xFA04F6, secondary: 0xFF44C1, blast: [2300, "low"], liquid: 2300, formula: "Cp", ore: [1, 1, false] },
    { name: "softlock_alloy", set: "rr_glitch_9", color: 0xFB15EE, secondary: 0xD1D8D1, blast: [2000, "low"], liquid: 2000, formula: "Sf", ore: [1, 1, false] },
  ];
  // Read by server_scripts/singularity_themed.js (singularities for every metal here).
  global.RR_THEMED_GT_MATERIALS = materials.map(function (m) { return [m.name, m.color]; });
  global.gregMaterials.onRegistry(function (createMaterial) {
    var Flags = Java.loadClass('com.gregtechceu.gtceu.api.material.material.info.MaterialFlags');
    var Icons = Java.loadClass('com.gregtechceu.gtceu.api.material.material.info.MaterialIconSet');
    var icons = {};
    Object.keys(SETS).forEach(function (name) {
      icons[name] = Icons.getByName(name) || new Icons(name, Icons[SETS[name]], true);
    });
    var kit = KIT.map(function (name) { return Flags[name]; });
    materials.forEach(function (m) {
      var material = createMaterial('gtceu:' + m.name)
        .ingot()
        .color(m.color)
        .secondaryColor(m.secondary)
        .iconSet(icons[m.set])
        .liquid(m.liquid)
        .blastTemp(m.blast[0], m.blast[1])
        .formula(m.formula)
        .flags(kit);
      if (m.gas) material.gas();
      if (m.plasma) material.plasma();
      if (m.ore) material.ore(m.ore[0], m.ore[1], m.ore[2]);
    });
  });
})();
