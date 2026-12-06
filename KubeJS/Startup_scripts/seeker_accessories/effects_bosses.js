// Boss line of the Seeker accessories: PLACEHOLDERS, to be coded for Reality Reversal.
// Each effect does nothing yet; its tooltip shows the Divinity Seeker description marked "not yet active".
// To code one: replace {placeholder: true} with the hooks it needs (see _engine.js), e.g.
//   S.effect('worlds_ward', {text: '+3 hearts', stats: [['generic.max_health', 6, 'ADD_VALUE']]})
// The comment above each line is what it did in Divinity Seeker.
;(function () {
  var S = global.RRSeeker

  // Blocks one hit completely, then rests for 30 seconds
  S.effect("wardens_oath", {placeholder: true})

  // A hit that leaves you below 30% health roots you for 3 seconds and heals 40%. Rests for 60 seconds
  S.effect("gravemothers_embrace", {placeholder: true})

  // Hollowing cannot build past two stacks
  S.effect("hollow_resolve", {placeholder: true})

  // Every kill heals one heart
  S.effect("gravebloom_harvest", {placeholder: true})

  // Standing still for 2 seconds grants Regeneration
  S.effect("rootbound_stance", {placeholder: true})

  // A blow of 3 hearts or more bursts outward: 5 damage to enemies within 3.5 blocks. Re-forms in 3 seconds
  S.effect("shatterguard", {placeholder: true})

  // Cinderbrand cannot stack on you and lasts half as long
  S.effect("ashwalkers_tread", {placeholder: true})

  // While you are burning or branded, all damage you deal is 20% higher
  S.effect("molten_heart", {placeholder: true})

  // Every fifth melee hit bursts into a ring of fire: 6 damage to enemies within 4 blocks
  S.effect("refrain", {placeholder: true})

  // A fatal blow leaves you at 4 hearts and sets nearby foes alight. Rests for 3 minutes
  S.effect("last_verse", {placeholder: true})

  // Breathe underwater, swim 60% faster, and dig underwater at full speed
  S.effect("tidecall", {placeholder: true})

  // Undertow cannot stack on you and lasts half as long
  S.effect("slipskin", {placeholder: true})

  // A blow of 4 hearts or more leaves you unharmable for 1.5 seconds. Rests for 20 seconds
  S.effect("bearers_shell", {placeholder: true})

  // You cannot be blinded or darkened. Under water you see as if by day
  S.effect("keepers_lamp", {placeholder: true})

  // Whatever strikes you is lit for 5 seconds. You deal 25% more damage to anything lit
  S.effect("guiding_light", {placeholder: true})

  // Whatever strikes you in melee gains 2 Stillness
  S.effect("rimeguard", {placeholder: true})

  // A fifth of the melee damage you take is dealt back
  S.effect("splinter", {placeholder: true})

  // Stillness lasts half as long on you and can never hold you
  S.effect("unhurried", {placeholder: true})

  // Your hits deal 30% more damage while you sprint
  S.effect("unfinished_charge", {placeholder: true})

  // Once a minute, a blow worth half your health or more is halved
  S.effect("keepers_minute", {placeholder: true})

  // Whatever strikes you in melee gains 2 Starbound
  S.effect("vowkeeper", {placeholder: true})

  // You take no fall damage, and Raised lasts half as long on you
  S.effect("starstep", {placeholder: true})

  // Starbound lasts half as long on you and can never raise you
  S.effect("grounded", {placeholder: true})

  // Your arrows and other projectiles deal 30% more damage
  S.effect("starshot", {placeholder: true})

  // Once every two minutes, a harmful effect about to be put on you is refused
  S.effect("heard", {placeholder: true})

  // Faltering cannot be put on you
  S.effect("unweighed", {placeholder: true})

  // While your feet are off the ground, you take 20% less damage
  S.effect("coiled", {placeholder: true})

  // Below half health, your blows land 25% harder
  S.effect("balance", {placeholder: true})

  // One hit in seven is not there at all (then 4 seconds before it can happen again)
  S.effect("nullward", {placeholder: true})

  // The Unmaking cannot be put on you
  S.effect("unwritten", {placeholder: true})

  // Each kill heals 8% of your health, and your blows do 5% more for 10 seconds (up to 5 kills)
  S.effect("devouring", {placeholder: true})

  // Each blow eats one good effect off what it hits, and heals you 2 health when it does
  S.effect("hunger", {placeholder: true})

  // A harmful effect put on you is put on its sender instead (then 20 seconds before it can happen again)
  S.effect("reversal", {placeholder: true})

  // +3 hearts, and 10% less damage from everything
  S.effect("worlds_ward", {placeholder: true})

  // +2 hearts; bosses deal 15% less damage to you, and you deal 10% more to them
  S.effect("conqueror", {placeholder: true})

  // +5% damage of every kind; a hit of a different kind from your last is 15% stronger
  S.effect("seekers_edge", {placeholder: true})

  // Nothing harmful can be put on you; +4 hearts, +25% damage, 15% faster, and you can fly
  S.effect("one", {placeholder: true})

  // +10% melee damage, +10% attack speed
  S.effect("edge_essence", {placeholder: true})

  // +10% ranged damage; bows draw 20% faster
  S.effect("draw_essence", {placeholder: true})

  // +10% magic damage; a magic hit has a 10% chance to end the cooldown
  S.effect("word_essence", {placeholder: true})

  // +15% melee damage, +15% attack speed; blows heal 4% of the damage they deal
  S.effect("bladesworn", {placeholder: true})

  // +15% ranged damage; bows draw 30% faster; 15% of shots deal half again
  S.effect("farsight", {placeholder: true})

  // +15% magic damage; 15% more chance a magic hit ends the cooldown
  S.effect("invoker", {placeholder: true})

  // +2 hearts, +2 armour; 25% less knockback
  S.effect("hearthward", {placeholder: true})

  // +4 hearts, +4 armour, +2 toughness; never knocked back; 8% less damage; a shield of 8 hearts below 30% health (once a minute)
  S.effect("bulwark", {placeholder: true})

  // +10% speed; walk up whole blocks; fall 3 blocks further safely
  S.effect("wayfarers_step", {placeholder: true})

  // +15% speed; a second jump in the air; jump 20% higher; no fall damage; swim 30% faster
  S.effect("wayfarer", {placeholder: true})

  // Hold jump while falling to glide; no fall damage
  S.effect("tidewing", {placeholder: true})

  // Fly for 8 seconds; the gauge refills on the ground (not during a boss fight)
  S.effect("skybound", {placeholder: true})

  // Dig 20% faster; reach 1 block further; pulls items within 5 blocks
  S.effect("delvers_lamp", {placeholder: true})

  // Dig 40% faster; reach 2 blocks further; dig at full speed under water; pulls items and experience within 10 blocks; +2 luck
  S.effect("delver", {placeholder: true})

  // +10% speed; Slowness cannot take hold of you
  S.effect("pilgrim", {placeholder: true})
})()
