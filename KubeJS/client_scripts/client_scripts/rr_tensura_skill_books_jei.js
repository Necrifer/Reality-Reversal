// Skill Study Books (tensura_skill_books 2.2.3) in JEI (2026-12-12, see migration/tensura-fixes-20261212/CHANGES.md).
// The mod puts one study book per registered skill (534 in this pack) plus 12 random-category books (ALL + 11 categories) into its creative
// tabs, so JEI lists ~546 books. Every book is drawn by an item decorator with its own skill-icon texture (no batching),
// and before rr_compat 1.2.34 each draw also asked the ResourceManager whether that texture exists, every frame.
// The rr_compat fix (SkillBookIconPresenceCacheMixin) removes the per-frame lookup; this script also hides the
// per-skill books from JEI, keeping the random-category books. Exact books still work everywhere else:
// /give, FTB Quests item rewards, creative tabs. Set RR_SKILL_BOOKS_HIDE_EXACT to false to show them all again.
const RR_SKILL_BOOKS_HIDE_EXACT = true

if (RR_SKILL_BOOKS_HIDE_EXACT && Platform.isLoaded('tensura_skill_books')) {
  RecipeViewerEvents.removeEntries('item', event => {
    const DataComponents = Java.loadClass('net.minecraft.core.component.DataComponents')
    const book = Item.of('tensura_skill_books:skill_study_book').getItem()
    event.remove(stack => {
      if (!stack.getItem().equals(book)) return false
      const data = stack.get(DataComponents.CUSTOM_DATA)
      return data != null && data.contains('skill_id')
    })
  })
}
