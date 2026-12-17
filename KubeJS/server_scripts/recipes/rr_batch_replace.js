// Batched "replace an input in the recipes that make X" helper (2026-12-12).
//
// event.replaceInput({ output: X }, ...) walks every recipe in the pack (~140k) once per call, so ~120 calls cost
// ~6 s per reload, and far more when memory is tight. This collects the swaps, walks the recipes once to find
// which recipes make which result, then applies each swap through a recipe ID filter (a direct lookup).
// Matching is the same as { output: X }; swaps on one recipe still run in script order, so chains
// (A -> B on one line, B -> C on a later line) still work.
// GT machine recipe types are skipped: replacing inputs on them throws in GTCEu and aborts the whole handler.
//
// Usage inside ServerEvents.recipes:
//   const swaps = rrBatchReplace(event, 'RR my_script')
//   swaps.add('mod:result', 'old_input', 'new_input')   // one per swap
//   swaps.apply()                                        // once, after the last add
var RRB_MatchInfo = Java.loadClass('dev.latvian.mods.kubejs.recipe.match.ReplacementMatchInfo')
var RRB_Optional = Java.loadClass('java.util.Optional')

// True for GT machine recipe types. r.type is a KubeJS function object and can't be turned into a string,
// so read the serializer key instead (exposed as getTypeKey, or kjs$getTypeKey on some builds).
function rrbIsGTRecipe(r) {
  var key = typeof r.getTypeKey == 'function' ? r.getTypeKey() : r.kjs$getTypeKey() //First to get the type of the recipe
  return String(key.location().getNamespace()) == 'gtceu' //locate any recipe under gtceu, and skip it
}

function rrBatchReplace(event, tag) {
  var swaps = []
  return {
    add: (result, oldInput, newInput) => {
      if (newInput === undefined || newInput === '' || !Item.exists(result)) {//skips any invalid input, and logs a warning to the console
        console.warn('[' + tag + '] skipped replace(' + result + ', ' + oldInput + ', ' + newInput + ')')
        return
      }
      swaps.push({ result: String(result), oldInput: oldInput, newInput: newInput })
    },
    apply: () => {
      if (swaps.length == 0) return
      var start = Date.now()
      var results = []
      var info = {}
      swaps.forEach(s => {
        if (info[s.result]) return
        results.push(s.result)
        info[s.result] = new RRB_MatchInfo(Ingredient.of(s.result), false, RRB_Optional.empty())
      })
      var anyResult = new RRB_MatchInfo(Ingredient.of(results), false, RRB_Optional.empty())

      // One walk over all recipes. The filter only records matches and always answers false.
      var hits = []
      var scanned = 0
      var errors = 0
      var firstError = ''
      event.forEachRecipe(cx => {
        scanned++
        try {
          var r = cx.recipe()
          if (!r.hasOutput(cx, anyResult) || rrbIsGTRecipe(r)) return false
          var makes = {}
          results.forEach(id => { if (r.hasOutput(cx, info[id])) makes[id] = true })
          hits.push({ id: String(r.getId()), makes: makes })
        } catch (e) {
          // A recipe that can't be checked is left alone (e.g. an ingredient whose mod config isn't loaded yet).
          errors++
          if (firstError == '') firstError = String(e)
        }
        return false
      }, r => {})
      if (errors > 0) console.warn('[' + tag + '] ' + errors + ' of ' + scanned + ' recipes could not be checked; first: ' + firstError)

      var applied = 0
      hits.forEach(h => {
        swaps.forEach(s => {
          if (!h.makes[s.result]) return
          event.replaceInput(h.id, s.oldInput, s.newInput)
          applied++
        })
      })
      console.info('[' + tag + '] ' + swaps.length + ' swaps, ' + scanned + ' recipes scanned, ' + hits.length + ' matched, ' +
        applied + ' swap applications in ' + (Date.now() - start) + ' ms')
    }
  }
}

// Remove recipes that use an input, without letting one bad ingredient abort the whole handler.
// event.remove({ input: X }) opens every recipe's ingredients; on the first world load some mods' custom
// ingredients read a server config that isn't loaded yet and throw, which aborts the handler that called it.
function rrSafeRemoveByInput(event, tag, input) {
  var match = new RRB_MatchInfo(Ingredient.of(input), false, RRB_Optional.empty())
  var ids = []
  var errors = 0
  var firstError = ''
  event.forEachRecipe(cx => {
    try {
      var r = cx.recipe()
      if (r.hasInput(cx, match)) ids.push(String(r.getId()))
    } catch (e) {
      errors++
      if (firstError == '') firstError = String(e)
    }
    return false
  }, r => {})
  ids.forEach(id => event.remove(id))
  console.info('[' + tag + '] removed ' + ids.length + ' recipes using ' + input +
    (errors > 0 ? ' (' + errors + ' recipes could not be checked; first: ' + firstError + ')' : ''))
}
