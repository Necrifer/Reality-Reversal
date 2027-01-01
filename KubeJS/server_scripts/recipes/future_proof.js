ServerEvents.recipes(event => {
    const result = (out, oldIn, newIn) => {
        event.replaceInput({output: out}, oldIn, Ingredient.of(newIn))
    };
    const idRemove = (id)=> {
        event.remove({id:id})
    }
    function inputremove(input, oldIn, newIn) {
        event.replaceInput({input: input}, oldIn, Ingredient.of(newIn))
    }
    const terramity = ['terramity:black_matter', 'terramity:onyx', 'terramity:daemonium', 'terramity:iridescent_shard','terramity:untapped_dimlite', 'terramity:gaianite_cluster', 'terramity:raw_cosmilite','terramity:iridium_chunk','terramity:raw_profanum']
    const modRemove = (modid) => {event.remove({mod:modid})}
    const ban = 'barrier'
    result('extendedae:crystal_assembler', 'extendedae:machine_frame', 'barrier')
    result('theoreticalsciences:extreme_assembly_table', 'crafting_table', 'avaritia:infinity_ingot')
    result('projecte:tome', 'book', ban)
    result('advanced_ae:reaction_chamber', 'bucket', ban)
    result('extendedae:entro_seed', 'redstone', ban)
    result('magichem:alembic', 'copper_block', ban)
    result('mna:manaweaving_altar', 'minecraft:water_bucket', ban)
    result('excessive_utilities:rainbow_generator_bottom_slab', 'excessive_utilities:resonating_redstone_crystal', ban)
    result('excessive_utilities:rainbow_generator_top_slab', 'excessive_utilities:resonating_redstone_crystal', ban)
    result('excessive_utilities:furnace_generator', 'furnace', ban)
    result('nuclearcraft:accelerator_casing','nuclearcraft:tough_alloy_ingot' , ban)
    result('nuclearcraft:heat_exchanger_casing', 'nuclearcraft:chassis', ban)
    result('nuclearcraft:neutronium_frame', 'nuclearcraft:tough_alloy_ingot', ban)
    result('nuclearcraft:target_chamber_casing', 'nuclearcraft:netherite_plate', ban)
    result('abyssalcraft:necronomicon', 'book', ban)
    result('rftoolsdim:dimension_builder', 'rftoolsbase:machine_frame', ban)
    result('nuclearcraft:turbine_casing', 'nuclearcraft:chassis', ban)
    result('biomancy:primordial_core', 'spider_eye', ban)
    idRemove('mekanismgenerators:turbine_casing', 'mekanism:osmium', ban)
    idRemove('mekanismgenerators:fission_reactor_casing', 'mekanism:steel_casing', ban)
    idRemove('excessive_utilities:rainbow_generator')
    idRemove('thaumaturge:dust_trigger/cauldron_to_crucible')
    idRemove('extendedae:ex_molecular_assembler')
    result('divinity:divine_core', 'beacon', ban)
    event.remove({ id: 'ad_astra:nasa_workbench/tier_3_rocket_from_nasa_workbench' })
    terramity.forEach((item) => {
        inputremove(item, item, ban)
    })
})
