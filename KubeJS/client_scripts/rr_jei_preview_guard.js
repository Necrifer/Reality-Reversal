// Preserve the native JEI sorting cache repair after moving Nexus geometry to GT.
// The adapter must implement EVERY ISortingConfig method: a method missing from a JavaAdapter silently returns null.
// JEI 19.76 / MezzConfig 0.7.1 added getSnapshot; without it, JEI crashed on restart after /reload (2026-12-08).
// After a JEI or MezzConfig update, compare ISortingConfig's methods with the adapter below.
// Built outside the event handler on purpose: closures made inside it kept the event, and through its registration
// JEI's helpers and whole recipe index, alive for the rest of the session (the adapter stays bound in JEI).
function rrCreateJeiSortingAdapter(delegate, kind) {
  var HashMap = Java.loadClass('java.util.HashMap');
  var ArrayList = Java.loadClass('java.util.ArrayList');
  var List = Java.loadClass('java.util.List');
  var Collections = Java.loadClass('java.util.Collections');
  var Supplier = Java.loadClass('java.util.function.Supplier');
  var SortingConfig = Java.loadClass('net.mezzdev.config.api.sorting.ISortingConfig');
  var adapter;
  var pool = new HashMap();
  var normalized = null;
  var stats = {kind: kind, complete: true, passed: true, visibility_calls: 0, comparator_calls: 0,
    stable_input_hits: 0, input_rebuilds: 0, canonical_value_count: 0, last_input_size: 0};
  var canonical = function (value) {
    var known = pool.get(value);
    return known == null ? value : known;
  };
  var normalize = function (values) {
    // Native List.equals compares values without crossing Rhino once per category.
    var input = values instanceof List ? values : new ArrayList(values);
    if (normalized != null && normalized.equals(input)) {
      stats.stable_input_hits++;
      return normalized;
    }
    var nextPool = new HashMap();
    var next = new ArrayList();
    input.forEach(function (value) {
      var stable = canonical(value);
      next.add(stable);
      nextPool.put(stable, stable);
    });
    pool = nextPool;
    normalized = Collections.unmodifiableList(next);
    stats.input_rebuilds++;
    stats.canonical_value_count = pool.size();
    stats.last_input_size = normalized.size();
    return normalized;
  };
  var canonicalOrder = function (values) {
    var result = new ArrayList();
    new ArrayList(values).forEach(function (value) { result.add(canonical(value)); });
    return result;
  };
  adapter = new JavaAdapter(SortingConfig, Supplier, {
    getSortedValues: function (values) { return delegate.getSortedValues(normalize(values)); },
    getDefaultSortedValues: function (values) { return delegate.getDefaultSortedValues(normalize(values)); },
    setSortedValues: function (values, sorted) { return delegate.setSortedValues(normalize(values), canonicalOrder(sorted)); },
    getSnapshot: function (values) { return delegate.getSnapshot(normalize(values)); },
    getComparator: function (values) { stats.comparator_calls++; return delegate.getComparator(normalize(values)); },
    isVisible: function (values, value) { stats.visibility_calls++; return delegate.isVisible(normalize(values), canonical(value)); },
    allowsRemovingValues: function () { return delegate.allowsRemovingValues(); },
    addChangeListener: function (listener) { return delegate.addChangeListener(listener); },
    setLegacyMigration: function (paths, migrator) { delegate.setLegacyMigration(paths, migrator); return adapter; },
    get: function () { return JSON.stringify(stats); }
  });
  return adapter;
}

RecipeViewerEvents.addInformation('item', function (event) {
  // This shared event also runs for EMI, which has no JEI sorting holder. Without JEI its event class can't be used.
  if (!Platform.isLoaded('jei')) return;
  var InformationEvent = Java.loadClass('dev.latvian.mods.kubejs.integration.jei.JEIAddInformationKubeEvent');
  if (!(event instanceof InformationEvent)) return;
  var receipt = {complete: false, passed: false, phase: 'RecipeViewerEvents.addInformation/item',
    source_script: 'client_scripts:rr_jei_preview_guard.js'};
  try {
  var Reflection = Java.loadClass('net.yxiao233.appliedjs.utils.ReflectionUtil');
  var Map = Java.loadClass('java.util.Map');
  var List = Java.loadClass('java.util.List');
  var ArrayList = Java.loadClass('java.util.ArrayList');
  var HashMap = Java.loadClass('java.util.HashMap');
  var Collections = Java.loadClass('java.util.Collections');
  var Supplier = Java.loadClass('java.util.function.Supplier');
  var SortingConfig = Java.loadClass('net.mezzdev.config.api.sorting.ISortingConfig');
  var RecipeRegistrationApi = Java.loadClass('mezz.jei.api.registration.IRecipeRegistration');
  var RecipeRegistration = Java.loadClass('mezz.jei.library.load.registration.RecipeRegistration');
  var RecipeManager = Java.loadClass('mezz.jei.library.recipes.RecipeManagerInternal');
  var CategorySorting = Java.loadClass('mezz.jei.library.config.RecipeCategorySortingConfig');
  var registration = Reflection.getPrivateField('registration', RecipeRegistrationApi, event, InformationEvent);
  var manager = Reflection.getPrivateField('recipeManager', RecipeManager, registration, RecipeRegistration);
  var sortingHolder = Reflection.getPrivateField('recipeCategorySortingConfig', CategorySorting, manager, RecipeManager);
  var delegate = Reflection.getPrivateField('sortingConfig', SortingConfig, sortingHolder, CategorySorting);
  if (registration == null || manager == null || sortingHolder == null || delegate == null) {
    throw new Error('Active JEI sorting holder is unavailable.');
  }
  var kindPrefix = 'rr_jei_sorting_input_cache_';
  var kind = kindPrefix + 'v2';
  var adapter;
  var boundKind = delegate instanceof Supplier ? String(JSON.parse(String(delegate.get())).kind) : '';
  if (boundKind === kind) {
    adapter = delegate;
  } else if (boundKind.indexOf(kindPrefix) === 0) {
    // An adapter from an older version of this script is bound (only possible within one session); its inner
    // config cannot be reached, and wrapping it would keep its missing methods. A game restart replaces it.
    throw new Error('Outdated JEI sorting adapter ' + boundKind + ' is bound; restart the game.');
  } else {
    adapter = rrCreateJeiSortingAdapter(delegate, kind);
    Reflection.setPrivateField('sortingConfig', SortingConfig, sortingHolder, CategorySorting, adapter);
  }
  var rebound = Reflection.getPrivateField('sortingConfig', SortingConfig, sortingHolder, CategorySorting);
  if (rebound !== adapter || !(rebound instanceof Supplier)) throw new Error('JEI sorting adapter binding failed.');
  receipt.sorting_identity_guard = {kind: kind, complete: true, passed: true, holder_bound: true};
  receipt.complete = true;
  receipt.passed = true;
  console.info('[RR_JEI_SORTING_GUARD] ' + JSON.stringify(receipt));
  } catch (error) {
    receipt.complete = true;
    receipt.failure = String(error);
    console.info('[RR_JEI_SORTING_GUARD] ' + JSON.stringify(receipt));
    throw error;
  }
});
