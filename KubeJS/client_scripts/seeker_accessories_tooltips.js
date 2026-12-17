// Tooltips for the Seeker accessories (startup_scripts/seeker_accessories), the same design as Divinity Seeker:
//   client/AccessoryTooltips + EmberBridge  the NAME drawn by Ember's Text API (moving gradient, wave, neon, Cinzel font
//                                           by tier), a TIER line under it, and the box border in the tier's colours
//   SeekerAccessoryItem.appendHoverText     the EFFECT lines: a ◆ in the item's colour, wrapped at 50 letters; more than
//                                           8 effects are folded (own + "Carries every effect of:"), Shift pages through all
//   kubejs/assets/kubejs/tooltipoverhaul/custom_frames.json  Tooltip Overhaul's frames for the Forces and Souls
// Tiers and colours: global.RRSeekerText.tiers (from AccessoryTier.java). Effects not coded yet end in "(not yet active)".
;(function () {
  var S = global.RRSeeker, T = global.RRSeekerText
  if (!S || !T) return
  var EventPriority = Java.loadClass('net.neoforged.bus.api.EventPriority')
  var ItemTooltipEvent = Java.loadClass('net.neoforged.neoforge.event.entity.player.ItemTooltipEvent')
  var TooltipColor = Java.loadClass('net.neoforged.neoforge.client.event.RenderTooltipEvent$Color')
  var Component = Java.loadClass('net.minecraft.network.chat.Component')
  var Style = Java.loadClass('net.minecraft.network.chat.Style')
  var ChatFormatting = Java.loadClass('net.minecraft.ChatFormatting')
  var ResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation')
  var BuiltInRegistries = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
  var Ember = null
  try {
    var Facade = Java.loadClass('net.tysontheember.emberstextapi.integration.EmbersTextFacade')
    Ember = Facade.INSTANCE || Facade
  } catch (e) { console.warn('[seeker tooltips] Ember\'s Text API not found: plain names') }
  var CINZEL = ResourceLocation.parse('emberstextapi:cinzel'), CINZEL_BOLD = ResourceLocation.parse('emberstextapi:cinzel_bold')
  var FOLD_OVER = 8, PAGE = 10
  var failed = false

  function idOf(stack) {
    var rl = BuiltInRegistries.ITEM.getKey(stack.getItem())
    return String(rl.getNamespace()) === 'kubejs' ? String(rl.getPath()) : null
  }
  function hex(c) { var s = (c & 0xFFFFFF).toString(16).toUpperCase(); while (s.length < 6) s = '0' + s; return s }
  function hexes(p) { return p.map(hex).join(',') }
  // KubeJS's type wrappers make Rhino call overloaded methods ambiguous even for exact argument types
  // (withStyle(Style) vs withStyle(ChatFormatting), Style.withColor(TextColor) vs (ChatFormatting) vs (int)).
  // Only single-overload methods are used: MutableComponent.withColor(int), setStyle(Style), Style.applyTo(Style),
  // getSiblings().add(Component) (what append(Component) does inside).
  function colour(c) { return Component.empty().withColor(c & 0xFFFFFF).getStyle() }
  function styled(component, style) { return component.setStyle(style.applyTo(component.getStyle())) }
  function join(parent, child) { parent.getSiblings().add(child); return parent }
  function grand(tier) { return tier === 'greater_soul' || tier === 'signature' || tier === 'relic' || tier === 'hitless' }

  // ---- the name and the tier line (EmberBridge) ---------------------------------------------------
  function emberName(text, tier, p, herald) {
    var effects = [], style = colour(p[0]).withItalic(false)
    if (tier === 'force') effects.push('grad colors=' + hexes(p) + ' cyclic=true f=0.4')
    else if (tier === 'remnant') effects.push('grad colors=' + hexes(p) + ' cyclic=true f=0.6', 'pulse a=0.25 f=0.8')
    else if (tier === 'soul') effects.push('grad colors=' + hexes(p) + ' cyclic=true f=0.8', 'wave a=0.35 f=0.7')
    else if (grand(tier)) {
      effects.push('grad colors=' + hexes(p) + ' cyclic=true f=1.0', 'neon c=' + hex(p[0]), 'wave a=0.5 f=0.8',
        herald ? 'glitch' : 'pulse a=0.2 f=0.6')
      style = style.withFont(tier === 'signature' ? CINZEL_BOLD : CINZEL).withBold(tier === 'signature')
    } else if (tier === 'the_one') {
      effects.push('grad colors=' + hexes(p) + ' cyclic=true f=1.4', 'neon c=FFFFFF', 'wave a=0.6 f=1.0')
      style = style.withFont(CINZEL_BOLD).withBold(true)
    }
    return Ember.style(styled(Component.literal(text), style), effects)
  }
  function emberBanner(text, p) {
    return Ember.style(styled(Component.literal(text), colour(p[0]).withItalic(true)), ['grad colors=' + hexes(p) + ' cyclic=true f=0.3'])
  }

  // Without Ember: AccessoryTooltips' own letter-by-letter colours (moves because tooltips are rebuilt every frame).
  function mix(a, b, t) {
    t = Math.max(0, Math.min(1, t))
    var r = Math.round(((a >> 16) & 255) * (1 - t) + ((b >> 16) & 255) * t)
    var g = Math.round(((a >> 8) & 255) * (1 - t) + ((b >> 8) & 255) * t)
    var bl = Math.round((a & 255) * (1 - t) + (b & 255) * t)
    return (r << 16) | (g << 8) | bl
  }
  function shade(c, k) {
    return (Math.min(255, Math.floor(((c >> 16) & 255) * k)) << 16) | (Math.min(255, Math.floor(((c >> 8) & 255) * k)) << 8) | Math.min(255, Math.floor((c & 255) * k))
  }
  function flow(p, x, loop) {
    var n = p.length, f = x - Math.floor(x), at, i
    if (!loop) {
      f = f < 0.5 ? f * 2 : 2 - f * 2
      at = f * (n - 1); i = Math.min(n - 2, Math.floor(at))
      return mix(p[i], p[i + 1], at - i)
    }
    at = f * n; i = Math.floor(at) % n
    return mix(p[i], p[(i + 1) % n], at - Math.floor(at))
  }
  function plainName(text, tier, p, t) {
    var top = tier === 'the_one', bold = grand(tier) || top
    var speed = tier === 'force' ? 0.15 : tier === 'soul' || tier === 'remnant' ? 0.3 : top ? 0.7 : 0.45
    var spread = top ? 0.07 : 0.045, shineAt = (t * 9) % (text.length + 14) - 4
    var out = Component.empty()
    for (var i = 0; i < text.length; i++) {
      var c = flow(p, i * spread - t * speed, tier !== 'force')
      if (tier !== 'force' && Math.abs(i - shineAt) < 2) c = mix(c, 0xFFFFFF, 0.75 * (1 - Math.abs(i - shineAt) / 2))
      join(out, styled(Component.literal(text.charAt(i)), colour(c).withBold(bold).withItalic(false)))
    }
    return out
  }
  function plainBanner(text, tier, p, t) {
    if (tier === 'force' || tier === 'remnant') return styled(Component.literal(text), colour(shade(p[0], 0.8)).withItalic(true))
    var out = Component.empty()
    for (var i = 0; i < text.length; i++) {
      join(out, styled(Component.literal(text.charAt(i)), colour(shade(flow(p, i * 0.03 - t * 0.2, true), 0.85)).withItalic(true)))
    }
    return out
  }

  // ---- the effect lines (SeekerAccessoryItem.appendHoverText) ----------------------------------------
  function wrap(text, width) {
    var lines = []
    String(text).split('\n').forEach(function (para) {
      var line = ''
      para.split(' ').forEach(function (word) {
        if (line.length > 0 && line.length + 1 + word.length > width) { lines.push(line); line = '' }
        line += (line.length > 0 ? ' ' : '') + word
      })
      lines.push(line)
    })
    return lines
  }
  // Applies ChatFormatting values through a Style (see styled()).
  function fmt(component) {
    var style = Style.EMPTY
    for (var i = 1; i < arguments.length; i++) style = style.applyFormat(arguments[i])
    return styled(component, style)
  }
  function effectLines(out, effect, format, mark) {
    var d = S.effects[effect], text = (d && d.text) || T.effects[effect] || effect, off = !S.active(effect)
    if (off) text += ' (not yet active)'
    wrap(text, 50).forEach(function (l, i) {
      var body = Component.literal(l)
      body = off ? fmt(body, ChatFormatting.DARK_GRAY, ChatFormatting.ITALIC) : fmt(body, format)
      if (mark == null) out.push(join(Component.literal(i === 0 ? '' : '  '), body))
      else out.push(join(styled(Component.literal(i === 0 ? '◆ ' : '   '), colour(mark)), body))
    })
  }
  function body(def, palette, shift) {
    var out = [], mark = palette ? palette[0] : null, also = palette ? palette[1] : null, fx = def.effects
    if (fx.length <= FOLD_OVER) {
      fx.forEach(function (e) { effectLines(out, e, ChatFormatting.GRAY, mark) })
    } else if (!shift) {
      fx.slice(0, def.own).forEach(function (e) { effectLines(out, e, ChatFormatting.GOLD, mark) })
      if (def.carries && def.carries.length) {
        out.push(fmt(Component.literal(T.ui.carries), ChatFormatting.GRAY))
        def.carries.forEach(function (c) {
          var name = Component.literal(S.items[c] ? S.items[c].name : c)
          out.push(join(Component.literal('  '), also == null ? fmt(name, ChatFormatting.DARK_AQUA) : styled(name, colour(also))))
        })
      }
      out.push(fmt(Component.literal(T.ui.hold_shift.replace('%s', fx.length)), ChatFormatting.DARK_GRAY))
    } else {
      var pages = Math.ceil(fx.length / PAGE), page = Math.floor(Date.now() / 3000) % pages
      var from = page * PAGE, to = Math.min(fx.length, from + PAGE)
      out.push(fmt(Component.literal(T.ui.effects_page.replace('%s', from + 1).replace('%s', to).replace('%s', fx.length)), ChatFormatting.DARK_GRAY))
      fx.slice(from, to).forEach(function (e) { effectLines(out, e, ChatFormatting.GRAY, mark) })
    }
    return out
  }

  // LOW, as in Divinity Seeker: after other mods' lines, so the tier line sits directly under the name.
  NativeEvents.onEvent(EventPriority.LOW, ItemTooltipEvent, function (event) {
    try {
      var stack = event.getItemStack(), id = idOf(stack), def = id ? S.items[id] : null
      if (!def) return
      var tooltip = event.getToolTip(), tierDef = T.tiers[id], at = 1
      if (tooltip.isEmpty()) return
      var palette = tierDef ? tierDef[1] : null
      if (tierDef) {
        var tier = tierDef[0], text = String(stack.getHoverName().getString()), banner = T.tierNames[tier] || tier
        var herald = id === 'heralds_hunger', t = Date.now() / 1000
        if (Ember) {
          tooltip.set(0, emberName(text, tier, palette, herald))
          tooltip.add(1, emberBanner(banner, palette))
        } else {
          tooltip.set(0, plainName(text, tier, palette, t))
          tooltip.add(1, plainBanner(banner, tier, palette, t))
        }
        at = 2
      }
      body(def, palette, event.getFlags().hasShiftDown()).forEach(function (line, i) { tooltip.add(at + i, line) })
    } catch (e) {
      if (!failed) { failed = true; console.error('[seeker tooltips] ' + e) }
    }
  })

  // The box: border (and for the grand tiers, background) in the tier's colours (AccessoryTooltips.box).
  // Tooltip Overhaul draws its own frames for the items in custom_frames.json.
  function argb(a, rgb) { return ((a << 24) | (rgb & 0xFFFFFF)) | 0 }
  NativeEvents.onEvent(TooltipColor, function (event) {
    try {
      var stack = event.getItemStack()
      if (stack.isEmpty()) return
      var id = idOf(stack), tierDef = id ? T.tiers[id] : null
      if (!tierDef) return
      var tier = tierDef[0], p = tierDef[1], t = Date.now() / 1000
      if (tier === 'force') {
        event.setBorderStart(argb(0xD0, p[0])); event.setBorderEnd(argb(0x90, p[1]))
      } else if (tier === 'soul' || tier === 'remnant') {
        var sp = tier === 'soul' ? 0.25 : 0.3
        event.setBorderStart(argb(0xE0, flow(p, t * sp, true))); event.setBorderEnd(argb(0xA0, flow(p, t * sp + 0.5, true)))
      } else if (grand(tier)) {
        var pulse = 0.75 + 0.25 * Math.sin(t * 3)
        event.setBorderStart(argb(0xF0, shade(flow(p, t * 0.45, true), pulse)))
        event.setBorderEnd(argb(0xC0, shade(flow(p, t * 0.45 + 0.5, true), pulse)))
        event.setBackgroundStart(argb(0xF0, 0x100A14)); event.setBackgroundEnd(argb(0xF0, 0x080510))
      } else if (tier === 'the_one') {
        event.setBorderStart(argb(0xFF, flow(p, t * 0.6, true))); event.setBorderEnd(argb(0xFF, flow(p, t * 0.6 + 0.5, true)))
        event.setBackgroundStart(argb(0xF4, 0x140A24)); event.setBackgroundEnd(argb(0xF4, 0x050210))
      }
    } catch (e) {
      if (!failed) { failed = true; console.error('[seeker tooltips] box: ' + e) }
    }
  })
})()

ClientEvents.lang('en_us', function (event) {
  event.add('curios.identifier.seeker_accessory', 'Seeker')
})
