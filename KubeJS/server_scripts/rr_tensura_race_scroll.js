// Tensura: kubejs:race_awakening_scroll opens the race menu for players still on the placeholder
// Human race (set in startup_scripts/rr_tensura_delayed_race.js). It repeats what Tensura's
// first login does (ReincarnationMenu.checkForFirstLogin), apart from setting the race.
// The scroll is not used up (test item).
// The right-click itself is caught in startup_scripts/rr_tensura_delayed_race.js (HIGHEST priority native
// event), which calls global.rrServerHooks.rrRaceScrollUse below: ItemEvents.rightClicked never fired because
// another mod cancels the right-click first (2026-12-09).
(function () {
  const PENDING = 'rr_tensura_race_pending'
  const OPENED = 'rr_tensura_race_menu_opened'

  const tensura = () => ({
    storages: Java.loadClass('io.github.manasmods.tensura.storage.TensuraStorages'),
    menu: Java.loadClass('io.github.manasmods.tensura.menu.ReincarnationMenu'),
    rules: Java.loadClass('io.github.manasmods.tensura.world.TensuraGameRules'),
    menus: Java.loadClass('dev.architectury.registry.menu.MenuRegistry'),
    provider: Java.loadClass('net.minecraft.world.SimpleMenuProvider'),
    component: Java.loadClass('net.minecraft.network.chat.Component')
  })

  // Opens the menu exactly as the first login does: not "change race only", no custom AP/MP.
  const openMenu = (T, player) => {
    player.setInvulnerable(true)
    T.storages.getPlayerDataFrom(player).setInResetProgress(1)
    const provider = new T.provider((id, inventory, p) => new T.menu(id, inventory, p),
      T.component.translatable('tensura.reincarnation'))
    T.menus.openExtendedMenu(player, provider, buf => {
      buf.writeBoolean(false)
      buf.writeInt(0)
      buf.writeFloat(0)
      buf.writeFloat(0)
    })
  }

  global.rrServerHooks.rrRaceScrollUse = player => {
    const data = player.persistentData
    const T = tensura()
    const inProgress = T.storages.getPlayerDataFrom(player).getInResetProgress() !== 0

    // The menu was submitted: Tensura resets inResetProgress to 0.
    if (data.getBoolean(PENDING) && data.getBoolean(OPENED) && !inProgress) {
      data.remove(PENDING)
      data.remove(OPENED)
    }
    if (!data.getBoolean(PENDING)) {
      player.setStatusMessage(Text.of('You have already chosen your race.').red())
      return
    }
    // Menu closed without a pick: just reopen it.
    if (data.getBoolean(OPENED)) {
      openMenu(T, player)
      return
    }

    const rules = player.serverLevel().getGameRules()
    if (rules.getBoolean(T.rules.RIMURU_MODE)) {
      T.menu.reincarnateAsRimuru(player)
      data.remove(PENDING)
      return
    }
    // skillBeforeRace: Tensura rolls the unique skill before the menu (the race is already Human).
    if (rules.getBoolean(T.rules.SKILL_BEFORE_RACE) && !rules.getBoolean(T.rules.NO_UNIQUE_START)) {
      T.menu.grantUniqueSkill(player)
    }
    openMenu(T, player)
    T.menu.grantLearningResistance(player)
    data.putBoolean(OPENED, true)
  }
})()
