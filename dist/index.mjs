"use client";
import { jsx as e, jsxs as r, Fragment as qe } from "react/jsx-runtime";
import Je, { createContext as ka, useContext as Na, useState as x, useEffect as we, useCallback as St, useMemo as Pe, memo as Ca, useRef as Sa, forwardRef as Vt } from "react";
import { Monitor as _a, Cpu as Ma, Box as _r, Zap as Pa, RefreshCw as _t, X as De, Search as lt, Loader2 as Ue, Download as qt, HardDrive as Mr, Image as Pr, FolderPlus as Ar, List as Aa, LayoutGrid as Tr, ChevronDown as jr, ChevronRight as Ir, Folder as Ta, MoveRight as ja, Terminal as Rr, Trash2 as Mt, Plus as $r, ClipboardPaste as Ia, Layers as Lr, Settings as Er, Copy as Fr, Scissors as Ra, EyeOff as $a, Pin as La, Minimize2 as Or, ArrowRightLeft as Ea, Palette as Fa, Maximize2 as Oa, PenSquare as za, MessageCircleQuestion as mr, BookOpen as zr, Github as Ba, ExternalLink as Br, Sparkles as Ct, Package as pr, FolderTree as Ga, Play as Gr, Wrench as Ur, Activity as Ua, Filter as Da, ShieldCheck as Ht, Clipboard as Ka, Save as Dr, RotateCcw as Ha, User as hr, SlidersHorizontal as Wa, Keyboard as Kr, Puzzle as Hr, Info as Va, Globe as ur, Grid as qa, Layout as Ja, KeyRound as Qa, RefreshCcw as br, Star as Ya, TrendingUp as Xa, Briefcase as Za, Video as eo, Headphones as to, MessageSquare as ro, FolderSync as ao, Upload as oo, Bot as so, MonitorPlay as no, Server as lo, Network as io } from "lucide-react";
import { NodeResizer as co, Handle as gr, Position as fr, useStore as mo, BaseEdge as po } from "@xyflow/react";
const Wr = {
  id: "deep-space",
  name: "Deep Space Premium",
  colors: {
    primary: "#6366f1",
    // Indigo
    secondary: "#a855f7",
    // Purple
    backgroundMaster: "#050510",
    backgroundApp: "#0a0a1a",
    backgroundGlass: "rgba(10, 10, 26, 0.6)",
    textPrimary: "#ffffff",
    textSecondary: "#94a3b8",
    accent: "#22d3ee",
    // Cyan
    accentGlow: "rgba(34, 211, 238, 0.3)",
    border: "rgba(255, 255, 255, 0.1)",
    success: "#10b981",
    error: "#f43f5e",
    warning: "#f59e0b"
  },
  typography: {
    fontFamily: '"Inter", sans-serif',
    headingFont: '"Outfit", sans-serif',
    googleFonts: ["Inter:wght@300;400;500;700", "Outfit:wght@400;600;800", "JetBrains+Mono:wght@400;700"]
  },
  effects: {
    glassBlur: "16px",
    borderRadius: "16px",
    transitionSpeed: "0.3s",
    glowIntensity: "0.5"
  }
}, Vr = ka({
  theme: Wr,
  setTheme: () => {
  },
  isLoading: !1
}), qs = () => Na(Vr), ho = (t) => {
  if (typeof document > "u" || !t.length) return;
  const a = t.join("&family="), o = "ms-google-fonts";
  let s = document.getElementById(o);
  const i = `https://fonts.googleapis.com/css2?family=${a}&display=swap`;
  if (s) {
    if (s.href === i) return;
    s.href = i;
  } else
    s = document.createElement("link"), s.id = o, s.rel = "stylesheet", s.href = i, document.head.appendChild(s);
}, Js = ({ children: t, apiEndpoint: a }) => {
  const [o, s] = x(Wr), [i, l] = x(!1), c = (d) => {
    if (typeof document > "u") return;
    const m = document.documentElement;
    d.typography.googleFonts && ho(d.typography.googleFonts), m.style.setProperty("--ms-primary", d.colors.primary), m.style.setProperty("--ms-secondary", d.colors.secondary), m.style.setProperty("--ms-bg-master", d.colors.backgroundMaster), m.style.setProperty("--ms-bg-app", d.colors.backgroundApp), m.style.setProperty("--ms-bg-glass", d.colors.backgroundGlass), m.style.setProperty("--ms-text-primary", d.colors.textPrimary), m.style.setProperty("--ms-text-secondary", d.colors.textSecondary), m.style.setProperty("--ms-accent", d.colors.accent), m.style.setProperty("--ms-accent-glow", d.colors.accentGlow), m.style.setProperty("--ms-border", d.colors.border), m.style.setProperty("--ms-success", d.colors.success), m.style.setProperty("--ms-error", d.colors.error), m.style.setProperty("--ms-warning", d.colors.warning), m.style.setProperty("--ms-font-family", d.typography.fontFamily), m.style.setProperty("--ms-heading-font", d.typography.headingFont || d.typography.fontFamily), m.style.setProperty("--ms-glass-blur", d.effects.glassBlur), m.style.setProperty("--ms-border-radius", d.effects.borderRadius), m.style.setProperty("--ms-transition-speed", d.effects.transitionSpeed), m.style.setProperty("--ms-glow-intensity", d.effects.glowIntensity);
  }, h = (d) => {
    s(d), c(d);
  };
  return we(() => {
    if (c(o), a) {
      const d = async () => {
        try {
          l(!0);
          const k = await fetch(a);
          if (k.ok) {
            const M = await k.json();
            h(M);
          }
        } catch (k) {
          console.error("[ModuSnap UI Kit] Failed to fetch global theme", k);
        } finally {
          l(!1);
        }
      };
      d();
      const m = setInterval(d, 5e3);
      return () => clearInterval(m);
    }
  }, [a]), /* @__PURE__ */ e(Vr.Provider, { value: { theme: o, setTheme: h, isLoading: i }, children: t });
};
function qr(t) {
  var a, o, s = "";
  if (typeof t == "string" || typeof t == "number") s += t;
  else if (typeof t == "object") if (Array.isArray(t)) {
    var i = t.length;
    for (a = 0; a < i; a++) t[a] && (o = qr(t[a])) && (s && (s += " "), s += o);
  } else for (o in t) t[o] && (s && (s += " "), s += o);
  return s;
}
function mt() {
  for (var t, a, o = 0, s = "", i = arguments.length; o < i; o++) (t = arguments[o]) && (a = qr(t)) && (s && (s += " "), s += a);
  return s;
}
const uo = (t, a) => {
  const o = new Array(t.length + a.length);
  for (let s = 0; s < t.length; s++)
    o[s] = t[s];
  for (let s = 0; s < a.length; s++)
    o[t.length + s] = a[s];
  return o;
}, bo = (t, a) => ({
  classGroupId: t,
  validator: a
}), Jr = (t = /* @__PURE__ */ new Map(), a = null, o) => ({
  nextPart: t,
  validators: a,
  classGroupId: o
}), Pt = "-", xr = [], go = "arbitrary..", fo = (t) => {
  const a = yo(t), {
    conflictingClassGroups: o,
    conflictingClassGroupModifiers: s
  } = t;
  return {
    getClassGroupId: (c) => {
      if (c.startsWith("[") && c.endsWith("]"))
        return xo(c);
      const h = c.split(Pt), d = h[0] === "" && h.length > 1 ? 1 : 0;
      return Qr(h, d, a);
    },
    getConflictingClassGroupIds: (c, h) => {
      if (h) {
        const d = s[c], m = o[c];
        return d ? m ? uo(m, d) : d : m || xr;
      }
      return o[c] || xr;
    }
  };
}, Qr = (t, a, o) => {
  if (t.length - a === 0)
    return o.classGroupId;
  const i = t[a], l = o.nextPart.get(i);
  if (l) {
    const m = Qr(t, a + 1, l);
    if (m) return m;
  }
  const c = o.validators;
  if (c === null)
    return;
  const h = a === 0 ? t.join(Pt) : t.slice(a).join(Pt), d = c.length;
  for (let m = 0; m < d; m++) {
    const k = c[m];
    if (k.validator(h))
      return k.classGroupId;
  }
}, xo = (t) => t.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
  const a = t.slice(1, -1), o = a.indexOf(":"), s = a.slice(0, o);
  return s ? go + s : void 0;
})(), yo = (t) => {
  const {
    theme: a,
    classGroups: o
  } = t;
  return wo(o, a);
}, wo = (t, a) => {
  const o = Jr();
  for (const s in t) {
    const i = t[s];
    Jt(i, o, s, a);
  }
  return o;
}, Jt = (t, a, o, s) => {
  const i = t.length;
  for (let l = 0; l < i; l++) {
    const c = t[l];
    vo(c, a, o, s);
  }
}, vo = (t, a, o, s) => {
  if (typeof t == "string") {
    ko(t, a, o);
    return;
  }
  if (typeof t == "function") {
    No(t, a, o, s);
    return;
  }
  Co(t, a, o, s);
}, ko = (t, a, o) => {
  const s = t === "" ? a : Yr(a, t);
  s.classGroupId = o;
}, No = (t, a, o, s) => {
  if (So(t)) {
    Jt(t(s), a, o, s);
    return;
  }
  a.validators === null && (a.validators = []), a.validators.push(bo(o, t));
}, Co = (t, a, o, s) => {
  const i = Object.entries(t), l = i.length;
  for (let c = 0; c < l; c++) {
    const [h, d] = i[c];
    Jt(d, Yr(a, h), o, s);
  }
}, Yr = (t, a) => {
  let o = t;
  const s = a.split(Pt), i = s.length;
  for (let l = 0; l < i; l++) {
    const c = s[l];
    let h = o.nextPart.get(c);
    h || (h = Jr(), o.nextPart.set(c, h)), o = h;
  }
  return o;
}, So = (t) => "isThemeGetter" in t && t.isThemeGetter === !0, _o = (t) => {
  if (t < 1)
    return {
      get: () => {
      },
      set: () => {
      }
    };
  let a = 0, o = /* @__PURE__ */ Object.create(null), s = /* @__PURE__ */ Object.create(null);
  const i = (l, c) => {
    o[l] = c, a++, a > t && (a = 0, s = o, o = /* @__PURE__ */ Object.create(null));
  };
  return {
    get(l) {
      let c = o[l];
      if (c !== void 0)
        return c;
      if ((c = s[l]) !== void 0)
        return i(l, c), c;
    },
    set(l, c) {
      l in o ? o[l] = c : i(l, c);
    }
  };
}, Wt = "!", yr = ":", Mo = [], wr = (t, a, o, s, i) => ({
  modifiers: t,
  hasImportantModifier: a,
  baseClassName: o,
  maybePostfixModifierPosition: s,
  isExternal: i
}), Po = (t) => {
  const {
    prefix: a,
    experimentalParseClassName: o
  } = t;
  let s = (i) => {
    const l = [];
    let c = 0, h = 0, d = 0, m;
    const k = i.length;
    for (let O = 0; O < k; O++) {
      const E = i[O];
      if (c === 0 && h === 0) {
        if (E === yr) {
          l.push(i.slice(d, O)), d = O + 1;
          continue;
        }
        if (E === "/") {
          m = O;
          continue;
        }
      }
      E === "[" ? c++ : E === "]" ? c-- : E === "(" ? h++ : E === ")" && h--;
    }
    const M = l.length === 0 ? i : i.slice(d);
    let g = M, L = !1;
    M.endsWith(Wt) ? (g = M.slice(0, -1), L = !0) : (
      /**
       * In Tailwind CSS v3 the important modifier was at the start of the base class name. This is still supported for legacy reasons.
       * @see https://github.com/dcastil/tailwind-merge/issues/513#issuecomment-2614029864
       */
      M.startsWith(Wt) && (g = M.slice(1), L = !0)
    );
    const N = m && m > d ? m - d : void 0;
    return wr(l, L, g, N);
  };
  if (a) {
    const i = a + yr, l = s;
    s = (c) => c.startsWith(i) ? l(c.slice(i.length)) : wr(Mo, !1, c, void 0, !0);
  }
  if (o) {
    const i = s;
    s = (l) => o({
      className: l,
      parseClassName: i
    });
  }
  return s;
}, Ao = (t) => {
  const a = /* @__PURE__ */ new Map();
  return t.orderSensitiveModifiers.forEach((o, s) => {
    a.set(o, 1e6 + s);
  }), (o) => {
    const s = [];
    let i = [];
    for (let l = 0; l < o.length; l++) {
      const c = o[l], h = c[0] === "[", d = a.has(c);
      h || d ? (i.length > 0 && (i.sort(), s.push(...i), i = []), s.push(c)) : i.push(c);
    }
    return i.length > 0 && (i.sort(), s.push(...i)), s;
  };
}, To = (t) => ({
  cache: _o(t.cacheSize),
  parseClassName: Po(t),
  sortModifiers: Ao(t),
  ...fo(t)
}), jo = /\s+/, Io = (t, a) => {
  const {
    parseClassName: o,
    getClassGroupId: s,
    getConflictingClassGroupIds: i,
    sortModifiers: l
  } = a, c = [], h = t.trim().split(jo);
  let d = "";
  for (let m = h.length - 1; m >= 0; m -= 1) {
    const k = h[m], {
      isExternal: M,
      modifiers: g,
      hasImportantModifier: L,
      baseClassName: N,
      maybePostfixModifierPosition: O
    } = o(k);
    if (M) {
      d = k + (d.length > 0 ? " " + d : d);
      continue;
    }
    let E = !!O, P = s(E ? N.substring(0, O) : N);
    if (!P) {
      if (!E) {
        d = k + (d.length > 0 ? " " + d : d);
        continue;
      }
      if (P = s(N), !P) {
        d = k + (d.length > 0 ? " " + d : d);
        continue;
      }
      E = !1;
    }
    const V = g.length === 0 ? "" : g.length === 1 ? g[0] : l(g).join(":"), J = L ? V + Wt : V, D = J + P;
    if (c.indexOf(D) > -1)
      continue;
    c.push(D);
    const se = i(P, E);
    for (let X = 0; X < se.length; ++X) {
      const le = se[X];
      c.push(J + le);
    }
    d = k + (d.length > 0 ? " " + d : d);
  }
  return d;
}, Ro = (...t) => {
  let a = 0, o, s, i = "";
  for (; a < t.length; )
    (o = t[a++]) && (s = Xr(o)) && (i && (i += " "), i += s);
  return i;
}, Xr = (t) => {
  if (typeof t == "string")
    return t;
  let a, o = "";
  for (let s = 0; s < t.length; s++)
    t[s] && (a = Xr(t[s])) && (o && (o += " "), o += a);
  return o;
}, $o = (t, ...a) => {
  let o, s, i, l;
  const c = (d) => {
    const m = a.reduce((k, M) => M(k), t());
    return o = To(m), s = o.cache.get, i = o.cache.set, l = h, h(d);
  }, h = (d) => {
    const m = s(d);
    if (m)
      return m;
    const k = Io(d, o);
    return i(d, k), k;
  };
  return l = c, (...d) => l(Ro(...d));
}, Lo = [], Ne = (t) => {
  const a = (o) => o[t] || Lo;
  return a.isThemeGetter = !0, a;
}, Zr = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, ea = /^\((?:(\w[\w-]*):)?(.+)\)$/i, Eo = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, Fo = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, Oo = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, zo = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/, Bo = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, Go = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, Qe = (t) => Eo.test(t), Y = (t) => !!t && !Number.isNaN(Number(t)), Ye = (t) => !!t && Number.isInteger(Number(t)), Ut = (t) => t.endsWith("%") && Y(t.slice(0, -1)), We = (t) => Fo.test(t), ta = () => !0, Uo = (t) => (
  // `colorFunctionRegex` check is necessary because color functions can have percentages in them which which would be incorrectly classified as lengths.
  // For example, `hsl(0 0% 0%)` would be classified as a length without this check.
  // I could also use lookbehind assertion in `lengthUnitRegex` but that isn't supported widely enough.
  Oo.test(t) && !zo.test(t)
), Qt = () => !1, Do = (t) => Bo.test(t), Ko = (t) => Go.test(t), Ho = (t) => !I(t) && !R(t), Wo = (t) => Xe(t, oa, Qt), I = (t) => Zr.test(t), et = (t) => Xe(t, sa, Uo), vr = (t) => Xe(t, es, Y), Vo = (t) => Xe(t, la, ta), qo = (t) => Xe(t, na, Qt), kr = (t) => Xe(t, ra, Qt), Jo = (t) => Xe(t, aa, Ko), wt = (t) => Xe(t, ia, Do), R = (t) => ea.test(t), ct = (t) => at(t, sa), Qo = (t) => at(t, na), Nr = (t) => at(t, ra), Yo = (t) => at(t, oa), Xo = (t) => at(t, aa), vt = (t) => at(t, ia, !0), Zo = (t) => at(t, la, !0), Xe = (t, a, o) => {
  const s = Zr.exec(t);
  return s ? s[1] ? a(s[1]) : o(s[2]) : !1;
}, at = (t, a, o = !1) => {
  const s = ea.exec(t);
  return s ? s[1] ? a(s[1]) : o : !1;
}, ra = (t) => t === "position" || t === "percentage", aa = (t) => t === "image" || t === "url", oa = (t) => t === "length" || t === "size" || t === "bg-size", sa = (t) => t === "length", es = (t) => t === "number", na = (t) => t === "family-name", la = (t) => t === "number" || t === "weight", ia = (t) => t === "shadow", ts = () => {
  const t = Ne("color"), a = Ne("font"), o = Ne("text"), s = Ne("font-weight"), i = Ne("tracking"), l = Ne("leading"), c = Ne("breakpoint"), h = Ne("container"), d = Ne("spacing"), m = Ne("radius"), k = Ne("shadow"), M = Ne("inset-shadow"), g = Ne("text-shadow"), L = Ne("drop-shadow"), N = Ne("blur"), O = Ne("perspective"), E = Ne("aspect"), P = Ne("ease"), V = Ne("animate"), J = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"], D = () => [
    "center",
    "top",
    "bottom",
    "left",
    "right",
    "top-left",
    // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
    "left-top",
    "top-right",
    // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
    "right-top",
    "bottom-right",
    // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
    "right-bottom",
    "bottom-left",
    // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
    "left-bottom"
  ], se = () => [...D(), R, I], X = () => ["auto", "hidden", "clip", "visible", "scroll"], le = () => ["auto", "contain", "none"], y = () => [R, I, d], B = () => [Qe, "full", "auto", ...y()], ne = () => [Ye, "none", "subgrid", R, I], ce = () => ["auto", {
    span: ["full", Ye, R, I]
  }, Ye, R, I], ue = () => [Ye, "auto", R, I], U = () => ["auto", "min", "max", "fr", R, I], A = () => ["start", "end", "center", "between", "around", "evenly", "stretch", "baseline", "center-safe", "end-safe"], K = () => ["start", "end", "center", "stretch", "center-safe", "end-safe"], W = () => ["auto", ...y()], ae = () => [Qe, "auto", "full", "dvw", "dvh", "lvw", "lvh", "svw", "svh", "min", "max", "fit", ...y()], Ce = () => [Qe, "screen", "full", "dvw", "lvw", "svw", "min", "max", "fit", ...y()], ie = () => [Qe, "screen", "full", "lh", "dvh", "lvh", "svh", "min", "max", "fit", ...y()], S = () => [t, R, I], oe = () => [...D(), Nr, kr, {
    position: [R, I]
  }], Le = () => ["no-repeat", {
    repeat: ["", "x", "y", "space", "round"]
  }], Re = () => ["auto", "cover", "contain", Yo, Wo, {
    size: [R, I]
  }], ge = () => [Ut, ct, et], de = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    "full",
    m,
    R,
    I
  ], pe = () => ["", Y, ct, et], Be = () => ["solid", "dashed", "dotted", "double"], v = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], H = () => [Y, Ut, Nr, kr], z = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    N,
    R,
    I
  ], Z = () => ["none", Y, R, I], q = () => ["none", Y, R, I], me = () => [Y, R, I], Se = () => [Qe, "full", ...y()];
  return {
    cacheSize: 500,
    theme: {
      animate: ["spin", "ping", "pulse", "bounce"],
      aspect: ["video"],
      blur: [We],
      breakpoint: [We],
      color: [ta],
      container: [We],
      "drop-shadow": [We],
      ease: ["in", "out", "in-out"],
      font: [Ho],
      "font-weight": ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black"],
      "inset-shadow": [We],
      leading: ["none", "tight", "snug", "normal", "relaxed", "loose"],
      perspective: ["dramatic", "near", "normal", "midrange", "distant", "none"],
      radius: [We],
      shadow: [We],
      spacing: ["px", Y],
      text: [We],
      "text-shadow": [We],
      tracking: ["tighter", "tight", "normal", "wide", "wider", "widest"]
    },
    classGroups: {
      // --------------
      // --- Layout ---
      // --------------
      /**
       * Aspect Ratio
       * @see https://tailwindcss.com/docs/aspect-ratio
       */
      aspect: [{
        aspect: ["auto", "square", Qe, I, R, E]
      }],
      /**
       * Container
       * @see https://tailwindcss.com/docs/container
       * @deprecated since Tailwind CSS v4.0.0
       */
      container: ["container"],
      /**
       * Columns
       * @see https://tailwindcss.com/docs/columns
       */
      columns: [{
        columns: [Y, I, R, h]
      }],
      /**
       * Break After
       * @see https://tailwindcss.com/docs/break-after
       */
      "break-after": [{
        "break-after": J()
      }],
      /**
       * Break Before
       * @see https://tailwindcss.com/docs/break-before
       */
      "break-before": [{
        "break-before": J()
      }],
      /**
       * Break Inside
       * @see https://tailwindcss.com/docs/break-inside
       */
      "break-inside": [{
        "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"]
      }],
      /**
       * Box Decoration Break
       * @see https://tailwindcss.com/docs/box-decoration-break
       */
      "box-decoration": [{
        "box-decoration": ["slice", "clone"]
      }],
      /**
       * Box Sizing
       * @see https://tailwindcss.com/docs/box-sizing
       */
      box: [{
        box: ["border", "content"]
      }],
      /**
       * Display
       * @see https://tailwindcss.com/docs/display
       */
      display: ["block", "inline-block", "inline", "flex", "inline-flex", "table", "inline-table", "table-caption", "table-cell", "table-column", "table-column-group", "table-footer-group", "table-header-group", "table-row-group", "table-row", "flow-root", "grid", "inline-grid", "contents", "list-item", "hidden"],
      /**
       * Screen Reader Only
       * @see https://tailwindcss.com/docs/display#screen-reader-only
       */
      sr: ["sr-only", "not-sr-only"],
      /**
       * Floats
       * @see https://tailwindcss.com/docs/float
       */
      float: [{
        float: ["right", "left", "none", "start", "end"]
      }],
      /**
       * Clear
       * @see https://tailwindcss.com/docs/clear
       */
      clear: [{
        clear: ["left", "right", "both", "none", "start", "end"]
      }],
      /**
       * Isolation
       * @see https://tailwindcss.com/docs/isolation
       */
      isolation: ["isolate", "isolation-auto"],
      /**
       * Object Fit
       * @see https://tailwindcss.com/docs/object-fit
       */
      "object-fit": [{
        object: ["contain", "cover", "fill", "none", "scale-down"]
      }],
      /**
       * Object Position
       * @see https://tailwindcss.com/docs/object-position
       */
      "object-position": [{
        object: se()
      }],
      /**
       * Overflow
       * @see https://tailwindcss.com/docs/overflow
       */
      overflow: [{
        overflow: X()
      }],
      /**
       * Overflow X
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-x": [{
        "overflow-x": X()
      }],
      /**
       * Overflow Y
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-y": [{
        "overflow-y": X()
      }],
      /**
       * Overscroll Behavior
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      overscroll: [{
        overscroll: le()
      }],
      /**
       * Overscroll Behavior X
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-x": [{
        "overscroll-x": le()
      }],
      /**
       * Overscroll Behavior Y
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-y": [{
        "overscroll-y": le()
      }],
      /**
       * Position
       * @see https://tailwindcss.com/docs/position
       */
      position: ["static", "fixed", "absolute", "relative", "sticky"],
      /**
       * Inset
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      inset: [{
        inset: B()
      }],
      /**
       * Inset Inline
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-x": [{
        "inset-x": B()
      }],
      /**
       * Inset Block
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-y": [{
        "inset-y": B()
      }],
      /**
       * Inset Inline Start
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       * @todo class group will be renamed to `inset-s` in next major release
       */
      start: [{
        "inset-s": B(),
        /**
         * @deprecated since Tailwind CSS v4.2.0 in favor of `inset-s-*` utilities.
         * @see https://github.com/tailwindlabs/tailwindcss/pull/19613
         */
        start: B()
      }],
      /**
       * Inset Inline End
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       * @todo class group will be renamed to `inset-e` in next major release
       */
      end: [{
        "inset-e": B(),
        /**
         * @deprecated since Tailwind CSS v4.2.0 in favor of `inset-e-*` utilities.
         * @see https://github.com/tailwindlabs/tailwindcss/pull/19613
         */
        end: B()
      }],
      /**
       * Inset Block Start
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-bs": [{
        "inset-bs": B()
      }],
      /**
       * Inset Block End
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-be": [{
        "inset-be": B()
      }],
      /**
       * Top
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      top: [{
        top: B()
      }],
      /**
       * Right
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      right: [{
        right: B()
      }],
      /**
       * Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      bottom: [{
        bottom: B()
      }],
      /**
       * Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      left: [{
        left: B()
      }],
      /**
       * Visibility
       * @see https://tailwindcss.com/docs/visibility
       */
      visibility: ["visible", "invisible", "collapse"],
      /**
       * Z-Index
       * @see https://tailwindcss.com/docs/z-index
       */
      z: [{
        z: [Ye, "auto", R, I]
      }],
      // ------------------------
      // --- Flexbox and Grid ---
      // ------------------------
      /**
       * Flex Basis
       * @see https://tailwindcss.com/docs/flex-basis
       */
      basis: [{
        basis: [Qe, "full", "auto", h, ...y()]
      }],
      /**
       * Flex Direction
       * @see https://tailwindcss.com/docs/flex-direction
       */
      "flex-direction": [{
        flex: ["row", "row-reverse", "col", "col-reverse"]
      }],
      /**
       * Flex Wrap
       * @see https://tailwindcss.com/docs/flex-wrap
       */
      "flex-wrap": [{
        flex: ["nowrap", "wrap", "wrap-reverse"]
      }],
      /**
       * Flex
       * @see https://tailwindcss.com/docs/flex
       */
      flex: [{
        flex: [Y, Qe, "auto", "initial", "none", I]
      }],
      /**
       * Flex Grow
       * @see https://tailwindcss.com/docs/flex-grow
       */
      grow: [{
        grow: ["", Y, R, I]
      }],
      /**
       * Flex Shrink
       * @see https://tailwindcss.com/docs/flex-shrink
       */
      shrink: [{
        shrink: ["", Y, R, I]
      }],
      /**
       * Order
       * @see https://tailwindcss.com/docs/order
       */
      order: [{
        order: [Ye, "first", "last", "none", R, I]
      }],
      /**
       * Grid Template Columns
       * @see https://tailwindcss.com/docs/grid-template-columns
       */
      "grid-cols": [{
        "grid-cols": ne()
      }],
      /**
       * Grid Column Start / End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start-end": [{
        col: ce()
      }],
      /**
       * Grid Column Start
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start": [{
        "col-start": ue()
      }],
      /**
       * Grid Column End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-end": [{
        "col-end": ue()
      }],
      /**
       * Grid Template Rows
       * @see https://tailwindcss.com/docs/grid-template-rows
       */
      "grid-rows": [{
        "grid-rows": ne()
      }],
      /**
       * Grid Row Start / End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start-end": [{
        row: ce()
      }],
      /**
       * Grid Row Start
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start": [{
        "row-start": ue()
      }],
      /**
       * Grid Row End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-end": [{
        "row-end": ue()
      }],
      /**
       * Grid Auto Flow
       * @see https://tailwindcss.com/docs/grid-auto-flow
       */
      "grid-flow": [{
        "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"]
      }],
      /**
       * Grid Auto Columns
       * @see https://tailwindcss.com/docs/grid-auto-columns
       */
      "auto-cols": [{
        "auto-cols": U()
      }],
      /**
       * Grid Auto Rows
       * @see https://tailwindcss.com/docs/grid-auto-rows
       */
      "auto-rows": [{
        "auto-rows": U()
      }],
      /**
       * Gap
       * @see https://tailwindcss.com/docs/gap
       */
      gap: [{
        gap: y()
      }],
      /**
       * Gap X
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-x": [{
        "gap-x": y()
      }],
      /**
       * Gap Y
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-y": [{
        "gap-y": y()
      }],
      /**
       * Justify Content
       * @see https://tailwindcss.com/docs/justify-content
       */
      "justify-content": [{
        justify: [...A(), "normal"]
      }],
      /**
       * Justify Items
       * @see https://tailwindcss.com/docs/justify-items
       */
      "justify-items": [{
        "justify-items": [...K(), "normal"]
      }],
      /**
       * Justify Self
       * @see https://tailwindcss.com/docs/justify-self
       */
      "justify-self": [{
        "justify-self": ["auto", ...K()]
      }],
      /**
       * Align Content
       * @see https://tailwindcss.com/docs/align-content
       */
      "align-content": [{
        content: ["normal", ...A()]
      }],
      /**
       * Align Items
       * @see https://tailwindcss.com/docs/align-items
       */
      "align-items": [{
        items: [...K(), {
          baseline: ["", "last"]
        }]
      }],
      /**
       * Align Self
       * @see https://tailwindcss.com/docs/align-self
       */
      "align-self": [{
        self: ["auto", ...K(), {
          baseline: ["", "last"]
        }]
      }],
      /**
       * Place Content
       * @see https://tailwindcss.com/docs/place-content
       */
      "place-content": [{
        "place-content": A()
      }],
      /**
       * Place Items
       * @see https://tailwindcss.com/docs/place-items
       */
      "place-items": [{
        "place-items": [...K(), "baseline"]
      }],
      /**
       * Place Self
       * @see https://tailwindcss.com/docs/place-self
       */
      "place-self": [{
        "place-self": ["auto", ...K()]
      }],
      // Spacing
      /**
       * Padding
       * @see https://tailwindcss.com/docs/padding
       */
      p: [{
        p: y()
      }],
      /**
       * Padding Inline
       * @see https://tailwindcss.com/docs/padding
       */
      px: [{
        px: y()
      }],
      /**
       * Padding Block
       * @see https://tailwindcss.com/docs/padding
       */
      py: [{
        py: y()
      }],
      /**
       * Padding Inline Start
       * @see https://tailwindcss.com/docs/padding
       */
      ps: [{
        ps: y()
      }],
      /**
       * Padding Inline End
       * @see https://tailwindcss.com/docs/padding
       */
      pe: [{
        pe: y()
      }],
      /**
       * Padding Block Start
       * @see https://tailwindcss.com/docs/padding
       */
      pbs: [{
        pbs: y()
      }],
      /**
       * Padding Block End
       * @see https://tailwindcss.com/docs/padding
       */
      pbe: [{
        pbe: y()
      }],
      /**
       * Padding Top
       * @see https://tailwindcss.com/docs/padding
       */
      pt: [{
        pt: y()
      }],
      /**
       * Padding Right
       * @see https://tailwindcss.com/docs/padding
       */
      pr: [{
        pr: y()
      }],
      /**
       * Padding Bottom
       * @see https://tailwindcss.com/docs/padding
       */
      pb: [{
        pb: y()
      }],
      /**
       * Padding Left
       * @see https://tailwindcss.com/docs/padding
       */
      pl: [{
        pl: y()
      }],
      /**
       * Margin
       * @see https://tailwindcss.com/docs/margin
       */
      m: [{
        m: W()
      }],
      /**
       * Margin Inline
       * @see https://tailwindcss.com/docs/margin
       */
      mx: [{
        mx: W()
      }],
      /**
       * Margin Block
       * @see https://tailwindcss.com/docs/margin
       */
      my: [{
        my: W()
      }],
      /**
       * Margin Inline Start
       * @see https://tailwindcss.com/docs/margin
       */
      ms: [{
        ms: W()
      }],
      /**
       * Margin Inline End
       * @see https://tailwindcss.com/docs/margin
       */
      me: [{
        me: W()
      }],
      /**
       * Margin Block Start
       * @see https://tailwindcss.com/docs/margin
       */
      mbs: [{
        mbs: W()
      }],
      /**
       * Margin Block End
       * @see https://tailwindcss.com/docs/margin
       */
      mbe: [{
        mbe: W()
      }],
      /**
       * Margin Top
       * @see https://tailwindcss.com/docs/margin
       */
      mt: [{
        mt: W()
      }],
      /**
       * Margin Right
       * @see https://tailwindcss.com/docs/margin
       */
      mr: [{
        mr: W()
      }],
      /**
       * Margin Bottom
       * @see https://tailwindcss.com/docs/margin
       */
      mb: [{
        mb: W()
      }],
      /**
       * Margin Left
       * @see https://tailwindcss.com/docs/margin
       */
      ml: [{
        ml: W()
      }],
      /**
       * Space Between X
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-x": [{
        "space-x": y()
      }],
      /**
       * Space Between X Reverse
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-x-reverse": ["space-x-reverse"],
      /**
       * Space Between Y
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-y": [{
        "space-y": y()
      }],
      /**
       * Space Between Y Reverse
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-y-reverse": ["space-y-reverse"],
      // --------------
      // --- Sizing ---
      // --------------
      /**
       * Size
       * @see https://tailwindcss.com/docs/width#setting-both-width-and-height
       */
      size: [{
        size: ae()
      }],
      /**
       * Inline Size
       * @see https://tailwindcss.com/docs/width
       */
      "inline-size": [{
        inline: ["auto", ...Ce()]
      }],
      /**
       * Min-Inline Size
       * @see https://tailwindcss.com/docs/min-width
       */
      "min-inline-size": [{
        "min-inline": ["auto", ...Ce()]
      }],
      /**
       * Max-Inline Size
       * @see https://tailwindcss.com/docs/max-width
       */
      "max-inline-size": [{
        "max-inline": ["none", ...Ce()]
      }],
      /**
       * Block Size
       * @see https://tailwindcss.com/docs/height
       */
      "block-size": [{
        block: ["auto", ...ie()]
      }],
      /**
       * Min-Block Size
       * @see https://tailwindcss.com/docs/min-height
       */
      "min-block-size": [{
        "min-block": ["auto", ...ie()]
      }],
      /**
       * Max-Block Size
       * @see https://tailwindcss.com/docs/max-height
       */
      "max-block-size": [{
        "max-block": ["none", ...ie()]
      }],
      /**
       * Width
       * @see https://tailwindcss.com/docs/width
       */
      w: [{
        w: [h, "screen", ...ae()]
      }],
      /**
       * Min-Width
       * @see https://tailwindcss.com/docs/min-width
       */
      "min-w": [{
        "min-w": [
          h,
          "screen",
          /** Deprecated. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          "none",
          ...ae()
        ]
      }],
      /**
       * Max-Width
       * @see https://tailwindcss.com/docs/max-width
       */
      "max-w": [{
        "max-w": [
          h,
          "screen",
          "none",
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          "prose",
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          {
            screen: [c]
          },
          ...ae()
        ]
      }],
      /**
       * Height
       * @see https://tailwindcss.com/docs/height
       */
      h: [{
        h: ["screen", "lh", ...ae()]
      }],
      /**
       * Min-Height
       * @see https://tailwindcss.com/docs/min-height
       */
      "min-h": [{
        "min-h": ["screen", "lh", "none", ...ae()]
      }],
      /**
       * Max-Height
       * @see https://tailwindcss.com/docs/max-height
       */
      "max-h": [{
        "max-h": ["screen", "lh", ...ae()]
      }],
      // ------------------
      // --- Typography ---
      // ------------------
      /**
       * Font Size
       * @see https://tailwindcss.com/docs/font-size
       */
      "font-size": [{
        text: ["base", o, ct, et]
      }],
      /**
       * Font Smoothing
       * @see https://tailwindcss.com/docs/font-smoothing
       */
      "font-smoothing": ["antialiased", "subpixel-antialiased"],
      /**
       * Font Style
       * @see https://tailwindcss.com/docs/font-style
       */
      "font-style": ["italic", "not-italic"],
      /**
       * Font Weight
       * @see https://tailwindcss.com/docs/font-weight
       */
      "font-weight": [{
        font: [s, Zo, Vo]
      }],
      /**
       * Font Stretch
       * @see https://tailwindcss.com/docs/font-stretch
       */
      "font-stretch": [{
        "font-stretch": ["ultra-condensed", "extra-condensed", "condensed", "semi-condensed", "normal", "semi-expanded", "expanded", "extra-expanded", "ultra-expanded", Ut, I]
      }],
      /**
       * Font Family
       * @see https://tailwindcss.com/docs/font-family
       */
      "font-family": [{
        font: [Qo, qo, a]
      }],
      /**
       * Font Feature Settings
       * @see https://tailwindcss.com/docs/font-feature-settings
       */
      "font-features": [{
        "font-features": [I]
      }],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-normal": ["normal-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-ordinal": ["ordinal"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-slashed-zero": ["slashed-zero"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-figure": ["lining-nums", "oldstyle-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-spacing": ["proportional-nums", "tabular-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
      /**
       * Letter Spacing
       * @see https://tailwindcss.com/docs/letter-spacing
       */
      tracking: [{
        tracking: [i, R, I]
      }],
      /**
       * Line Clamp
       * @see https://tailwindcss.com/docs/line-clamp
       */
      "line-clamp": [{
        "line-clamp": [Y, "none", R, vr]
      }],
      /**
       * Line Height
       * @see https://tailwindcss.com/docs/line-height
       */
      leading: [{
        leading: [
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          l,
          ...y()
        ]
      }],
      /**
       * List Style Image
       * @see https://tailwindcss.com/docs/list-style-image
       */
      "list-image": [{
        "list-image": ["none", R, I]
      }],
      /**
       * List Style Position
       * @see https://tailwindcss.com/docs/list-style-position
       */
      "list-style-position": [{
        list: ["inside", "outside"]
      }],
      /**
       * List Style Type
       * @see https://tailwindcss.com/docs/list-style-type
       */
      "list-style-type": [{
        list: ["disc", "decimal", "none", R, I]
      }],
      /**
       * Text Alignment
       * @see https://tailwindcss.com/docs/text-align
       */
      "text-alignment": [{
        text: ["left", "center", "right", "justify", "start", "end"]
      }],
      /**
       * Placeholder Color
       * @deprecated since Tailwind CSS v3.0.0
       * @see https://v3.tailwindcss.com/docs/placeholder-color
       */
      "placeholder-color": [{
        placeholder: S()
      }],
      /**
       * Text Color
       * @see https://tailwindcss.com/docs/text-color
       */
      "text-color": [{
        text: S()
      }],
      /**
       * Text Decoration
       * @see https://tailwindcss.com/docs/text-decoration
       */
      "text-decoration": ["underline", "overline", "line-through", "no-underline"],
      /**
       * Text Decoration Style
       * @see https://tailwindcss.com/docs/text-decoration-style
       */
      "text-decoration-style": [{
        decoration: [...Be(), "wavy"]
      }],
      /**
       * Text Decoration Thickness
       * @see https://tailwindcss.com/docs/text-decoration-thickness
       */
      "text-decoration-thickness": [{
        decoration: [Y, "from-font", "auto", R, et]
      }],
      /**
       * Text Decoration Color
       * @see https://tailwindcss.com/docs/text-decoration-color
       */
      "text-decoration-color": [{
        decoration: S()
      }],
      /**
       * Text Underline Offset
       * @see https://tailwindcss.com/docs/text-underline-offset
       */
      "underline-offset": [{
        "underline-offset": [Y, "auto", R, I]
      }],
      /**
       * Text Transform
       * @see https://tailwindcss.com/docs/text-transform
       */
      "text-transform": ["uppercase", "lowercase", "capitalize", "normal-case"],
      /**
       * Text Overflow
       * @see https://tailwindcss.com/docs/text-overflow
       */
      "text-overflow": ["truncate", "text-ellipsis", "text-clip"],
      /**
       * Text Wrap
       * @see https://tailwindcss.com/docs/text-wrap
       */
      "text-wrap": [{
        text: ["wrap", "nowrap", "balance", "pretty"]
      }],
      /**
       * Text Indent
       * @see https://tailwindcss.com/docs/text-indent
       */
      indent: [{
        indent: y()
      }],
      /**
       * Vertical Alignment
       * @see https://tailwindcss.com/docs/vertical-align
       */
      "vertical-align": [{
        align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", R, I]
      }],
      /**
       * Whitespace
       * @see https://tailwindcss.com/docs/whitespace
       */
      whitespace: [{
        whitespace: ["normal", "nowrap", "pre", "pre-line", "pre-wrap", "break-spaces"]
      }],
      /**
       * Word Break
       * @see https://tailwindcss.com/docs/word-break
       */
      break: [{
        break: ["normal", "words", "all", "keep"]
      }],
      /**
       * Overflow Wrap
       * @see https://tailwindcss.com/docs/overflow-wrap
       */
      wrap: [{
        wrap: ["break-word", "anywhere", "normal"]
      }],
      /**
       * Hyphens
       * @see https://tailwindcss.com/docs/hyphens
       */
      hyphens: [{
        hyphens: ["none", "manual", "auto"]
      }],
      /**
       * Content
       * @see https://tailwindcss.com/docs/content
       */
      content: [{
        content: ["none", R, I]
      }],
      // -------------------
      // --- Backgrounds ---
      // -------------------
      /**
       * Background Attachment
       * @see https://tailwindcss.com/docs/background-attachment
       */
      "bg-attachment": [{
        bg: ["fixed", "local", "scroll"]
      }],
      /**
       * Background Clip
       * @see https://tailwindcss.com/docs/background-clip
       */
      "bg-clip": [{
        "bg-clip": ["border", "padding", "content", "text"]
      }],
      /**
       * Background Origin
       * @see https://tailwindcss.com/docs/background-origin
       */
      "bg-origin": [{
        "bg-origin": ["border", "padding", "content"]
      }],
      /**
       * Background Position
       * @see https://tailwindcss.com/docs/background-position
       */
      "bg-position": [{
        bg: oe()
      }],
      /**
       * Background Repeat
       * @see https://tailwindcss.com/docs/background-repeat
       */
      "bg-repeat": [{
        bg: Le()
      }],
      /**
       * Background Size
       * @see https://tailwindcss.com/docs/background-size
       */
      "bg-size": [{
        bg: Re()
      }],
      /**
       * Background Image
       * @see https://tailwindcss.com/docs/background-image
       */
      "bg-image": [{
        bg: ["none", {
          linear: [{
            to: ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
          }, Ye, R, I],
          radial: ["", R, I],
          conic: [Ye, R, I]
        }, Xo, Jo]
      }],
      /**
       * Background Color
       * @see https://tailwindcss.com/docs/background-color
       */
      "bg-color": [{
        bg: S()
      }],
      /**
       * Gradient Color Stops From Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from-pos": [{
        from: ge()
      }],
      /**
       * Gradient Color Stops Via Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via-pos": [{
        via: ge()
      }],
      /**
       * Gradient Color Stops To Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to-pos": [{
        to: ge()
      }],
      /**
       * Gradient Color Stops From
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from": [{
        from: S()
      }],
      /**
       * Gradient Color Stops Via
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via": [{
        via: S()
      }],
      /**
       * Gradient Color Stops To
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to": [{
        to: S()
      }],
      // ---------------
      // --- Borders ---
      // ---------------
      /**
       * Border Radius
       * @see https://tailwindcss.com/docs/border-radius
       */
      rounded: [{
        rounded: de()
      }],
      /**
       * Border Radius Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-s": [{
        "rounded-s": de()
      }],
      /**
       * Border Radius End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-e": [{
        "rounded-e": de()
      }],
      /**
       * Border Radius Top
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-t": [{
        "rounded-t": de()
      }],
      /**
       * Border Radius Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-r": [{
        "rounded-r": de()
      }],
      /**
       * Border Radius Bottom
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-b": [{
        "rounded-b": de()
      }],
      /**
       * Border Radius Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-l": [{
        "rounded-l": de()
      }],
      /**
       * Border Radius Start Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ss": [{
        "rounded-ss": de()
      }],
      /**
       * Border Radius Start End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-se": [{
        "rounded-se": de()
      }],
      /**
       * Border Radius End End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ee": [{
        "rounded-ee": de()
      }],
      /**
       * Border Radius End Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-es": [{
        "rounded-es": de()
      }],
      /**
       * Border Radius Top Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tl": [{
        "rounded-tl": de()
      }],
      /**
       * Border Radius Top Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tr": [{
        "rounded-tr": de()
      }],
      /**
       * Border Radius Bottom Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-br": [{
        "rounded-br": de()
      }],
      /**
       * Border Radius Bottom Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-bl": [{
        "rounded-bl": de()
      }],
      /**
       * Border Width
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w": [{
        border: pe()
      }],
      /**
       * Border Width Inline
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-x": [{
        "border-x": pe()
      }],
      /**
       * Border Width Block
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-y": [{
        "border-y": pe()
      }],
      /**
       * Border Width Inline Start
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-s": [{
        "border-s": pe()
      }],
      /**
       * Border Width Inline End
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-e": [{
        "border-e": pe()
      }],
      /**
       * Border Width Block Start
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-bs": [{
        "border-bs": pe()
      }],
      /**
       * Border Width Block End
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-be": [{
        "border-be": pe()
      }],
      /**
       * Border Width Top
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-t": [{
        "border-t": pe()
      }],
      /**
       * Border Width Right
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-r": [{
        "border-r": pe()
      }],
      /**
       * Border Width Bottom
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-b": [{
        "border-b": pe()
      }],
      /**
       * Border Width Left
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-l": [{
        "border-l": pe()
      }],
      /**
       * Divide Width X
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-x": [{
        "divide-x": pe()
      }],
      /**
       * Divide Width X Reverse
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-x-reverse": ["divide-x-reverse"],
      /**
       * Divide Width Y
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-y": [{
        "divide-y": pe()
      }],
      /**
       * Divide Width Y Reverse
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-y-reverse": ["divide-y-reverse"],
      /**
       * Border Style
       * @see https://tailwindcss.com/docs/border-style
       */
      "border-style": [{
        border: [...Be(), "hidden", "none"]
      }],
      /**
       * Divide Style
       * @see https://tailwindcss.com/docs/border-style#setting-the-divider-style
       */
      "divide-style": [{
        divide: [...Be(), "hidden", "none"]
      }],
      /**
       * Border Color
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color": [{
        border: S()
      }],
      /**
       * Border Color Inline
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-x": [{
        "border-x": S()
      }],
      /**
       * Border Color Block
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-y": [{
        "border-y": S()
      }],
      /**
       * Border Color Inline Start
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-s": [{
        "border-s": S()
      }],
      /**
       * Border Color Inline End
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-e": [{
        "border-e": S()
      }],
      /**
       * Border Color Block Start
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-bs": [{
        "border-bs": S()
      }],
      /**
       * Border Color Block End
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-be": [{
        "border-be": S()
      }],
      /**
       * Border Color Top
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-t": [{
        "border-t": S()
      }],
      /**
       * Border Color Right
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-r": [{
        "border-r": S()
      }],
      /**
       * Border Color Bottom
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-b": [{
        "border-b": S()
      }],
      /**
       * Border Color Left
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-l": [{
        "border-l": S()
      }],
      /**
       * Divide Color
       * @see https://tailwindcss.com/docs/divide-color
       */
      "divide-color": [{
        divide: S()
      }],
      /**
       * Outline Style
       * @see https://tailwindcss.com/docs/outline-style
       */
      "outline-style": [{
        outline: [...Be(), "none", "hidden"]
      }],
      /**
       * Outline Offset
       * @see https://tailwindcss.com/docs/outline-offset
       */
      "outline-offset": [{
        "outline-offset": [Y, R, I]
      }],
      /**
       * Outline Width
       * @see https://tailwindcss.com/docs/outline-width
       */
      "outline-w": [{
        outline: ["", Y, ct, et]
      }],
      /**
       * Outline Color
       * @see https://tailwindcss.com/docs/outline-color
       */
      "outline-color": [{
        outline: S()
      }],
      // ---------------
      // --- Effects ---
      // ---------------
      /**
       * Box Shadow
       * @see https://tailwindcss.com/docs/box-shadow
       */
      shadow: [{
        shadow: [
          // Deprecated since Tailwind CSS v4.0.0
          "",
          "none",
          k,
          vt,
          wt
        ]
      }],
      /**
       * Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-shadow-color
       */
      "shadow-color": [{
        shadow: S()
      }],
      /**
       * Inset Box Shadow
       * @see https://tailwindcss.com/docs/box-shadow#adding-an-inset-shadow
       */
      "inset-shadow": [{
        "inset-shadow": ["none", M, vt, wt]
      }],
      /**
       * Inset Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-inset-shadow-color
       */
      "inset-shadow-color": [{
        "inset-shadow": S()
      }],
      /**
       * Ring Width
       * @see https://tailwindcss.com/docs/box-shadow#adding-a-ring
       */
      "ring-w": [{
        ring: pe()
      }],
      /**
       * Ring Width Inset
       * @see https://v3.tailwindcss.com/docs/ring-width#inset-rings
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-w-inset": ["ring-inset"],
      /**
       * Ring Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-ring-color
       */
      "ring-color": [{
        ring: S()
      }],
      /**
       * Ring Offset Width
       * @see https://v3.tailwindcss.com/docs/ring-offset-width
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-offset-w": [{
        "ring-offset": [Y, et]
      }],
      /**
       * Ring Offset Color
       * @see https://v3.tailwindcss.com/docs/ring-offset-color
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-offset-color": [{
        "ring-offset": S()
      }],
      /**
       * Inset Ring Width
       * @see https://tailwindcss.com/docs/box-shadow#adding-an-inset-ring
       */
      "inset-ring-w": [{
        "inset-ring": pe()
      }],
      /**
       * Inset Ring Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-inset-ring-color
       */
      "inset-ring-color": [{
        "inset-ring": S()
      }],
      /**
       * Text Shadow
       * @see https://tailwindcss.com/docs/text-shadow
       */
      "text-shadow": [{
        "text-shadow": ["none", g, vt, wt]
      }],
      /**
       * Text Shadow Color
       * @see https://tailwindcss.com/docs/text-shadow#setting-the-shadow-color
       */
      "text-shadow-color": [{
        "text-shadow": S()
      }],
      /**
       * Opacity
       * @see https://tailwindcss.com/docs/opacity
       */
      opacity: [{
        opacity: [Y, R, I]
      }],
      /**
       * Mix Blend Mode
       * @see https://tailwindcss.com/docs/mix-blend-mode
       */
      "mix-blend": [{
        "mix-blend": [...v(), "plus-darker", "plus-lighter"]
      }],
      /**
       * Background Blend Mode
       * @see https://tailwindcss.com/docs/background-blend-mode
       */
      "bg-blend": [{
        "bg-blend": v()
      }],
      /**
       * Mask Clip
       * @see https://tailwindcss.com/docs/mask-clip
       */
      "mask-clip": [{
        "mask-clip": ["border", "padding", "content", "fill", "stroke", "view"]
      }, "mask-no-clip"],
      /**
       * Mask Composite
       * @see https://tailwindcss.com/docs/mask-composite
       */
      "mask-composite": [{
        mask: ["add", "subtract", "intersect", "exclude"]
      }],
      /**
       * Mask Image
       * @see https://tailwindcss.com/docs/mask-image
       */
      "mask-image-linear-pos": [{
        "mask-linear": [Y]
      }],
      "mask-image-linear-from-pos": [{
        "mask-linear-from": H()
      }],
      "mask-image-linear-to-pos": [{
        "mask-linear-to": H()
      }],
      "mask-image-linear-from-color": [{
        "mask-linear-from": S()
      }],
      "mask-image-linear-to-color": [{
        "mask-linear-to": S()
      }],
      "mask-image-t-from-pos": [{
        "mask-t-from": H()
      }],
      "mask-image-t-to-pos": [{
        "mask-t-to": H()
      }],
      "mask-image-t-from-color": [{
        "mask-t-from": S()
      }],
      "mask-image-t-to-color": [{
        "mask-t-to": S()
      }],
      "mask-image-r-from-pos": [{
        "mask-r-from": H()
      }],
      "mask-image-r-to-pos": [{
        "mask-r-to": H()
      }],
      "mask-image-r-from-color": [{
        "mask-r-from": S()
      }],
      "mask-image-r-to-color": [{
        "mask-r-to": S()
      }],
      "mask-image-b-from-pos": [{
        "mask-b-from": H()
      }],
      "mask-image-b-to-pos": [{
        "mask-b-to": H()
      }],
      "mask-image-b-from-color": [{
        "mask-b-from": S()
      }],
      "mask-image-b-to-color": [{
        "mask-b-to": S()
      }],
      "mask-image-l-from-pos": [{
        "mask-l-from": H()
      }],
      "mask-image-l-to-pos": [{
        "mask-l-to": H()
      }],
      "mask-image-l-from-color": [{
        "mask-l-from": S()
      }],
      "mask-image-l-to-color": [{
        "mask-l-to": S()
      }],
      "mask-image-x-from-pos": [{
        "mask-x-from": H()
      }],
      "mask-image-x-to-pos": [{
        "mask-x-to": H()
      }],
      "mask-image-x-from-color": [{
        "mask-x-from": S()
      }],
      "mask-image-x-to-color": [{
        "mask-x-to": S()
      }],
      "mask-image-y-from-pos": [{
        "mask-y-from": H()
      }],
      "mask-image-y-to-pos": [{
        "mask-y-to": H()
      }],
      "mask-image-y-from-color": [{
        "mask-y-from": S()
      }],
      "mask-image-y-to-color": [{
        "mask-y-to": S()
      }],
      "mask-image-radial": [{
        "mask-radial": [R, I]
      }],
      "mask-image-radial-from-pos": [{
        "mask-radial-from": H()
      }],
      "mask-image-radial-to-pos": [{
        "mask-radial-to": H()
      }],
      "mask-image-radial-from-color": [{
        "mask-radial-from": S()
      }],
      "mask-image-radial-to-color": [{
        "mask-radial-to": S()
      }],
      "mask-image-radial-shape": [{
        "mask-radial": ["circle", "ellipse"]
      }],
      "mask-image-radial-size": [{
        "mask-radial": [{
          closest: ["side", "corner"],
          farthest: ["side", "corner"]
        }]
      }],
      "mask-image-radial-pos": [{
        "mask-radial-at": D()
      }],
      "mask-image-conic-pos": [{
        "mask-conic": [Y]
      }],
      "mask-image-conic-from-pos": [{
        "mask-conic-from": H()
      }],
      "mask-image-conic-to-pos": [{
        "mask-conic-to": H()
      }],
      "mask-image-conic-from-color": [{
        "mask-conic-from": S()
      }],
      "mask-image-conic-to-color": [{
        "mask-conic-to": S()
      }],
      /**
       * Mask Mode
       * @see https://tailwindcss.com/docs/mask-mode
       */
      "mask-mode": [{
        mask: ["alpha", "luminance", "match"]
      }],
      /**
       * Mask Origin
       * @see https://tailwindcss.com/docs/mask-origin
       */
      "mask-origin": [{
        "mask-origin": ["border", "padding", "content", "fill", "stroke", "view"]
      }],
      /**
       * Mask Position
       * @see https://tailwindcss.com/docs/mask-position
       */
      "mask-position": [{
        mask: oe()
      }],
      /**
       * Mask Repeat
       * @see https://tailwindcss.com/docs/mask-repeat
       */
      "mask-repeat": [{
        mask: Le()
      }],
      /**
       * Mask Size
       * @see https://tailwindcss.com/docs/mask-size
       */
      "mask-size": [{
        mask: Re()
      }],
      /**
       * Mask Type
       * @see https://tailwindcss.com/docs/mask-type
       */
      "mask-type": [{
        "mask-type": ["alpha", "luminance"]
      }],
      /**
       * Mask Image
       * @see https://tailwindcss.com/docs/mask-image
       */
      "mask-image": [{
        mask: ["none", R, I]
      }],
      // ---------------
      // --- Filters ---
      // ---------------
      /**
       * Filter
       * @see https://tailwindcss.com/docs/filter
       */
      filter: [{
        filter: [
          // Deprecated since Tailwind CSS v3.0.0
          "",
          "none",
          R,
          I
        ]
      }],
      /**
       * Blur
       * @see https://tailwindcss.com/docs/blur
       */
      blur: [{
        blur: z()
      }],
      /**
       * Brightness
       * @see https://tailwindcss.com/docs/brightness
       */
      brightness: [{
        brightness: [Y, R, I]
      }],
      /**
       * Contrast
       * @see https://tailwindcss.com/docs/contrast
       */
      contrast: [{
        contrast: [Y, R, I]
      }],
      /**
       * Drop Shadow
       * @see https://tailwindcss.com/docs/drop-shadow
       */
      "drop-shadow": [{
        "drop-shadow": [
          // Deprecated since Tailwind CSS v4.0.0
          "",
          "none",
          L,
          vt,
          wt
        ]
      }],
      /**
       * Drop Shadow Color
       * @see https://tailwindcss.com/docs/filter-drop-shadow#setting-the-shadow-color
       */
      "drop-shadow-color": [{
        "drop-shadow": S()
      }],
      /**
       * Grayscale
       * @see https://tailwindcss.com/docs/grayscale
       */
      grayscale: [{
        grayscale: ["", Y, R, I]
      }],
      /**
       * Hue Rotate
       * @see https://tailwindcss.com/docs/hue-rotate
       */
      "hue-rotate": [{
        "hue-rotate": [Y, R, I]
      }],
      /**
       * Invert
       * @see https://tailwindcss.com/docs/invert
       */
      invert: [{
        invert: ["", Y, R, I]
      }],
      /**
       * Saturate
       * @see https://tailwindcss.com/docs/saturate
       */
      saturate: [{
        saturate: [Y, R, I]
      }],
      /**
       * Sepia
       * @see https://tailwindcss.com/docs/sepia
       */
      sepia: [{
        sepia: ["", Y, R, I]
      }],
      /**
       * Backdrop Filter
       * @see https://tailwindcss.com/docs/backdrop-filter
       */
      "backdrop-filter": [{
        "backdrop-filter": [
          // Deprecated since Tailwind CSS v3.0.0
          "",
          "none",
          R,
          I
        ]
      }],
      /**
       * Backdrop Blur
       * @see https://tailwindcss.com/docs/backdrop-blur
       */
      "backdrop-blur": [{
        "backdrop-blur": z()
      }],
      /**
       * Backdrop Brightness
       * @see https://tailwindcss.com/docs/backdrop-brightness
       */
      "backdrop-brightness": [{
        "backdrop-brightness": [Y, R, I]
      }],
      /**
       * Backdrop Contrast
       * @see https://tailwindcss.com/docs/backdrop-contrast
       */
      "backdrop-contrast": [{
        "backdrop-contrast": [Y, R, I]
      }],
      /**
       * Backdrop Grayscale
       * @see https://tailwindcss.com/docs/backdrop-grayscale
       */
      "backdrop-grayscale": [{
        "backdrop-grayscale": ["", Y, R, I]
      }],
      /**
       * Backdrop Hue Rotate
       * @see https://tailwindcss.com/docs/backdrop-hue-rotate
       */
      "backdrop-hue-rotate": [{
        "backdrop-hue-rotate": [Y, R, I]
      }],
      /**
       * Backdrop Invert
       * @see https://tailwindcss.com/docs/backdrop-invert
       */
      "backdrop-invert": [{
        "backdrop-invert": ["", Y, R, I]
      }],
      /**
       * Backdrop Opacity
       * @see https://tailwindcss.com/docs/backdrop-opacity
       */
      "backdrop-opacity": [{
        "backdrop-opacity": [Y, R, I]
      }],
      /**
       * Backdrop Saturate
       * @see https://tailwindcss.com/docs/backdrop-saturate
       */
      "backdrop-saturate": [{
        "backdrop-saturate": [Y, R, I]
      }],
      /**
       * Backdrop Sepia
       * @see https://tailwindcss.com/docs/backdrop-sepia
       */
      "backdrop-sepia": [{
        "backdrop-sepia": ["", Y, R, I]
      }],
      // --------------
      // --- Tables ---
      // --------------
      /**
       * Border Collapse
       * @see https://tailwindcss.com/docs/border-collapse
       */
      "border-collapse": [{
        border: ["collapse", "separate"]
      }],
      /**
       * Border Spacing
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing": [{
        "border-spacing": y()
      }],
      /**
       * Border Spacing X
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-x": [{
        "border-spacing-x": y()
      }],
      /**
       * Border Spacing Y
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-y": [{
        "border-spacing-y": y()
      }],
      /**
       * Table Layout
       * @see https://tailwindcss.com/docs/table-layout
       */
      "table-layout": [{
        table: ["auto", "fixed"]
      }],
      /**
       * Caption Side
       * @see https://tailwindcss.com/docs/caption-side
       */
      caption: [{
        caption: ["top", "bottom"]
      }],
      // ---------------------------------
      // --- Transitions and Animation ---
      // ---------------------------------
      /**
       * Transition Property
       * @see https://tailwindcss.com/docs/transition-property
       */
      transition: [{
        transition: ["", "all", "colors", "opacity", "shadow", "transform", "none", R, I]
      }],
      /**
       * Transition Behavior
       * @see https://tailwindcss.com/docs/transition-behavior
       */
      "transition-behavior": [{
        transition: ["normal", "discrete"]
      }],
      /**
       * Transition Duration
       * @see https://tailwindcss.com/docs/transition-duration
       */
      duration: [{
        duration: [Y, "initial", R, I]
      }],
      /**
       * Transition Timing Function
       * @see https://tailwindcss.com/docs/transition-timing-function
       */
      ease: [{
        ease: ["linear", "initial", P, R, I]
      }],
      /**
       * Transition Delay
       * @see https://tailwindcss.com/docs/transition-delay
       */
      delay: [{
        delay: [Y, R, I]
      }],
      /**
       * Animation
       * @see https://tailwindcss.com/docs/animation
       */
      animate: [{
        animate: ["none", V, R, I]
      }],
      // ------------------
      // --- Transforms ---
      // ------------------
      /**
       * Backface Visibility
       * @see https://tailwindcss.com/docs/backface-visibility
       */
      backface: [{
        backface: ["hidden", "visible"]
      }],
      /**
       * Perspective
       * @see https://tailwindcss.com/docs/perspective
       */
      perspective: [{
        perspective: [O, R, I]
      }],
      /**
       * Perspective Origin
       * @see https://tailwindcss.com/docs/perspective-origin
       */
      "perspective-origin": [{
        "perspective-origin": se()
      }],
      /**
       * Rotate
       * @see https://tailwindcss.com/docs/rotate
       */
      rotate: [{
        rotate: Z()
      }],
      /**
       * Rotate X
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-x": [{
        "rotate-x": Z()
      }],
      /**
       * Rotate Y
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-y": [{
        "rotate-y": Z()
      }],
      /**
       * Rotate Z
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-z": [{
        "rotate-z": Z()
      }],
      /**
       * Scale
       * @see https://tailwindcss.com/docs/scale
       */
      scale: [{
        scale: q()
      }],
      /**
       * Scale X
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-x": [{
        "scale-x": q()
      }],
      /**
       * Scale Y
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-y": [{
        "scale-y": q()
      }],
      /**
       * Scale Z
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-z": [{
        "scale-z": q()
      }],
      /**
       * Scale 3D
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-3d": ["scale-3d"],
      /**
       * Skew
       * @see https://tailwindcss.com/docs/skew
       */
      skew: [{
        skew: me()
      }],
      /**
       * Skew X
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-x": [{
        "skew-x": me()
      }],
      /**
       * Skew Y
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-y": [{
        "skew-y": me()
      }],
      /**
       * Transform
       * @see https://tailwindcss.com/docs/transform
       */
      transform: [{
        transform: [R, I, "", "none", "gpu", "cpu"]
      }],
      /**
       * Transform Origin
       * @see https://tailwindcss.com/docs/transform-origin
       */
      "transform-origin": [{
        origin: se()
      }],
      /**
       * Transform Style
       * @see https://tailwindcss.com/docs/transform-style
       */
      "transform-style": [{
        transform: ["3d", "flat"]
      }],
      /**
       * Translate
       * @see https://tailwindcss.com/docs/translate
       */
      translate: [{
        translate: Se()
      }],
      /**
       * Translate X
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-x": [{
        "translate-x": Se()
      }],
      /**
       * Translate Y
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-y": [{
        "translate-y": Se()
      }],
      /**
       * Translate Z
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-z": [{
        "translate-z": Se()
      }],
      /**
       * Translate None
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-none": ["translate-none"],
      // ---------------------
      // --- Interactivity ---
      // ---------------------
      /**
       * Accent Color
       * @see https://tailwindcss.com/docs/accent-color
       */
      accent: [{
        accent: S()
      }],
      /**
       * Appearance
       * @see https://tailwindcss.com/docs/appearance
       */
      appearance: [{
        appearance: ["none", "auto"]
      }],
      /**
       * Caret Color
       * @see https://tailwindcss.com/docs/just-in-time-mode#caret-color-utilities
       */
      "caret-color": [{
        caret: S()
      }],
      /**
       * Color Scheme
       * @see https://tailwindcss.com/docs/color-scheme
       */
      "color-scheme": [{
        scheme: ["normal", "dark", "light", "light-dark", "only-dark", "only-light"]
      }],
      /**
       * Cursor
       * @see https://tailwindcss.com/docs/cursor
       */
      cursor: [{
        cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", R, I]
      }],
      /**
       * Field Sizing
       * @see https://tailwindcss.com/docs/field-sizing
       */
      "field-sizing": [{
        "field-sizing": ["fixed", "content"]
      }],
      /**
       * Pointer Events
       * @see https://tailwindcss.com/docs/pointer-events
       */
      "pointer-events": [{
        "pointer-events": ["auto", "none"]
      }],
      /**
       * Resize
       * @see https://tailwindcss.com/docs/resize
       */
      resize: [{
        resize: ["none", "", "y", "x"]
      }],
      /**
       * Scroll Behavior
       * @see https://tailwindcss.com/docs/scroll-behavior
       */
      "scroll-behavior": [{
        scroll: ["auto", "smooth"]
      }],
      /**
       * Scroll Margin
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-m": [{
        "scroll-m": y()
      }],
      /**
       * Scroll Margin Inline
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mx": [{
        "scroll-mx": y()
      }],
      /**
       * Scroll Margin Block
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-my": [{
        "scroll-my": y()
      }],
      /**
       * Scroll Margin Inline Start
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ms": [{
        "scroll-ms": y()
      }],
      /**
       * Scroll Margin Inline End
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-me": [{
        "scroll-me": y()
      }],
      /**
       * Scroll Margin Block Start
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mbs": [{
        "scroll-mbs": y()
      }],
      /**
       * Scroll Margin Block End
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mbe": [{
        "scroll-mbe": y()
      }],
      /**
       * Scroll Margin Top
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mt": [{
        "scroll-mt": y()
      }],
      /**
       * Scroll Margin Right
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mr": [{
        "scroll-mr": y()
      }],
      /**
       * Scroll Margin Bottom
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mb": [{
        "scroll-mb": y()
      }],
      /**
       * Scroll Margin Left
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ml": [{
        "scroll-ml": y()
      }],
      /**
       * Scroll Padding
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-p": [{
        "scroll-p": y()
      }],
      /**
       * Scroll Padding Inline
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-px": [{
        "scroll-px": y()
      }],
      /**
       * Scroll Padding Block
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-py": [{
        "scroll-py": y()
      }],
      /**
       * Scroll Padding Inline Start
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-ps": [{
        "scroll-ps": y()
      }],
      /**
       * Scroll Padding Inline End
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pe": [{
        "scroll-pe": y()
      }],
      /**
       * Scroll Padding Block Start
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pbs": [{
        "scroll-pbs": y()
      }],
      /**
       * Scroll Padding Block End
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pbe": [{
        "scroll-pbe": y()
      }],
      /**
       * Scroll Padding Top
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pt": [{
        "scroll-pt": y()
      }],
      /**
       * Scroll Padding Right
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pr": [{
        "scroll-pr": y()
      }],
      /**
       * Scroll Padding Bottom
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pb": [{
        "scroll-pb": y()
      }],
      /**
       * Scroll Padding Left
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pl": [{
        "scroll-pl": y()
      }],
      /**
       * Scroll Snap Align
       * @see https://tailwindcss.com/docs/scroll-snap-align
       */
      "snap-align": [{
        snap: ["start", "end", "center", "align-none"]
      }],
      /**
       * Scroll Snap Stop
       * @see https://tailwindcss.com/docs/scroll-snap-stop
       */
      "snap-stop": [{
        snap: ["normal", "always"]
      }],
      /**
       * Scroll Snap Type
       * @see https://tailwindcss.com/docs/scroll-snap-type
       */
      "snap-type": [{
        snap: ["none", "x", "y", "both"]
      }],
      /**
       * Scroll Snap Type Strictness
       * @see https://tailwindcss.com/docs/scroll-snap-type
       */
      "snap-strictness": [{
        snap: ["mandatory", "proximity"]
      }],
      /**
       * Touch Action
       * @see https://tailwindcss.com/docs/touch-action
       */
      touch: [{
        touch: ["auto", "none", "manipulation"]
      }],
      /**
       * Touch Action X
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-x": [{
        "touch-pan": ["x", "left", "right"]
      }],
      /**
       * Touch Action Y
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-y": [{
        "touch-pan": ["y", "up", "down"]
      }],
      /**
       * Touch Action Pinch Zoom
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-pz": ["touch-pinch-zoom"],
      /**
       * User Select
       * @see https://tailwindcss.com/docs/user-select
       */
      select: [{
        select: ["none", "text", "all", "auto"]
      }],
      /**
       * Will Change
       * @see https://tailwindcss.com/docs/will-change
       */
      "will-change": [{
        "will-change": ["auto", "scroll", "contents", "transform", R, I]
      }],
      // -----------
      // --- SVG ---
      // -----------
      /**
       * Fill
       * @see https://tailwindcss.com/docs/fill
       */
      fill: [{
        fill: ["none", ...S()]
      }],
      /**
       * Stroke Width
       * @see https://tailwindcss.com/docs/stroke-width
       */
      "stroke-w": [{
        stroke: [Y, ct, et, vr]
      }],
      /**
       * Stroke
       * @see https://tailwindcss.com/docs/stroke
       */
      stroke: [{
        stroke: ["none", ...S()]
      }],
      // ---------------------
      // --- Accessibility ---
      // ---------------------
      /**
       * Forced Color Adjust
       * @see https://tailwindcss.com/docs/forced-color-adjust
       */
      "forced-color-adjust": [{
        "forced-color-adjust": ["auto", "none"]
      }]
    },
    conflictingClassGroups: {
      overflow: ["overflow-x", "overflow-y"],
      overscroll: ["overscroll-x", "overscroll-y"],
      inset: ["inset-x", "inset-y", "inset-bs", "inset-be", "start", "end", "top", "right", "bottom", "left"],
      "inset-x": ["right", "left"],
      "inset-y": ["top", "bottom"],
      flex: ["basis", "grow", "shrink"],
      gap: ["gap-x", "gap-y"],
      p: ["px", "py", "ps", "pe", "pbs", "pbe", "pt", "pr", "pb", "pl"],
      px: ["pr", "pl"],
      py: ["pt", "pb"],
      m: ["mx", "my", "ms", "me", "mbs", "mbe", "mt", "mr", "mb", "ml"],
      mx: ["mr", "ml"],
      my: ["mt", "mb"],
      size: ["w", "h"],
      "font-size": ["leading"],
      "fvn-normal": ["fvn-ordinal", "fvn-slashed-zero", "fvn-figure", "fvn-spacing", "fvn-fraction"],
      "fvn-ordinal": ["fvn-normal"],
      "fvn-slashed-zero": ["fvn-normal"],
      "fvn-figure": ["fvn-normal"],
      "fvn-spacing": ["fvn-normal"],
      "fvn-fraction": ["fvn-normal"],
      "line-clamp": ["display", "overflow"],
      rounded: ["rounded-s", "rounded-e", "rounded-t", "rounded-r", "rounded-b", "rounded-l", "rounded-ss", "rounded-se", "rounded-ee", "rounded-es", "rounded-tl", "rounded-tr", "rounded-br", "rounded-bl"],
      "rounded-s": ["rounded-ss", "rounded-es"],
      "rounded-e": ["rounded-se", "rounded-ee"],
      "rounded-t": ["rounded-tl", "rounded-tr"],
      "rounded-r": ["rounded-tr", "rounded-br"],
      "rounded-b": ["rounded-br", "rounded-bl"],
      "rounded-l": ["rounded-tl", "rounded-bl"],
      "border-spacing": ["border-spacing-x", "border-spacing-y"],
      "border-w": ["border-w-x", "border-w-y", "border-w-s", "border-w-e", "border-w-bs", "border-w-be", "border-w-t", "border-w-r", "border-w-b", "border-w-l"],
      "border-w-x": ["border-w-r", "border-w-l"],
      "border-w-y": ["border-w-t", "border-w-b"],
      "border-color": ["border-color-x", "border-color-y", "border-color-s", "border-color-e", "border-color-bs", "border-color-be", "border-color-t", "border-color-r", "border-color-b", "border-color-l"],
      "border-color-x": ["border-color-r", "border-color-l"],
      "border-color-y": ["border-color-t", "border-color-b"],
      translate: ["translate-x", "translate-y", "translate-none"],
      "translate-none": ["translate", "translate-x", "translate-y", "translate-z"],
      "scroll-m": ["scroll-mx", "scroll-my", "scroll-ms", "scroll-me", "scroll-mbs", "scroll-mbe", "scroll-mt", "scroll-mr", "scroll-mb", "scroll-ml"],
      "scroll-mx": ["scroll-mr", "scroll-ml"],
      "scroll-my": ["scroll-mt", "scroll-mb"],
      "scroll-p": ["scroll-px", "scroll-py", "scroll-ps", "scroll-pe", "scroll-pbs", "scroll-pbe", "scroll-pt", "scroll-pr", "scroll-pb", "scroll-pl"],
      "scroll-px": ["scroll-pr", "scroll-pl"],
      "scroll-py": ["scroll-pt", "scroll-pb"],
      touch: ["touch-x", "touch-y", "touch-pz"],
      "touch-x": ["touch"],
      "touch-y": ["touch"],
      "touch-pz": ["touch"]
    },
    conflictingClassGroupModifiers: {
      "font-size": ["leading"]
    },
    orderSensitiveModifiers: ["*", "**", "after", "backdrop", "before", "details-content", "file", "first-letter", "first-line", "marker", "placeholder", "selection"]
  };
}, pt = /* @__PURE__ */ $o(ts), Qs = ({ children: t }) => /* @__PURE__ */ e("html", { lang: "en", children: /* @__PURE__ */ e("body", { className: "antialiased font-sans", children: /* @__PURE__ */ r("div", { className: "min-h-screen bg-[#050505] text-[#f0f0f0] selection:bg-ms-primary/30", children: [
  /* @__PURE__ */ e("header", { className: "fixed top-0 left-0 right-0 h-16 border-b border-white/5 bg-[#050505]/80 backdrop-blur-xl z-50 flex items-center px-6 justify-between", children: /* @__PURE__ */ r("div", { className: "flex items-center gap-3", children: [
    /* @__PURE__ */ e("div", { className: "w-8 h-8 rounded-lg bg-gradient-to-tr from-ms-primary to-ms-secondary shadow-lg shadow-ms-primary/20 flex items-center justify-center font-black text-white italic", children: "M" }),
    /* @__PURE__ */ e("span", { className: "font-black uppercase tracking-widest text-sm bg-clip-text text-transparent bg-gradient-to-r from-white to-white/50", children: "ModuSnap" })
  ] }) }),
  /* @__PURE__ */ e("aside", { className: "fixed left-0 top-16 bottom-0 w-20 border-r border-white/5 bg-[#050505]/50 backdrop-blur-sm z-40 hidden md:flex flex-col items-center py-8 gap-6" }),
  /* @__PURE__ */ e("main", { className: "pt-16 md:pl-20 min-h-screen", children: /* @__PURE__ */ e("div", { className: "max-w-[1600px] mx-auto p-8 animate-in fade-in slide-in-from-bottom-4 duration-1000", children: t }) }),
  /* @__PURE__ */ e("div", { className: "fixed top-[-10%] right-[-10%] w-[40%] h-[40%] bg-ms-primary/5 blur-[120px] pointer-events-none rounded-full" }),
  /* @__PURE__ */ e("div", { className: "fixed bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-ms-secondary/5 blur-[120px] pointer-events-none rounded-full" })
] }) }) }), rs = (t) => {
  if (!Number.isFinite(t) || t <= 0) return "0 B";
  const a = ["B", "KB", "MB", "GB", "TB"];
  let o = t, s = 0;
  for (; o >= 1024 && s < a.length - 1; )
    o /= 1024, s += 1;
  return `${o.toFixed(o >= 100 || s === 0 ? 0 : 1)} ${a[s]}`;
}, Dt = (t) => {
  const a = Number(t);
  return Number.isFinite(a) ? Math.max(0, Math.min(100, a)) : 0;
}, Ys = ({ telemetry: t, config: a, className: o = "" }) => {
  var k, M, g, L, N, O, E, P, V, J, D, se;
  const [s, i] = x(t);
  if (we(() => {
    if (t) {
      i(t);
      return;
    }
    const X = async () => {
      try {
        const y = await fetch("/api/llm/api/hardware/profile");
        y.ok && i(await y.json());
      } catch (y) {
        console.error("HardwareWidget: Auto-fetch failed", y);
      }
    };
    X();
    const le = setInterval(X, 5e3);
    return () => clearInterval(le);
  }, [t]), !s || !s.ok) return null;
  const {
    showCpu: l = !0,
    showMemory: c = !0,
    showDisk: h = !0,
    showGpu: d = !0,
    showTemperature: m = !0
  } = a || {};
  return /* @__PURE__ */ r(
    "div",
    {
      className: `rounded-3xl border border-ms-border bg-ms-glass backdrop-blur-2xl p-6 shadow-2xl flex flex-col gap-6 ${o} group relative overflow-hidden`,
      style: {
        boxShadow: "0 20px 80px -20px var(--ms-accent-glow), 0 0 1px 1px var(--ms-border)"
      },
      children: [
        /* @__PURE__ */ e("div", { className: "absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" }),
        /* @__PURE__ */ r("div", { className: "flex items-center justify-between z-10", children: [
          /* @__PURE__ */ r("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ e("div", { className: "w-10 h-10 rounded-2xl bg-gradient-to-tr from-ms-primary to-ms-secondary flex items-center justify-center shadow-lg shadow-ms-primary/20", children: /* @__PURE__ */ e(_a, { className: "w-5 h-5 text-white" }) }),
            /* @__PURE__ */ r("div", { children: [
              /* @__PURE__ */ e("h4", { className: "text-xs font-black uppercase tracking-[0.2em] text-ms-text", children: "Hardware Telemetry" }),
              /* @__PURE__ */ e("p", { className: "text-[9px] text-ms-text-secondary font-bold uppercase tracking-widest italic", children: "ModuSnap Real-time OS Profiler" })
            ] })
          ] }),
          /* @__PURE__ */ e("div", { className: "flex gap-2", children: /* @__PURE__ */ e("div", { className: "px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[9px] font-black text-emerald-400 uppercase tracking-tighter animate-pulse", children: "SENSORS LNK-01: OK" }) })
        ] }),
        /* @__PURE__ */ r("div", { className: "grid grid-cols-2 gap-4 z-10", children: [
          l && /* @__PURE__ */ r("div", { className: "rounded-2xl border border-ms-border bg-black/40 p-4 transition-all group-hover:bg-black/60", children: [
            /* @__PURE__ */ r("div", { className: "flex items-center justify-between text-[10px] font-bold uppercase tracking-widest text-ms-text-secondary mb-3", children: [
              /* @__PURE__ */ r("span", { className: "flex items-center gap-1.5", children: [
                /* @__PURE__ */ e(Ma, { size: 12, className: "text-cyan-400" }),
                " CPU Core"
              ] }),
              /* @__PURE__ */ r("span", { className: "text-ms-text font-black", children: [
                ((k = s.cpu) == null ? void 0 : k.usagePercent) ?? 0,
                "%"
              ] })
            ] }),
            /* @__PURE__ */ e("div", { className: "h-1.5 bg-white/5 rounded-full overflow-hidden mb-2", children: /* @__PURE__ */ e(
              "div",
              {
                className: "h-full bg-gradient-to-r from-cyan-600 to-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.6)] transition-all duration-700 ease-out",
                style: { width: `${Dt((M = s.cpu) == null ? void 0 : M.usagePercent)}%` }
              }
            ) }),
            m && /* @__PURE__ */ r("div", { className: "text-[9px] font-mono text-ms-text-secondary text-right uppercase tracking-widest", children: [
              "THERMAL: ",
              typeof ((g = s.cpu) == null ? void 0 : g.tempC) == "number" ? `${s.cpu.tempC}°C` : "STABLE"
            ] })
          ] }),
          c && /* @__PURE__ */ r("div", { className: "rounded-2xl border border-ms-border bg-black/40 p-4 transition-all group-hover:bg-black/60", children: [
            /* @__PURE__ */ r("div", { className: "flex items-center justify-between text-[10px] font-bold uppercase tracking-widest text-ms-text-secondary mb-3", children: [
              /* @__PURE__ */ r("span", { className: "flex items-center gap-1.5", children: [
                /* @__PURE__ */ e(_r, { size: 12, className: "text-emerald-400" }),
                " Memory"
              ] }),
              /* @__PURE__ */ r("span", { className: "text-ms-text font-black", children: [
                ((L = s.memory) == null ? void 0 : L.usagePercent) ?? 0,
                "%"
              ] })
            ] }),
            /* @__PURE__ */ e("div", { className: "h-1.5 bg-white/5 rounded-full overflow-hidden mb-2", children: /* @__PURE__ */ e(
              "div",
              {
                className: "h-full bg-gradient-to-r from-emerald-600 to-emerald-400 shadow-[0_0_15px_rgba(52,211,153,0.6)] transition-all duration-700 ease-out",
                style: { width: `${Dt((N = s.memory) == null ? void 0 : N.usagePercent)}%` }
              }
            ) }),
            /* @__PURE__ */ r("div", { className: "text-[9px] font-mono text-ms-text-secondary text-right uppercase tracking-widest", children: [
              "ALLOC: ",
              ((O = s.memory) == null ? void 0 : O.usedMiB) ?? 0,
              "MiB / ",
              ((E = s.memory) == null ? void 0 : E.totalMiB) ?? 0,
              "MiB"
            ] })
          ] }),
          d && /* @__PURE__ */ r("div", { className: "col-span-2 rounded-2xl border border-ms-border bg-black/40 p-4 transition-all group-hover:bg-black/60", children: [
            /* @__PURE__ */ r("div", { className: "flex items-center justify-between text-[10px] font-bold uppercase tracking-widest text-ms-text-secondary mb-3", children: [
              /* @__PURE__ */ r("span", { className: "flex items-center gap-1.5", children: [
                /* @__PURE__ */ e(Pa, { size: 12, className: "text-fuchsia-400" }),
                " Neural GPU Accelerants"
              ] }),
              /* @__PURE__ */ r("span", { className: "text-ms-text font-black", children: [
                ((P = s.gpu) == null ? void 0 : P.usagePercent) ?? 0,
                "%"
              ] })
            ] }),
            /* @__PURE__ */ e("div", { className: "h-1.5 bg-white/5 rounded-full overflow-hidden mb-3", children: /* @__PURE__ */ e(
              "div",
              {
                className: "h-full bg-gradient-to-r from-fuchsia-600 to-fuchsia-400 shadow-[0_0_15px_rgba(192,38,211,0.6)] transition-all duration-700 ease-out",
                style: { width: `${Dt((V = s.gpu) == null ? void 0 : V.usagePercent)}%` }
              }
            ) }),
            /* @__PURE__ */ r("div", { className: "flex justify-between items-center text-[9px] font-mono text-ms-text-secondary uppercase tracking-widest", children: [
              /* @__PURE__ */ r("span", { children: [
                "VRAM: ",
                ((J = s.gpu) == null ? void 0 : J.memoryUsedMiB) ?? 0,
                " / ",
                ((D = s.gpu) == null ? void 0 : D.memoryTotalMiB) ?? 0,
                " MiB"
              ] }),
              /* @__PURE__ */ r("span", { children: [
                "TEMP: ",
                ((se = s.gpu) == null ? void 0 : se.tempC) ?? 0,
                "°C"
              ] })
            ] })
          ] })
        ] }),
        h && s.disk && /* @__PURE__ */ r("div", { className: "z-10 px-4 py-2 rounded-xl bg-white/5 border border-white/5 text-[9px] font-mono text-ms-text-secondary uppercase tracking-widest flex justify-between items-center", children: [
          /* @__PURE__ */ e("span", { children: "STORAGE HUB CLUSTER: PRE-READY" }),
          /* @__PURE__ */ r("span", { children: [
            "FREE SPACE: ",
            rs(s.disk.freeBytes || 0)
          ] })
        ] })
      ]
    }
  );
};
function Xs({ isOpen: t, onClose: a, modelFolders: o, onDownloadComplete: s }) {
  const [i, l] = x(""), [c, h] = x([]), [d, m] = x(!1), [k, M] = x({}), [g, L] = x(null), [N, O] = x(""), [E, P] = x(!1), [V, J] = x(""), D = St(async (y) => {
    if (t) {
      y ? P(!0) : m(!0);
      try {
        const B = y ? `&cursor=${encodeURIComponent(y)}` : "", ne = await fetch(`/api/models/huggingface?q=${encodeURIComponent(i)}&limit=60${B}`, { cache: "no-store" }), ce = await ne.json();
        if (!ne.ok) {
          J(String((ce == null ? void 0 : ce.error) || `Hugging Face fetch failed (${ne.status})`)), y || (h([]), O(""));
          return;
        }
        J("");
        const ue = Array.isArray(ce == null ? void 0 : ce.items) ? ce.items : [];
        h((U) => y ? [...U, ...ue] : ue), O(String((ce == null ? void 0 : ce.nextCursor) || "")), M((U) => {
          const A = { ...U };
          for (const K of ue)
            if (!A[K.id]) {
              const W = K.files.find((ae) => /\.(safetensors|ckpt|pt|pth|bin|onnx)$/i.test(ae));
              W && (A[K.id] = W);
            }
          return A;
        });
      } finally {
        y ? P(!1) : m(!1);
      }
    }
  }, [t, i]);
  we(() => {
    D();
  }, [D]), we(() => {
    const y = () => {
      D();
    };
    return window.addEventListener("modusnap-settings-updated", y), () => window.removeEventListener("modusnap-settings-updated", y);
  }, [D]);
  const se = Pe(() => o.length > 0 ? o : ["checkpoints", "loras", "vae"], [o]), X = St((y, B) => {
    const ne = `${B} ${y.pipelineTag || ""} ${(y.tags || []).join(" ")}`.toLowerCase();
    return ne.includes("lora") ? "loras" : ne.includes("controlnet") ? "controlnet" : ne.includes("vae") ? "vae" : ne.includes("clip") && ne.includes("vision") ? "clip_vision" : ne.includes("embedding") || ne.includes("textual inversion") ? "embeddings" : ne.includes("upscale") ? "upscale_models" : /\.(safetensors|ckpt|pt|pth)$/i.test(B) ? "checkpoints" : /onnx/i.test(B) ? "onnx" : "checkpoints";
  }, []), le = async (y) => {
    const B = k[y.id];
    if (!B) return;
    const ne = X(y, B), ce = se.includes(ne) ? ne : "checkpoints";
    L(y.id);
    try {
      const ue = await fetch("/api/models", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "download_hf",
          repoId: y.id,
          filename: B,
          targetFolder: ce,
          pipelineTag: y.pipelineTag || "",
          tags: y.tags || []
        })
      });
      if (!ue.ok) {
        const U = await ue.json().catch(() => ({}));
        throw new Error((U == null ? void 0 : U.error) || "Download failed");
      }
      s == null || s();
    } catch (ue) {
      console.error("HF install failed", ue);
    } finally {
      L(null);
    }
  };
  return t ? /* @__PURE__ */ r("div", { className: "flex flex-col h-[calc(100vh-48px)] bg-[#0a0a0a]/90 backdrop-blur-3xl border border-cyan-500/20 rounded-3xl transition-all duration-500 z-40 absolute left-28 top-6 w-[520px] opacity-100 translate-x-0 shadow-[0_0_60px_rgba(6,182,212,0.2),inset_0_1px_0_rgba(255,255,255,0.05)]", children: [
    /* @__PURE__ */ r("div", { className: "h-16 border-b border-cyan-500/20 flex items-center justify-between px-6 shrink-0 bg-gradient-to-r from-cyan-900/20 to-transparent", children: [
      /* @__PURE__ */ e("h2", { className: "text-white font-extrabold tracking-wide drop-shadow-[0_0_10px_rgba(6,182,212,0.4)]", children: "Hugging Face Hub" }),
      /* @__PURE__ */ r("div", { className: "flex items-center space-x-2", children: [
        /* @__PURE__ */ e("button", { onClick: () => D(), className: "w-8 h-8 rounded-full flex items-center justify-center bg-black/40 hover:bg-cyan-900/60 border border-white/10 hover:border-cyan-500/60 text-gray-400 hover:text-white transition-all", children: /* @__PURE__ */ e(_t, { className: `w-4 h-4 ${d ? "animate-spin" : ""}` }) }),
        /* @__PURE__ */ e("button", { onClick: a, className: "w-8 h-8 rounded-full flex items-center justify-center bg-black/40 hover:bg-cyan-900/60 border border-white/10 hover:border-cyan-500/60 text-gray-400 hover:text-white transition-all", children: /* @__PURE__ */ e(De, { className: "w-4 h-4" }) })
      ] })
    ] }),
    /* @__PURE__ */ r("div", { className: "p-3 border-b border-cyan-500/10 space-y-2 bg-black/20", children: [
      /* @__PURE__ */ r("div", { className: "relative", children: [
        /* @__PURE__ */ e(lt, { className: "w-4 h-4 absolute text-cyan-400/70 left-3 top-1/2 transform -translate-y-1/2" }),
        /* @__PURE__ */ e(
          "input",
          {
            type: "text",
            value: i,
            onChange: (y) => l(y.target.value),
            placeholder: "Search Hugging Face models...",
            className: "w-full bg-black/40 border border-white/10 rounded-xl py-2 pl-9 pr-3 text-sm text-gray-200 focus:outline-none focus:border-cyan-500/60 focus:bg-white/5 transition-all"
          }
        )
      ] }),
      /* @__PURE__ */ e("div", { className: "text-[11px] text-gray-400/80 font-medium", children: "List view only (HF-style): install folder is inferred automatically from model/file type." })
    ] }),
    /* @__PURE__ */ e("div", { className: "flex-1 overflow-y-auto p-3 custom-scrollbar space-y-2", children: d ? /* @__PURE__ */ r("div", { className: "h-full flex items-center justify-center text-gray-400 text-sm", children: [
      /* @__PURE__ */ e(Ue, { className: "w-4 h-4 animate-spin mr-2" }),
      "Loading models..."
    ] }) : /* @__PURE__ */ r(qe, { children: [
      c.map((y) => /* @__PURE__ */ r("div", { className: "rounded-xl border border-white/5 bg-gradient-to-b from-white/[0.04] to-black/40 hover:border-cyan-500/30 hover:from-cyan-500/[0.08] transition-all p-3 space-y-3", children: [
        /* @__PURE__ */ r("div", { className: "flex items-start space-x-3", children: [
          /* @__PURE__ */ e("div", { className: "w-16 h-16 rounded-xl bg-black/50 border border-white/10 overflow-hidden shrink-0 shadow-[0_0_10px_rgba(0,0,0,0.5)]", children: y.previewImage ? /* @__PURE__ */ e("img", { src: y.previewImage, alt: y.id, className: "w-full h-full object-cover" }) : /* @__PURE__ */ e("div", { className: "w-full h-full flex items-center justify-center text-[11px] font-bold text-cyan-500/50 uppercase tracking-widest", children: "HF" }) }),
          /* @__PURE__ */ r("div", { className: "min-w-0 flex-1", children: [
            /* @__PURE__ */ r("div", { className: "flex items-center justify-between gap-2", children: [
              /* @__PURE__ */ e("div", { className: "text-sm font-semibold text-cyan-300 truncate", children: y.id }),
              /* @__PURE__ */ r("span", { className: "text-[10px] text-cyan-200/60 font-mono shrink-0 bg-cyan-900/20 px-1.5 py-0.5 rounded border border-cyan-500/20", children: [
                y.downloads,
                " dl"
              ] })
            ] }),
            /* @__PURE__ */ r("div", { className: "text-[11px] text-gray-400 truncate mt-1", children: [
              y.pipelineTag || "no pipeline tag",
              " • ",
              /* @__PURE__ */ r("span", { className: "text-pink-400/80 p-0.5 rounded", children: [
                y.likes,
                " likes"
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ r(
          "select",
          {
            value: k[y.id] || "",
            onChange: (B) => M((ne) => ({ ...ne, [y.id]: B.target.value })),
            className: "w-full bg-black/40 border border-white/10 rounded-lg text-xs px-2 py-1.5 text-gray-200 focus:outline-none focus:border-cyan-500/50",
            children: [
              /* @__PURE__ */ e("option", { value: "", children: "Select file..." }),
              y.files.map((B) => /* @__PURE__ */ e("option", { value: B, children: B }, B))
            ]
          }
        ),
        /* @__PURE__ */ e("div", { className: "flex items-center justify-between gap-2", children: /* @__PURE__ */ r(
          "button",
          {
            onClick: () => le(y),
            disabled: !k[y.id] || g === y.id,
            className: "flex-1 py-1.5 rounded-lg font-semibold bg-cyan-600/20 border border-cyan-500/30 text-cyan-200 text-xs hover:bg-cyan-600/30 hover:shadow-[0_0_15px_rgba(6,182,212,0.3)] disabled:opacity-40 transition-all flex items-center justify-center",
            children: [
              g === y.id ? /* @__PURE__ */ e(Ue, { className: "w-3.5 h-3.5 mr-1.5 animate-spin" }) : /* @__PURE__ */ e(qt, { className: "w-3.5 h-3.5 mr-1.5" }),
              "Download & Install"
            ]
          }
        ) }),
        k[y.id] && /* @__PURE__ */ r("div", { className: "text-[10px] text-gray-500 font-medium", children: [
          "Auto target folder: ",
          /* @__PURE__ */ e("span", { className: "text-cyan-400/70 py-0.5 px-1 bg-cyan-900/10 rounded", children: X(y, k[y.id] || "") })
        ] })
      ] }, y.id)),
      V && /* @__PURE__ */ e("div", { className: "mt-2 rounded-xl border border-amber-500/20 bg-amber-500/10 text-amber-200 text-xs px-3 py-2 shadow-[0_0_10px_rgba(245,158,11,0.2)]", children: V }),
      N && /* @__PURE__ */ e(
        "button",
        {
          onClick: () => D(N),
          disabled: E,
          className: "mt-3 px-4 py-2 rounded-lg border border-white/10 bg-white/5 text-gray-200 text-xs hover:bg-white/10 disabled:opacity-40",
          children: E ? "Loading more..." : "Load more"
        }
      )
    ] }) })
  ] }) : null;
}
function Zs({ onClose: t }) {
  const [a, o] = x([]), [s, i] = x(!0);
  return we(() => {
    (async () => {
      try {
        const c = await fetch("/api/hdd");
        if (c.ok) {
          const h = await c.json();
          o(h.images || []);
        }
      } catch (c) {
        console.error("Failed to fetch gallery", c);
      } finally {
        i(!1);
      }
    })();
  }, []), /* @__PURE__ */ r("div", { className: "absolute bottom-6 left-28 right-6 h-56 bg-[#0a0f1a]/95 backdrop-blur-3xl border border-fuchsia-500/30 shadow-[0_-20px_80px_rgba(217,70,239,0.25),inset_0_1px_0_rgba(255,255,255,0.05)] rounded-3xl z-40 flex flex-col transition-all transform duration-500 overflow-hidden", children: [
    /* @__PURE__ */ r("div", { className: "flex items-center justify-between px-6 py-3 border-b border-fuchsia-500/20 bg-gradient-to-r from-fuchsia-900/30 via-transparent to-transparent", children: [
      /* @__PURE__ */ r("h2", { className: "text-sm font-extrabold text-white flex items-center uppercase tracking-wider drop-shadow-[0_0_10px_rgba(217,70,239,0.5)]", children: [
        /* @__PURE__ */ e(Mr, { className: "w-4 h-4 mr-3 text-cyan-400 drop-shadow-[0_0_8px_rgba(6,182,212,0.8)]" }),
        "HDD Gallery View"
      ] }),
      /* @__PURE__ */ r("div", { className: "flex items-center space-x-4", children: [
        /* @__PURE__ */ r("span", { className: "text-[11px] text-fuchsia-200/60 font-medium tracking-wide bg-fuchsia-500/10 px-2 py-0.5 rounded-full border border-fuchsia-500/20", children: [
          a.length,
          " Outputs"
        ] }),
        /* @__PURE__ */ e("button", { onClick: t, className: "w-8 h-8 rounded-full bg-black/40 hover:bg-fuchsia-900/60 border border-white/10 hover:border-fuchsia-500/60 text-gray-400 hover:text-white transition-all flex items-center justify-center", children: /* @__PURE__ */ e(De, { className: "w-4 h-4" }) })
      ] })
    ] }),
    /* @__PURE__ */ e("div", { className: "flex-1 overflow-x-auto overflow-y-hidden custom-scrollbar p-5 flex items-center space-x-5", children: s ? /* @__PURE__ */ r("div", { className: "w-full flex justify-center items-center text-fuchsia-200/60 text-sm h-full font-medium", children: [
      /* @__PURE__ */ e(Ue, { className: "w-5 h-5 mr-3 animate-spin text-fuchsia-400" }),
      "Indexing local drive..."
    ] }) : a.length === 0 ? /* @__PURE__ */ r("div", { className: "w-full flex flex-col justify-center items-center text-gray-500 text-xs h-full opacity-60 space-y-3", children: [
      /* @__PURE__ */ e(Pr, { className: "w-10 h-10 opacity-50 text-fuchsia-500/50" }),
      /* @__PURE__ */ e("p", { className: "uppercase tracking-widest font-semibold", children: "No generated outputs found" })
    ] }) : a.map((l, c) => /* @__PURE__ */ r("div", { className: "relative group flex-shrink-0 h-full aspect-square rounded-2xl overflow-hidden border border-white/5 hover:border-fuchsia-400 cursor-pointer bg-black/50 shadow-[0_0_15px_rgba(0,0,0,0.5)] hover:shadow-[0_0_25px_rgba(217,70,239,0.3)] transition-all", children: [
      /* @__PURE__ */ e(
        "img",
        {
          src: l.url,
          alt: l.filename,
          className: "w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
        }
      ),
      /* @__PURE__ */ r("div", { className: "absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0a0f1a]/95 via-[#0a0f1a]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-4 pt-12", children: [
        /* @__PURE__ */ e("span", { className: "text-[10px] text-white/90 font-medium truncate w-28 drop-shadow-md", children: l.filename }),
        /* @__PURE__ */ e("a", { href: l.url, download: l.filename, onClick: (h) => h.stopPropagation(), className: "w-8 h-8 rounded-full bg-cyan-500/20 border border-cyan-400/30 text-cyan-300 hover:bg-cyan-500/40 hover:text-white transition-all flex items-center justify-center shadow-[0_0_10px_rgba(6,182,212,0.4)]", children: /* @__PURE__ */ e(qt, { className: "w-4 h-4" }) })
      ] })
    ] }, c)) })
  ] });
}
function en({ isOpen: t, onClose: a, onFoldersChanged: o }) {
  const [s, i] = x(!1), [l, c] = x([]), [h, d] = x(""), [m, k] = x({}), [M, g] = x(""), [L, N] = x({}), [O, E] = x(null), [P, V] = x("list"), [J, D] = x([]), [se, X] = x(""), le = St(async () => {
    if (t) {
      i(!0);
      try {
        const K = await (await fetch("/api/models/catalog", { cache: "no-store" })).json(), W = K != null && K.buckets && typeof K.buckets == "object" ? K.buckets : {}, ae = Array.isArray(K == null ? void 0 : K.roots) ? K.roots : [];
        D(ae), !se && ae.length > 0 && X(String(ae[0].path || ""));
        const Ce = Object.entries(W).map(([ie, S]) => ({
          name: ie,
          relativePath: ie,
          files: Array.isArray(S) ? S.filter((oe) => !se || String((oe == null ? void 0 : oe.rootPath) || "") === se).map((oe) => ({
            name: String((oe == null ? void 0 : oe.name) || ""),
            relativePath: String((oe == null ? void 0 : oe.relativePath) || ""),
            size: Number((oe == null ? void 0 : oe.size) || 0),
            modifiedAt: Number((oe == null ? void 0 : oe.modifiedAt) || 0),
            rootPath: String((oe == null ? void 0 : oe.rootPath) || ""),
            rootLabel: String((oe == null ? void 0 : oe.rootLabel) || "")
          })) : []
        })).sort((ie, S) => ie.name.localeCompare(S.name));
        c(Ce), o == null || o(Ce.map((ie) => ie.name));
      } catch (A) {
        console.error("Failed to load model folders", A);
      } finally {
        i(!1);
      }
    }
  }, [t, o, se]);
  we(() => {
    le();
  }, [le]);
  const y = Pe(() => {
    const A = h.trim().toLowerCase();
    return A ? l.map((K) => ({
      ...K,
      files: K.files.filter((W) => W.name.toLowerCase().includes(A) || W.relativePath.toLowerCase().includes(A))
    })).filter((K) => K.name.toLowerCase().includes(A) || K.files.length > 0) : l;
  }, [l, h]), B = Pe(() => y.flatMap(
    (A) => A.files.map((K) => ({
      ...K,
      folder: A.relativePath
    }))
  ), [y]), ne = async () => {
    const A = M.trim();
    if (!A) return;
    (await fetch("/api/models", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "create_folder", folderPath: A, rootPath: se || void 0 })
    })).ok && (g(""), await le());
  }, ce = async (A) => {
    var W, ae;
    const K = L[A];
    if (K) {
      E(A);
      try {
        (await fetch("/api/models", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: "move_file",
            sourceRelativePath: A,
            targetFolder: K,
            sourceRootPath: ((ae = (W = l.find((ie) => ie.files.some((S) => S.relativePath === A))) == null ? void 0 : W.files.find((ie) => ie.relativePath === A)) == null ? void 0 : ae.rootPath) || se || void 0,
            targetRootPath: se || void 0
          })
        })).ok && await le();
      } finally {
        E(null);
      }
    }
  }, ue = () => {
    const A = {};
    for (const K of y)
      A[K.relativePath] = !0;
    k(A);
  }, U = () => {
    k({});
  };
  return t ? /* @__PURE__ */ r("div", { className: "flex flex-col h-[calc(100vh-48px)] bg-[#0a0a0a]/90 backdrop-blur-3xl border border-purple-500/20 rounded-3xl transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] z-40 absolute left-28 top-6 w-[420px] opacity-100 translate-x-0 shadow-[0_0_60px_rgba(168,85,247,0.2),inset_0_1px_0_rgba(255,255,255,0.05)]", children: [
    /* @__PURE__ */ r("div", { className: "h-16 border-b border-purple-500/20 flex items-center justify-between px-6 shrink-0 bg-gradient-to-r from-purple-900/20 to-transparent", children: [
      /* @__PURE__ */ e("h2", { className: "text-white font-extrabold tracking-wide drop-shadow-[0_0_10px_rgba(168,85,247,0.4)]", children: "Model Library" }),
      /* @__PURE__ */ r("div", { className: "flex items-center space-x-2", children: [
        /* @__PURE__ */ e("button", { onClick: le, className: "w-8 h-8 rounded-full flex items-center justify-center bg-black/40 hover:bg-purple-900/60 border border-white/10 hover:border-purple-500/60 text-gray-400 hover:text-white transition-all", children: /* @__PURE__ */ e(_t, { className: `w-4 h-4 ${s ? "animate-spin" : ""}` }) }),
        /* @__PURE__ */ e("button", { onClick: a, className: "w-8 h-8 rounded-full flex items-center justify-center bg-black/40 hover:bg-purple-900/60 border border-white/10 hover:border-purple-500/60 text-gray-400 hover:text-white transition-all", children: /* @__PURE__ */ e(De, { className: "w-4 h-4" }) })
      ] })
    ] }),
    /* @__PURE__ */ r("div", { className: "p-3 border-b border-purple-500/10 space-y-2 bg-black/20", children: [
      /* @__PURE__ */ r("div", { className: "relative", children: [
        /* @__PURE__ */ e(lt, { className: "w-4 h-4 absolute text-purple-400/70 left-3 top-1/2 transform -translate-y-1/2" }),
        /* @__PURE__ */ e(
          "input",
          {
            type: "text",
            placeholder: "Search models...",
            className: "w-full bg-black/40 border border-white/10 rounded-xl py-2 pl-9 pr-3 text-sm text-gray-200 focus:outline-none focus:border-purple-500/60 focus:bg-white/5 transition-all",
            value: h,
            onChange: (A) => d(A.target.value)
          }
        )
      ] }),
      /* @__PURE__ */ r("div", { className: "flex items-center space-x-2", children: [
        /* @__PURE__ */ e(
          "input",
          {
            type: "text",
            placeholder: "New folder (e.g. checkpoints/custom)",
            value: M,
            onChange: (A) => g(A.target.value),
            className: "flex-1 bg-black/40 border border-white/10 rounded-lg py-1.5 px-3 text-xs text-gray-200 focus:outline-none focus:border-purple-500/60"
          }
        ),
        /* @__PURE__ */ r("button", { onClick: ne, className: "px-3 py-1.5 rounded-lg bg-cyan-600/20 border border-cyan-500/30 text-cyan-200 text-xs hover:bg-cyan-600/30 hover:shadow-[0_0_10px_rgba(6,182,212,0.3)] transition-all flex items-center", children: [
          /* @__PURE__ */ e(Ar, { className: "w-3.5 h-3.5 mr-1.5" }),
          "Create"
        ] })
      ] }),
      /* @__PURE__ */ r("div", { className: "flex items-center justify-between text-xs", children: [
        /* @__PURE__ */ r("span", { className: "text-gray-400 font-medium", children: [
          "Showing ",
          /* @__PURE__ */ e("span", { className: "text-white", children: B.length }),
          " files"
        ] }),
        /* @__PURE__ */ r("div", { className: "flex items-center space-x-1", children: [
          /* @__PURE__ */ e("button", { onClick: ue, className: "px-2 py-1 rounded-md bg-white/5 border border-white/10 text-gray-300 hover:bg-white/10 hover:text-white transition-colors", children: "Expand" }),
          /* @__PURE__ */ e("button", { onClick: U, className: "px-2 py-1 rounded-md bg-white/5 border border-white/10 text-gray-300 hover:bg-white/10 hover:text-white transition-colors", children: "Collapse" }),
          /* @__PURE__ */ r("div", { className: "flex items-center space-x-1 bg-black/40 border border-white/10 rounded-lg p-1", children: [
            /* @__PURE__ */ e("button", { onClick: () => V("list"), className: `px-2 py-1 rounded transition-colors ${P === "list" ? "bg-purple-500/20 text-purple-200 shadow-sm" : "text-gray-400 hover:text-white"}`, children: /* @__PURE__ */ e(Aa, { className: "w-3.5 h-3.5" }) }),
            /* @__PURE__ */ e("button", { onClick: () => V("preview"), className: `px-2 py-1 rounded transition-colors ${P === "preview" ? "bg-purple-500/20 text-purple-200 shadow-sm" : "text-gray-400 hover:text-white"}`, children: /* @__PURE__ */ e(Tr, { className: "w-3.5 h-3.5" }) })
          ] })
        ] })
      ] }),
      J.length > 1 && /* @__PURE__ */ e("div", { className: "pt-1", children: /* @__PURE__ */ e(
        "select",
        {
          value: se,
          onChange: (A) => X(A.target.value),
          className: "w-full bg-black/40 border border-white/10 rounded-lg py-1.5 px-3 text-xs text-gray-200 focus:outline-none focus:border-purple-500/60",
          children: J.map((A) => /* @__PURE__ */ r("option", { value: A.path, children: [
            A.label,
            ": ",
            A.path
          ] }, A.path))
        }
      ) })
    ] }),
    /* @__PURE__ */ e("div", { className: "flex-1 overflow-y-auto p-3 space-y-2 custom-scrollbar", children: P === "preview" ? /* @__PURE__ */ e("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-2", children: B.map((A) => /* @__PURE__ */ r("div", { className: "rounded-xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-black/40 hover:border-purple-500/30 hover:from-purple-500/[0.08] transition-all p-2 space-y-1", children: [
      /* @__PURE__ */ e("div", { className: "text-xs text-gray-200 truncate font-medium", title: A.relativePath, children: A.name }),
      /* @__PURE__ */ r("div", { className: "text-[10px] text-gray-500 truncate", children: [
        A.folder,
        A.rootPath ? ` • ${A.rootPath}` : ""
      ] }),
      /* @__PURE__ */ r("div", { className: "text-[10px] text-purple-300/60", children: [
        (A.size / (1024 * 1024)).toFixed(2),
        " MB"
      ] })
    ] }, A.relativePath)) }) : y.map((A) => {
      const K = !!m[A.relativePath];
      return /* @__PURE__ */ r("div", { className: "rounded-xl border border-white/5 bg-black/20 hover:border-purple-500/20 transition-colors", children: [
        /* @__PURE__ */ r(
          "button",
          {
            onClick: () => k((W) => ({ ...W, [A.relativePath]: !W[A.relativePath] })),
            className: "w-full px-3 py-2 flex items-center justify-between hover:bg-white/5 transition-colors rounded-xl",
            children: [
              /* @__PURE__ */ r("div", { className: "flex items-center text-left", children: [
                K ? /* @__PURE__ */ e(jr, { className: "w-4 h-4 mr-2 text-purple-400" }) : /* @__PURE__ */ e(Ir, { className: "w-4 h-4 mr-2 text-gray-500" }),
                /* @__PURE__ */ e(Ta, { className: "w-4 h-4 mr-2 text-cyan-400" }),
                /* @__PURE__ */ e("span", { className: "text-gray-100 text-sm font-medium", children: A.name })
              ] }),
              /* @__PURE__ */ e("span", { className: "text-[11px] text-purple-300/50 font-mono py-0.5 px-2 rounded-full bg-purple-500/10", children: A.files.length })
            ]
          }
        ),
        K && /* @__PURE__ */ e("div", { className: "px-3 pb-3 space-y-2", children: A.files.length === 0 ? /* @__PURE__ */ e("div", { className: "text-xs text-gray-500 py-2", children: "No model files" }) : A.files.map((W) => /* @__PURE__ */ r("div", { className: "rounded-lg border border-white/5 bg-black/30 p-2", children: [
          /* @__PURE__ */ e("div", { className: "text-xs text-gray-200 truncate", title: W.relativePath, children: W.name }),
          /* @__PURE__ */ e("div", { className: "text-[10px] text-gray-500 truncate", title: W.relativePath, children: W.relativePath }),
          /* @__PURE__ */ r("div", { className: "mt-1 flex items-center space-x-2", children: [
            /* @__PURE__ */ r(
              "select",
              {
                value: L[W.relativePath] || "",
                onChange: (ae) => N((Ce) => ({ ...Ce, [W.relativePath]: ae.target.value })),
                className: "flex-1 bg-[#131313] border border-white/10 rounded-md text-[11px] px-2 py-1 text-gray-200",
                children: [
                  /* @__PURE__ */ e("option", { value: "", children: "Move to..." }),
                  l.filter((ae) => ae.relativePath !== A.relativePath).map((ae) => /* @__PURE__ */ e("option", { value: ae.relativePath, children: ae.relativePath }, ae.relativePath))
                ]
              }
            ),
            /* @__PURE__ */ r(
              "button",
              {
                onClick: () => ce(W.relativePath),
                disabled: !L[W.relativePath] || O === W.relativePath,
                className: "px-2 py-1 rounded-md border border-white/10 text-[11px] text-gray-200 hover:bg-white/10 disabled:opacity-40 flex items-center",
                children: [
                  /* @__PURE__ */ e(ja, { className: "w-3 h-3 mr-1" }),
                  "Move"
                ]
              }
            )
          ] })
        ] }, W.relativePath)) })
      ] }, A.relativePath);
    }) })
  ] }) : null;
}
class tn extends Je.Component {
  constructor(a) {
    super(a), this.handleReset = () => {
      this.setState({ hasError: !1, message: "" });
    }, this.state = { hasError: !1, message: "" };
  }
  static getDerivedStateFromError(a) {
    return {
      hasError: !0,
      message: a instanceof Error ? a.message : "Unknown client exception"
    };
  }
  componentDidCatch(a, o) {
    console.error(`[ModuSnap ErrorBoundary:${this.props.label || "unnamed"}]`, a, o);
  }
  render() {
    return this.state.hasError ? /* @__PURE__ */ e("div", { className: "fixed inset-0 z-[150] flex items-center justify-center bg-black/70 backdrop-blur-sm p-6", children: /* @__PURE__ */ r("div", { className: "w-full max-w-2xl rounded-2xl border border-red-500/30 bg-red-950/20 p-6 text-red-100", children: [
      /* @__PURE__ */ e("h3", { className: "text-lg font-semibold mb-2", children: "ModuSnap ComfyUI Manager crashed" }),
      /* @__PURE__ */ e("p", { className: "text-sm text-red-200/90 mb-3", children: "A client-side exception occurred while rendering this panel." }),
      /* @__PURE__ */ e("pre", { className: "text-xs whitespace-pre-wrap break-words rounded-lg border border-red-400/20 bg-black/40 p-3 mb-4", children: this.state.message }),
      /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          onClick: this.handleReset,
          className: "px-4 py-2 rounded-lg border border-red-300/30 bg-red-500/20 hover:bg-red-500/30 transition-colors text-sm",
          children: "Retry Panel"
        }
      )
    ] }) }) : this.props.children;
  }
}
function rn({ isOpen: t, onClose: a }) {
  const [o, s] = x(!1), [i, l] = x(null), [c, h] = x(""), [d, m] = x(""), k = St(async () => {
    s(!0);
    try {
      const g = await fetch("/api/backend/logs?lines=180", { cache: "no-store" });
      if (!g.ok) throw new Error(`Failed to load logs (${g.status})`);
      const L = await g.json();
      l(!!(L != null && L.backendUp)), h(String((L == null ? void 0 : L.comfyLogTail) || "")), m(String((L == null ? void 0 : L.restartLogTail) || ""));
    } catch (g) {
      console.error("Failed to load backend logs:", g), l(!1), h("Unable to load backend logs."), m("");
    } finally {
      s(!1);
    }
  }, []);
  we(() => {
    if (!t) return;
    k();
    const g = setInterval(k, 3e3);
    return () => clearInterval(g);
  }, [t, k]);
  const M = Pe(() => {
    const g = c.trim(), L = d.trim();
    return g && L ? `${g}

----- restart log -----
${L}` : g || L || "No backend logs available.";
  }, [c, d]);
  return t ? /* @__PURE__ */ e("div", { className: "fixed inset-0 z-[100] flex items-center justify-center bg-[#050510]/80 backdrop-blur-md p-8", children: /* @__PURE__ */ r("div", { className: "bg-[#0a0f1a]/95 backdrop-blur-3xl border border-emerald-500/30 rounded-3xl w-[800px] h-[60vh] flex flex-col shadow-[0_30px_100px_rgba(16,185,129,0.25),inset_0_1px_0_rgba(255,255,255,0.05)] overflow-hidden font-mono", children: [
    /* @__PURE__ */ r("div", { className: "flex items-center justify-between px-6 py-4 bg-gradient-to-r from-emerald-900/30 via-transparent to-transparent border-b border-emerald-500/20 shrink-0", children: [
      /* @__PURE__ */ r("div", { className: "flex items-center space-x-3", children: [
        /* @__PURE__ */ e(Rr, { className: "w-5 h-5 text-emerald-400 drop-shadow-[0_0_8px_rgba(16,185,129,0.8)]" }),
        /* @__PURE__ */ e("h2", { className: "text-sm font-extrabold text-white tracking-wider uppercase drop-shadow-[0_0_10px_rgba(16,185,129,0.5)]", children: "Modusnap Engine Logs" }),
        /* @__PURE__ */ e("span", { className: `text-[11px] font-medium tracking-wide px-2 py-0.5 rounded-full border ${i ? "text-emerald-300 border-emerald-500/30 bg-emerald-500/10 shadow-[0_0_10px_rgba(16,185,129,0.2)]" : "text-rose-300 border-rose-500/30 bg-rose-500/10 shadow-[0_0_10px_rgba(244,63,94,0.2)]"}`, children: i ? "backend: up" : "backend: down" })
      ] }),
      /* @__PURE__ */ r("div", { className: "flex items-center space-x-3", children: [
        /* @__PURE__ */ e(
          "button",
          {
            onClick: () => {
              h(""), m("");
            },
            className: "text-gray-400 hover:text-rose-400 transition-all p-2 rounded-full hover:bg-rose-500/10 hover:shadow-[0_0_10px_rgba(244,63,94,0.3)] border border-transparent hover:border-rose-500/30",
            title: "Clear Logs",
            children: /* @__PURE__ */ e(Mt, { className: "w-4 h-4" })
          }
        ),
        /* @__PURE__ */ e("div", { className: "w-px h-6 bg-white/10" }),
        /* @__PURE__ */ e("button", { onClick: a, className: "w-9 h-9 flex items-center justify-center text-gray-400 hover:text-white transition-all bg-black/40 rounded-full hover:bg-emerald-900/60 border border-white/10 hover:border-emerald-500/60 shadow-sm", children: /* @__PURE__ */ e(De, { className: "w-4 h-4" }) })
      ] })
    ] }),
    /* @__PURE__ */ e("div", { className: "flex-1 p-6 overflow-y-auto custom-scrollbar text-xs leading-relaxed bg-black/40", children: o ? /* @__PURE__ */ r("div", { className: "h-full w-full flex items-center justify-center text-emerald-400/70 font-medium", children: [
      /* @__PURE__ */ e(Ue, { className: "w-5 h-5 animate-spin mr-3 text-emerald-400" }),
      "Loading backend logs..."
    ] }) : /* @__PURE__ */ e("pre", { className: "whitespace-pre-wrap break-words text-emerald-100/90 font-medium", children: M }) })
  ] }) }) : null;
}
const as = [
  { name: "Red", value: "#ef4444" },
  { name: "Orange", value: "#f97316" },
  { name: "Yellow", value: "#eab308" },
  { name: "Green", value: "#22c55e" },
  { name: "Blue", value: "#3b82f6" },
  { name: "Purple", value: "#a855f7" },
  { name: "Pink", value: "#ec4899" },
  { name: "Cyan", value: "#06b6d4" }
];
function je({ icon: t, label: a, shortcut: o, onClick: s, danger: i, sub: l }) {
  const [c, h] = Je.useState(!1);
  return /* @__PURE__ */ r("div", { className: "relative", onMouseEnter: () => h(!0), onMouseLeave: () => h(!1), children: [
    /* @__PURE__ */ r(
      "button",
      {
        onClick: s,
        className: `w-full flex items-center px-4 py-1.5 text-[13px] transition-colors ${i ? "text-red-400 hover:bg-red-500/20 hover:text-red-300" : "text-gray-300 hover:bg-white/10 hover:text-white"}`,
        children: [
          t && /* @__PURE__ */ e(t, { className: "w-3.5 h-3.5 mr-2.5 shrink-0" }),
          /* @__PURE__ */ e("span", { className: "flex-1 text-left", children: a }),
          o && /* @__PURE__ */ e("span", { className: "ml-4 text-[10px] text-gray-500 font-mono", children: o }),
          l && /* @__PURE__ */ e("span", { className: "ml-2 text-gray-500", children: "›" })
        ]
      }
    ),
    l && c && /* @__PURE__ */ e("div", { className: "absolute left-full top-0 ml-1 z-50 min-w-[140px] bg-[#0a0a0a]/95 backdrop-blur-xl border border-white/5 rounded-xl overflow-hidden shadow-2xl py-1", children: l })
  ] });
}
function nt() {
  return /* @__PURE__ */ e("div", { className: "h-px bg-white/10 my-1 mx-2" });
}
function an({ top: t, left: a, type: o, onAction: s, onClose: i }) {
  Je.useEffect(() => {
    const c = () => i();
    return window.addEventListener("click", c), () => window.removeEventListener("click", c);
  }, [i]);
  const l = {
    top: Math.min(t, window.innerHeight - 400),
    left: Math.min(a, window.innerWidth - 220)
  };
  return /* @__PURE__ */ r(
    "div",
    {
      className: "absolute z-50 min-w-[200px] bg-[#0a0a0a]/95 backdrop-blur-xl border border-white/5 rounded-xl overflow-visible shadow-[0_15px_40px_-10px_rgba(0,0,0,0.8)] py-1.5 transition-all w-max hover:border-purple-500/30",
      style: l,
      onClick: (c) => c.stopPropagation(),
      children: [
        o === "canvas" && /* @__PURE__ */ r(qe, { children: [
          /* @__PURE__ */ e(je, { icon: $r, label: "Add Node", shortcut: "Tab", onClick: () => s("add_node") }),
          /* @__PURE__ */ e(je, { icon: Ar, label: "Add Group", onClick: () => s("add_group") }),
          /* @__PURE__ */ e(nt, {}),
          /* @__PURE__ */ e(je, { icon: Ia, label: "Paste", shortcut: "⌘V", onClick: () => s("paste") }),
          /* @__PURE__ */ e(nt, {}),
          /* @__PURE__ */ e(je, { icon: Lr, label: "Convert to Group Node", onClick: () => s("convert_group") }),
          /* @__PURE__ */ e(je, { icon: Tr, label: "Manage Group Nodes", onClick: () => s("manage_groups") }),
          /* @__PURE__ */ e(nt, {}),
          /* @__PURE__ */ e(je, { icon: Er, label: "Settings", onClick: () => s("open_settings") })
        ] }),
        o === "node" && /* @__PURE__ */ r(qe, { children: [
          /* @__PURE__ */ e(je, { icon: Fr, label: "Duplicate", shortcut: "⌘D", onClick: () => s("duplicate") }),
          /* @__PURE__ */ e(je, { icon: Ra, label: "Cut", shortcut: "⌘X", onClick: () => s("cut") }),
          /* @__PURE__ */ e(nt, {}),
          /* @__PURE__ */ e(je, { icon: $a, label: "Bypass", shortcut: "B", onClick: () => s("bypass") }),
          /* @__PURE__ */ e(je, { icon: La, label: "Pin", onClick: () => s("pin") }),
          /* @__PURE__ */ e(je, { icon: Or, label: "Collapse", onClick: () => s("collapse") }),
          /* @__PURE__ */ e(je, { icon: Ea, label: "Resize", onClick: () => s("resize") }),
          /* @__PURE__ */ e(nt, {}),
          /* @__PURE__ */ e(
            je,
            {
              icon: Fa,
              label: "Colors",
              sub: /* @__PURE__ */ r(qe, { children: [
                as.map((c) => /* @__PURE__ */ r(
                  "button",
                  {
                    onClick: () => s(`color:${c.value}`),
                    className: "w-full flex items-center px-3 py-1.5 text-[13px] text-gray-300 hover:bg-white/10 hover:text-white transition-colors",
                    children: [
                      /* @__PURE__ */ e("span", { className: "w-3 h-3 rounded-full mr-2.5 shrink-0", style: { backgroundColor: c.value } }),
                      c.name
                    ]
                  },
                  c.value
                )),
                /* @__PURE__ */ e("div", { className: "h-px bg-white/10 my-1 mx-2" }),
                /* @__PURE__ */ e(
                  "button",
                  {
                    onClick: () => s("color:reset"),
                    className: "w-full flex items-center px-3 py-1.5 text-[13px] text-gray-400 hover:bg-white/10 hover:text-white transition-colors",
                    children: "Reset Color"
                  }
                )
              ] })
            }
          ),
          /* @__PURE__ */ e(nt, {}),
          /* @__PURE__ */ e(je, { icon: Mt, label: "Delete", shortcut: "Del", onClick: () => s("delete"), danger: !0 })
        ] }),
        o === "edge" && /* @__PURE__ */ e(qe, { children: /* @__PURE__ */ e(je, { icon: Mt, label: "Delete Link", onClick: () => s("delete"), danger: !0 }) })
      ]
    }
  );
}
function os(t, a, o) {
  let s = t;
  return Number.isFinite(a) && (s = Math.max(s, Number(a))), Number.isFinite(o) && (s = Math.min(s, Number(o))), s;
}
function ss(t) {
  const a = t.config;
  return Array.isArray(a == null ? void 0 : a[0]) ? a == null ? void 0 : a[0].filter((o) => ["string", "number", "boolean"].includes(typeof o)) : [];
}
function ns(t) {
  const a = Array.isArray(t.options) ? t.options : ss(t);
  return a.length > 0 || t.control === "combo" ? { control: "combo", options: a } : t.control === "model" ? { control: "model", options: a } : t.control === "int" || t.type === "INT" ? { control: "int", options: a } : t.control === "float" || t.type === "FLOAT" ? { control: "float", options: a } : t.control === "bool" || t.type === "BOOLEAN" ? { control: "bool", options: a } : t.control === "textarea" || t.multiline ? { control: "textarea", options: a } : { control: "string", options: a };
}
function ls({
  widget: t,
  onChange: a
}) {
  const o = ns(t), s = (i) => {
    i.stopPropagation();
  };
  if (o.control === "combo" || o.control === "model")
    return /* @__PURE__ */ r(
      "select",
      {
        className: "nodrag w-full bg-white/5 text-gray-200 text-xs px-2.5 py-2 rounded-lg border border-white/10 outline-none focus:border-purple-500 focus:bg-white/10 transition-all shadow-inner appearance-none custom-select",
        value: t.value == null ? "" : String(t.value),
        onChange: (i) => a(i.target.value),
        onKeyDown: s,
        onPointerDown: s,
        onClick: s,
        children: [
          o.options.length === 0 ? /* @__PURE__ */ e("option", { value: "", children: "No options available (refresh backend catalog)" }) : null,
          o.options.map((i) => /* @__PURE__ */ e("option", { value: String(i), className: "bg-gray-900 text-white", children: String(i) }, `${t.name}:${String(i)}`))
        ]
      }
    );
  if (o.control === "int" || o.control === "float") {
    const i = o.control === "float" ? Number.isFinite(t.step) ? String(t.step) : "0.01" : Number.isFinite(t.step) ? String(t.step) : "1";
    return /* @__PURE__ */ e(
      "input",
      {
        type: "number",
        step: i,
        min: Number.isFinite(t.min) ? Number(t.min) : void 0,
        max: Number.isFinite(t.max) ? Number(t.max) : void 0,
        className: "nodrag w-full bg-white/5 text-gray-200 text-xs px-2.5 py-2 rounded-lg border border-white/10 outline-none focus:border-purple-500 focus:bg-white/10 transition-all shadow-inner",
        value: typeof t.value == "number" ? t.value : Number(t.value ?? 0),
        onChange: (l) => {
          const c = Number(l.target.value);
          if (!Number.isFinite(c)) {
            a((o.control === "int", 0));
            return;
          }
          const h = os(c, t.min, t.max);
          a(o.control === "int" ? Math.trunc(h) : h);
        },
        onKeyDown: s,
        onPointerDown: s,
        onClick: s
      }
    );
  }
  return o.control === "bool" ? /* @__PURE__ */ r("label", { className: "flex items-center space-x-2 cursor-pointer nodrag relative", children: [
    /* @__PURE__ */ e(
      "input",
      {
        type: "checkbox",
        className: "sr-only peer",
        checked: !!t.value,
        onChange: (i) => a(i.target.checked),
        onKeyDown: s,
        onPointerDown: s,
        onClick: s
      }
    ),
    /* @__PURE__ */ e("div", { className: "w-8 h-4 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-purple-500 shadow-inner" }),
    /* @__PURE__ */ e("span", { className: "text-[10px] text-gray-400 font-mono tracking-wider", children: t.value ? "True" : "False" })
  ] }) : o.control === "textarea" ? /* @__PURE__ */ e(
    "textarea",
    {
      className: "nodrag w-full min-h-[72px] bg-white/5 text-gray-200 text-xs px-2.5 py-2 rounded-lg border border-white/10 outline-none focus:border-purple-500 focus:bg-white/10 transition-all shadow-inner",
      value: t.value == null ? "" : String(t.value),
      onChange: (i) => a(i.target.value),
      placeholder: `Enter ${t.name}...`,
      onKeyDown: s,
      onPointerDown: s,
      onClick: s
    }
  ) : /* @__PURE__ */ e(
    "input",
    {
      type: "text",
      className: "nodrag w-full bg-white/5 text-gray-200 text-xs px-2.5 py-2 rounded-lg border border-white/10 outline-none focus:border-purple-500 focus:bg-white/10 transition-all shadow-inner",
      value: t.value == null ? "" : String(t.value),
      onChange: (i) => a(i.target.value),
      placeholder: `Enter ${t.name}...`,
      onKeyDown: s,
      onPointerDown: s,
      onClick: s
    }
  );
}
const kt = (t) => {
  const a = typeof t == "string" ? t.toUpperCase() : "DEFAULT";
  if (a === "MODEL") return "#a855f7";
  if (a === "CONDITIONING") return "#f97316";
  if (a === "LATENT") return "#ec4899";
  if (a === "IMAGE") return "#60a5fa";
  if (a === "FLOAT") return "#3b82f6";
  if (a === "INT") return "#2563eb";
  if (a === "STRING") return "#14b8a6";
  if (a === "MASK") return "#10b981";
  if (a === "CONTROL_NET") return "#22d3ee";
  if (a === "CLIP") return "#eab308";
  let o = 0;
  for (let i = 0; i < a.length; i += 1)
    o = a.charCodeAt(i) + ((o << 5) - o);
  return `hsl(${Math.abs(o) % 360}, 80%, 60%)`;
};
function is({ data: t, selected: a }) {
  const o = t.workflowName || t.label || t.class_type, [s, i] = x(!1), [l, c] = x(o), h = !!t.compact;
  we(() => {
    c(o);
  }, [o]);
  const d = () => {
    const m = String(l || "").trim();
    t.onRename && t.onRename(t.id, m || o), i(!1);
  };
  return /* @__PURE__ */ r(
    "div",
    {
      className: `relative px-5 py-5 ${h ? "w-60" : "w-72"} rounded-[24px] backdrop-blur-3xl transition-all duration-300 pointer-events-auto border overflow-hidden group
      ${a ? "bg-[#0a0a0a]/90 border-purple-500/80 shadow-[0_0_50px_rgba(168,85,247,0.4),0_15px_40px_-15px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.2)]" : "bg-[#0f0f0f]/80 border-white/10 hover:border-purple-400/40 hover:shadow-[0_0_35px_rgba(168,85,247,0.2),0_15px_40px_-15px_rgba(0,0,0,0.8)] shadow-[0_15px_40px_-15px_rgba(0,0,0,0.8)]"}`,
      children: [
        /* @__PURE__ */ e(
          co,
          {
            isVisible: a,
            minWidth: h ? 220 : 260,
            minHeight: h ? 160 : 220,
            lineClassName: "border-purple-400/60",
            handleClassName: "!w-3 !h-3 !rounded-md !bg-purple-400 !border !border-black/60"
          }
        ),
        /* @__PURE__ */ e("div", { className: "absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-purple-400/30 to-transparent opacity-50 transition-opacity group-hover:opacity-100" }),
        /* @__PURE__ */ e("div", { className: "absolute inset-y-0 left-0 w-px bg-gradient-to-b from-transparent via-purple-400/20 to-transparent opacity-0 transition-opacity group-hover:opacity-100" }),
        /* @__PURE__ */ r("div", { className: "node-drag-handle flex items-center mb-4 pb-3 border-b border-white/10 cursor-grab active:cursor-grabbing", children: [
          /* @__PURE__ */ e("div", { className: `w-8 h-8 rounded-lg shrink-0 flex items-center justify-center mr-3 transition-colors ${a ? "bg-gradient-to-br from-purple-500 to-indigo-600 shadow-[inset_0_2px_4px_rgba(255,255,255,0.3),0_0_15px_rgba(168,85,247,0.6)] text-white" : "bg-neutral-800 text-neutral-400 group-hover:bg-purple-900/50 group-hover:text-purple-200"}`, children: /* @__PURE__ */ e("svg", { className: "w-5 h-5 filter drop-shadow-md", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor", children: /* @__PURE__ */ e("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2.5, d: "M13 10V3L4 14h7v7l9-11h-7z" }) }) }),
          /* @__PURE__ */ r("div", { className: "flex-1 overflow-hidden", children: [
            s ? /* @__PURE__ */ e(
              "input",
              {
                autoFocus: !0,
                value: l,
                onChange: (m) => c(m.target.value),
                onBlur: d,
                onPointerDown: (m) => m.stopPropagation(),
                onClick: (m) => m.stopPropagation(),
                onKeyDown: (m) => {
                  m.stopPropagation(), m.key === "Enter" && (m.preventDefault(), d()), m.key === "Escape" && (m.preventDefault(), c(o), i(!1));
                },
                className: "nodrag w-full bg-black/45 border border-purple-400/60 rounded-md px-2 py-1 text-sm font-bold text-gray-100 outline-none"
              }
            ) : /* @__PURE__ */ e(
              "h3",
              {
                title: o,
                className: "font-bold text-base text-gray-100 tracking-wide truncate cursor-text",
                onDoubleClick: (m) => {
                  m.stopPropagation(), i(!0);
                },
                children: o
              }
            ),
            !h && /* @__PURE__ */ e("p", { className: "text-[10px] text-gray-400 font-mono tracking-wider mt-0.5 truncate", children: t.class_type || "Node" })
          ] }),
          /* @__PURE__ */ r("div", { className: "ml-2 flex items-center gap-1 shrink-0", children: [
            /* @__PURE__ */ r(
              "button",
              {
                type: "button",
                title: h ? "Expand node content" : "Compact node content",
                onClick: (m) => {
                  m.stopPropagation(), t.onToggleCompact && t.onToggleCompact(t.id, !h);
                },
                className: "nodrag inline-flex h-7 items-center gap-1 rounded-md border border-white/10 bg-white/5 px-2 text-[10px] font-semibold tracking-wide text-gray-300 hover:text-white hover:bg-white/10",
                children: [
                  h ? /* @__PURE__ */ e(Oa, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ e(Or, { className: "h-3.5 w-3.5" }),
                  h ? "Expand" : "Compact"
                ]
              }
            ),
            /* @__PURE__ */ r(
              "button",
              {
                type: "button",
                title: "Rename in this workflow",
                onClick: (m) => {
                  m.stopPropagation(), i(!0);
                },
                className: "nodrag inline-flex h-7 items-center gap-1 rounded-md border border-white/10 bg-white/5 px-2 text-[10px] font-semibold tracking-wide text-gray-300 hover:text-white hover:bg-white/10",
                children: [
                  /* @__PURE__ */ e(za, { className: "h-3.5 w-3.5" }),
                  "Rename"
                ]
              }
            ),
            /* @__PURE__ */ r("div", { className: "text-[10px] text-white/40 font-mono bg-white/5 px-2 py-1 rounded-md", children: [
              "#",
              t.id
            ] })
          ] })
        ] }),
        /* @__PURE__ */ r("div", { className: "space-y-4", children: [
          t.inputs && t.inputs.length > 0 && /* @__PURE__ */ e("div", { className: "space-y-2", children: t.inputs.map((m, k) => /* @__PURE__ */ r("div", { className: "flex items-center text-xs text-gray-300 relative group min-h-[20px] pl-3", children: [
            /* @__PURE__ */ e(
              gr,
              {
                type: "target",
                position: fr.Left,
                id: m.name,
                onPointerDown: (M) => {
                  M.stopPropagation();
                },
                className: "!w-5 !h-5 !border-2 !border-[#050505] shadow-[0_0_12px_currentColor] transition-shadow duration-300 hover:shadow-[0_0_20px_currentColor]",
                style: { left: "2px", backgroundColor: kt(m.type), color: kt(m.type) }
              }
            ),
            /* @__PURE__ */ r("span", { className: `font-semibold group-hover:text-white transition-colors tracking-wider ${h ? "text-[10px]" : "text-[11px]"} break-all`, children: [
              m.name,
              /* @__PURE__ */ r("span", { className: "text-[9px] text-gray-500 lowercase opacity-50 ml-1", children: [
                "(",
                m.type,
                ")"
              ] })
            ] })
          ] }, `in-${k}`)) }),
          !h && t.widgets && t.widgets.length > 0 && /* @__PURE__ */ e("div", { className: "space-y-3 bg-black/30 p-3 rounded-xl border border-white/5", children: t.widgets.map((m, k) => /* @__PURE__ */ r("div", { className: "flex flex-col", children: [
            /* @__PURE__ */ r("label", { className: "text-[10px] text-gray-400 mb-1.5 font-semibold tracking-wider flex justify-between", children: [
              /* @__PURE__ */ e("span", { children: m.name }),
              m.config && m.config[0] && Array.isArray(m.config[0]) && /* @__PURE__ */ e("span", { className: "text-[8px] opacity-50", children: "Enum" })
            ] }),
            /* @__PURE__ */ e(
              ls,
              {
                widget: m,
                onChange: (M) => {
                  t.onChange && t.onChange(t.id, m.name, M);
                }
              }
            ),
            m.controlAfterGenerate && /* @__PURE__ */ r("div", { className: "mt-2", children: [
              /* @__PURE__ */ e("label", { className: "text-[9px] text-gray-500 tracking-wider block mb-1", children: "After Generate" }),
              /* @__PURE__ */ r(
                "select",
                {
                  className: "nodrag w-full bg-white/5 text-gray-200 text-[11px] px-2.5 py-1.5 rounded-lg border border-white/10 outline-none focus:border-purple-500 focus:bg-white/10 transition-all shadow-inner",
                  value: m.controlAfterGenerate,
                  onChange: (M) => {
                    t.onChange && t.onChange(t.id, m.name, m.value, M.target.value);
                  },
                  children: [
                    /* @__PURE__ */ e("option", { value: "fixed", className: "bg-gray-900 text-white", children: "fixed" }),
                    /* @__PURE__ */ e("option", { value: "increment", className: "bg-gray-900 text-white", children: "increment" }),
                    /* @__PURE__ */ e("option", { value: "decrement", className: "bg-gray-900 text-white", children: "decrement" }),
                    /* @__PURE__ */ e("option", { value: "randomize", className: "bg-gray-900 text-white", children: "randomize" })
                  ]
                }
              )
            ] })
          ] }, `param-${k}`)) }),
          t.outputs && t.outputs.length > 0 && /* @__PURE__ */ e("div", { className: "space-y-2 pt-2 border-t border-white/5 mt-2", children: t.outputs.map((m, k) => /* @__PURE__ */ r("div", { className: "flex items-center justify-end text-xs text-gray-300 relative group min-h-[20px] pr-3", children: [
            /* @__PURE__ */ r("span", { className: `font-semibold group-hover:text-white transition-colors tracking-wider ${h ? "text-[10px]" : "text-[11px]"} text-right break-all`, children: [
              /* @__PURE__ */ r("span", { className: "text-[9px] text-gray-500 lowercase opacity-50 mr-1", children: [
                "(",
                m.type,
                ")"
              ] }),
              " ",
              m.name
            ] }),
            /* @__PURE__ */ e(
              gr,
              {
                type: "source",
                position: fr.Right,
                id: m.name,
                onPointerDown: (M) => {
                  M.stopPropagation();
                },
                className: "!w-5 !h-5 !border-2 !border-[#050505] shadow-[0_0_12px_currentColor] transition-shadow duration-300 hover:shadow-[0_0_20px_currentColor]",
                style: { right: "2px", backgroundColor: kt(m.type), color: kt(m.type) }
              }
            )
          ] }, `out-${k}`)) })
        ] })
      ]
    }
  );
}
const on = Ca(is), At = 32, cs = 24, ds = 18, ms = 6;
function ps(t, a, o, s, i) {
  if (Math.abs(a - s) < 0.5) {
    const h = Math.min(t, o), d = Math.max(t, o);
    return a > i.t && a < i.b && d > i.l && h < i.r;
  }
  const l = Math.min(a, s), c = Math.max(a, s);
  return t > i.l && t < i.r && c > i.t && l < i.b;
}
function rt(t, a) {
  for (let o = 0; o < t.length - 1; o++) {
    const s = t[o], i = t[o + 1];
    for (const l of a)
      if (ps(s.x, s.y, i.x, i.y, l)) return !1;
  }
  return !0;
}
function hs(t, a) {
  return { l: t.l - a, r: t.r + a, t: t.t - a, b: t.b + a };
}
function us(t) {
  let a = 0;
  for (let o = 0; o < t.length; o++)
    a = (a << 5) - a + t.charCodeAt(o), a |= 0;
  return Math.abs(a);
}
function bs(t, a, o, s, i, l) {
  const c = (l % 5 - 2) * ds, h = t + At, d = o - At;
  if (h < d - 5) {
    const m = (h + d) / 2;
    for (let g = 0; g <= 500; g += 12)
      for (const L of g === 0 ? [0] : [g, -g]) {
        const N = m + c + L;
        if (N <= h || N >= d) continue;
        const O = [
          { x: t, y: a },
          { x: N, y: a },
          { x: N, y: s },
          { x: o, y: s }
        ];
        if (rt(O, i)) return O;
      }
    const k = [
      { x: t, y: a },
      { x: h, y: a },
      { x: h, y: s },
      { x: o, y: s }
    ];
    if (rt(k, i)) return k;
    const M = [
      { x: t, y: a },
      { x: d, y: a },
      { x: d, y: s },
      { x: o, y: s }
    ];
    return rt(M, i) ? M : gs(t, a, o, s, h, d, i, c);
  }
  return fs(t, a, o, s, i, c);
}
function gs(t, a, o, s, i, l, c, h) {
  let d = 1 / 0, m = -1 / 0, k = 1 / 0, M = -1 / 0;
  const g = Math.min(a, s), L = Math.max(a, s), N = Math.min(t, o) - 60, O = Math.max(t, o) + 60;
  for (const J of c)
    J.r > N && J.l < O && J.b > g - 150 && J.t < L + 150 && (d = Math.min(d, J.t), m = Math.max(m, J.b), k = Math.min(k, J.l), M = Math.max(M, J.r));
  if (d === 1 / 0)
    return [{ x: t, y: a }, { x: i, y: a }, { x: i, y: s }, { x: o, y: s }];
  const E = Math.min(i, k - 20), P = Math.max(l, M + 20);
  for (const J of [18, 40, 70, 100]) {
    const D = d - J + h * 0.3, se = [
      { x: t, y: a },
      { x: E, y: a },
      { x: E, y: D },
      { x: P, y: D },
      { x: P, y: s },
      { x: o, y: s }
    ];
    if (rt(se, c)) return se;
    const X = m + J + h * 0.3, le = [
      { x: t, y: a },
      { x: E, y: a },
      { x: E, y: X },
      { x: P, y: X },
      { x: P, y: s },
      { x: o, y: s }
    ];
    if (rt(le, c)) return le;
  }
  const V = d - 120 + h * 0.2;
  return [
    { x: t, y: a },
    { x: k - 40, y: a },
    { x: k - 40, y: V },
    { x: M + 40, y: V },
    { x: M + 40, y: s },
    { x: o, y: s }
  ];
}
function fs(t, a, o, s, i, l) {
  const c = t + At + 30, h = o - At - 30;
  let d = Math.min(a, s), m = Math.max(a, s);
  const k = Math.max(Math.abs(c), Math.abs(h)) + 200;
  for (const g of i)
    g.l < k && g.r > -k && (d = Math.min(d, g.t), m = Math.max(m, g.b));
  for (const g of [35, 60, 90, 120]) {
    const L = d - g + l * 0.3, N = [
      { x: t, y: a },
      { x: c, y: a },
      { x: c, y: L },
      { x: h, y: L },
      { x: h, y: s },
      { x: o, y: s }
    ];
    if (rt(N, i)) return N;
    const O = m + g + l * 0.3, E = [
      { x: t, y: a },
      { x: c, y: a },
      { x: c, y: O },
      { x: h, y: O },
      { x: h, y: s },
      { x: o, y: s }
    ];
    if (rt(E, i)) return E;
  }
  const M = d - 150 + l * 0.2;
  return [
    { x: t, y: a },
    { x: c, y: a },
    { x: c, y: M },
    { x: h, y: M },
    { x: h, y: s },
    { x: o, y: s }
  ];
}
function xs(t) {
  if (t.length < 2) return "";
  const a = [t[0]];
  for (let s = 1; s < t.length; s++) {
    const i = t[s], l = a[a.length - 1];
    (Math.abs(i.x - l.x) > 0.5 || Math.abs(i.y - l.y) > 0.5) && a.push(i);
  }
  if (a.length < 2) return "";
  if (a.length === 2) return `M ${a[0].x},${a[0].y} L ${a[1].x},${a[1].y}`;
  let o = `M ${a[0].x},${a[0].y}`;
  for (let s = 1; s < a.length - 1; s++) {
    const i = a[s - 1], l = a[s], c = a[s + 1], h = l.x - i.x, d = l.y - i.y, m = c.x - l.x, k = c.y - l.y, M = Math.sqrt(h * h + d * d), g = Math.sqrt(m * m + k * k), L = Math.min(ms, M * 0.4, g * 0.4);
    if (L < 1) {
      o += ` L ${l.x},${l.y}`;
      continue;
    }
    const N = M > 0 ? h / M : 0, O = M > 0 ? d / M : 0, E = g > 0 ? m / g : 0, P = g > 0 ? k / g : 0;
    o += ` L ${l.x - N * L},${l.y - O * L}`, o += ` Q ${l.x},${l.y} ${l.x + E * L},${l.y + P * L}`;
  }
  return o += ` L ${a[a.length - 1].x},${a[a.length - 1].y}`, o;
}
function sn(t) {
  var g, L, N;
  const a = mo((O) => O.nodes), o = `${t.source}:${t.sourceHandleId || ""}->${t.target}:${t.targetHandleId || ""}`, s = us(o) % 5;
  if (String(((g = t.data) == null ? void 0 : g.renderMode) || "orthogonal").toLowerCase() === "hidden") return null;
  const l = t.sourceX, c = t.sourceY, h = t.targetX, d = t.targetY, m = [];
  for (const O of a || []) {
    if (String(O.id) === t.source || String(O.id) === t.target) continue;
    const P = O.positionAbsolute || O.position || { x: 0, y: 0 }, V = Number(((L = O.measured) == null ? void 0 : L.width) || O.width || 280), J = Number(((N = O.measured) == null ? void 0 : N.height) || O.height || 180);
    m.push(hs({ l: P.x, r: P.x + V, t: P.y, b: P.y + J }, cs));
  }
  const k = bs(l, c, h, d, m, s), M = xs(k);
  return /* @__PURE__ */ e(
    po,
    {
      id: t.id,
      path: M,
      style: t.style,
      markerEnd: t.markerEnd,
      interactionWidth: t.interactionWidth
    }
  );
}
const ys = [
  { label: "Help & Support", href: "https://github.com/comfyanonymous/ComfyUI/issues", icon: mr },
  { label: "Docs", href: "https://docs.comfy.org/", icon: zr },
  { label: "Discord", href: "https://discord.gg/comfyorg", icon: mr },
  { label: "Github", href: "https://github.com/comfyanonymous/ComfyUI", icon: Ba }
];
function nn({ isOpen: t, onClose: a }) {
  const [o, s] = x([]);
  return we(() => {
    if (!t) return;
    (async () => {
      try {
        const l = await fetch("https://api.github.com/repos/comfyanonymous/ComfyUI/releases?per_page=5", { cache: "no-store" });
        if (!l.ok) return;
        const c = await l.json(), h = (Array.isArray(c) ? c : []).slice(0, 5).map((d) => ({
          name: String((d == null ? void 0 : d.name) || (d == null ? void 0 : d.tag_name) || "Release"),
          publishedAt: String((d == null ? void 0 : d.published_at) || ""),
          url: String((d == null ? void 0 : d.html_url) || "https://github.com/comfyanonymous/ComfyUI/releases")
        }));
        s(h);
      } catch {
        s([]);
      }
    })();
  }, [t]), t ? /* @__PURE__ */ e("div", { className: "fixed inset-0 z-[110] flex items-center justify-center bg-black/70 backdrop-blur-md p-8", children: /* @__PURE__ */ r("div", { className: "w-[520px] max-w-full bg-[#0d0d10] border border-white/10 rounded-2xl shadow-[0_0_60px_rgba(0,0,0,0.7)] overflow-hidden", children: [
    /* @__PURE__ */ r("div", { className: "flex items-center justify-between px-5 py-4 border-b border-white/10 bg-white/[0.02]", children: [
      /* @__PURE__ */ e("h2", { className: "text-xl font-semibold text-white", children: "Help & Support" }),
      /* @__PURE__ */ e("button", { onClick: a, className: "text-gray-500 hover:text-white transition-colors", children: /* @__PURE__ */ e(De, { className: "w-5 h-5" }) })
    ] }),
    /* @__PURE__ */ r("div", { className: "p-5 space-y-3", children: [
      ys.map((i) => {
        const l = i.icon;
        return /* @__PURE__ */ r(
          "a",
          {
            href: i.href,
            target: "_blank",
            rel: "noreferrer",
            className: "flex items-center justify-between rounded-xl border border-white/10 bg-black/30 px-4 py-3 hover:bg-white/5 transition-colors",
            children: [
              /* @__PURE__ */ r("span", { className: "flex items-center text-gray-100", children: [
                /* @__PURE__ */ e(l, { className: "w-4 h-4 mr-3 text-blue-300" }),
                i.label
              ] }),
              /* @__PURE__ */ e(Br, { className: "w-4 h-4 text-blue-400" })
            ]
          },
          i.label
        );
      }),
      /* @__PURE__ */ r("div", { className: "pt-3 border-t border-white/10", children: [
        /* @__PURE__ */ e("div", { className: "text-sm text-gray-400 uppercase tracking-wider mb-2", children: "What's New" }),
        /* @__PURE__ */ e("div", { className: "space-y-2 max-h-48 overflow-y-auto custom-scrollbar", children: o.length === 0 ? /* @__PURE__ */ e("div", { className: "text-sm text-gray-500", children: "Release feed unavailable right now." }) : o.map((i) => /* @__PURE__ */ r(
          "a",
          {
            href: i.url,
            target: "_blank",
            rel: "noreferrer",
            className: "block rounded-lg border border-white/10 bg-black/20 p-3 hover:bg-white/5 transition-colors",
            children: [
              /* @__PURE__ */ r("div", { className: "flex items-center text-white text-sm", children: [
                /* @__PURE__ */ e(Ct, { className: "w-3.5 h-3.5 mr-2 text-blue-300" }),
                i.name
              ] }),
              /* @__PURE__ */ e("div", { className: "text-xs text-gray-500 mt-1", children: i.publishedAt ? new Date(i.publishedAt).toLocaleDateString() : "Unknown date" })
            ]
          },
          i.url
        )) })
      ] })
    ] })
  ] }) }) : null;
}
const ws = /* @__PURE__ */ new Set([
  "advanced",
  "conditioning",
  "image",
  "latent",
  "mask",
  "model_patches",
  "sampling",
  "utils",
  "_for_testing",
  "api_node",
  "dataset",
  "audio",
  "3d",
  "uncategorized"
]);
function ca(t) {
  return t.trim().toLowerCase().replace(/\.git$/, "").replace(/\/+$/, "");
}
function vs(t) {
  const a = [];
  return t.repository && a.push(t.repository), t.reference && a.push(t.reference), Array.isArray(t.files) && a.push(...t.files.filter((o) => typeof o == "string")), Array.from(new Set(a.map(ca).filter(Boolean)));
}
function ks(t) {
  const a = (t == null ? void 0 : t.nodepack_result) || {}, o = (t == null ? void 0 : t.model_result) || {}, s = Array.isArray(t == null ? void 0 : t.failed) ? t.failed : [], i = Object.entries(a).map(([c, h]) => ({
    name: c,
    message: String(h ?? ""),
    isError: String(h ?? "").toLowerCase().includes("error")
  })), l = Object.entries(o).map(([c, h]) => ({
    name: c,
    message: String(h ?? ""),
    isError: String(h ?? "").toLowerCase().includes("error")
  }));
  return {
    nodepackRows: i,
    modelRows: l,
    failed: s,
    hasErrors: s.length > 0 || i.some((c) => c.isError) || l.some((c) => c.isError)
  };
}
function dt(t) {
  var a, o, s, i, l, c, h;
  return {
    __uiKey: t.key,
    id: ((a = t.item) == null ? void 0 : a.id) || t.key,
    title: ((o = t.item) == null ? void 0 : o.title) || t.key,
    author: ((s = t.item) == null ? void 0 : s.author) || "",
    description: ((i = t.item) == null ? void 0 : i.description) || "",
    repository: ((l = t.item) == null ? void 0 : l.repository) || "",
    reference: ((c = t.item) == null ? void 0 : c.reference) || "",
    files: Array.isArray((h = t.item) == null ? void 0 : h.files) ? t.item.files : []
  };
}
function Ns(t) {
  return t.replace(/_/g, " ").replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2").replace(/\s+/g, " ").trim();
}
function Cs(t, a) {
  const o = String((a == null ? void 0 : a.display_name) || "").trim();
  return o && o !== t ? o : (t.match(/[a-z0-9][A-Z]/g) || []).length >= 2 || t.includes("_") ? Ns(t) : o || t;
}
function ln({ isOpen: t, onClose: a, objectInfo: o, onNodeCatalogRefresh: s }) {
  var rr, ar, or, sr, nr, lr, ir, cr, dr;
  const [i, l] = x(""), [c, h] = x("all"), [d, m] = x("all"), [k, M] = x(null), [g, L] = x(null), [N, O] = x(null), [E, P] = x(null), [V, J] = x(null), [D, se] = x(null), [X, le] = x(null), [y, B] = x(null), [ne, ce] = x(null), [ue, U] = x(null), [A, K] = x(null), [W, ae] = x(!1), [Ce, ie] = x(null), [S, oe] = x(null), [Le, Re] = x(!1), [ge, de] = x(null), [pe, Be] = x(!1), [v, H] = x([]), [z, Z] = x(null), [q, me] = x(!1), [Se, fe] = x(!1), [Ae, ve] = x(null), [_e, ht] = x(!1), [Q, Ee] = x(null), ot = Sa(!1), [Ze, st] = x({}), [Tt, jt] = x({}), [ut, bt] = x(null), [gt, It] = x(null), [u, C] = x(null), [j, ee] = x(null), [Te, Me] = x(!1), [Fe, Oe] = x(!0), xe = Pe(() => o ? Object.entries(o).map(([n, p]) => ({
    className: n,
    displayName: Cs(n, p),
    category: (p == null ? void 0 : p.category) || "uncategorized",
    rootCategory: ((p == null ? void 0 : p.category) || "uncategorized").split("/")[0].toLowerCase()
  })).sort((n, p) => n.displayName.localeCompare(p.displayName)) : [], [o]), $e = Pe(() => {
    const n = /* @__PURE__ */ new Map();
    return xe.forEach((p) => {
      n.has(p.rootCategory) || n.set(p.rootCategory, []), n.get(p.rootCategory).push(p);
    }), Array.from(n.entries()).map(([p, b]) => ({
      name: p,
      nodes: b.sort((f, w) => f.displayName.localeCompare(w.displayName))
    })).sort((p, b) => b.nodes.length - p.nodes.length);
  }, [xe]);
  we(() => {
    if (!k && $e.length > 0) {
      const n = $e[0];
      n && M(n.name);
    }
  }, [$e, k]);
  const Ke = Pe(() => {
    const n = i.trim().toLowerCase();
    return n ? xe.filter(
      (p) => p.className.toLowerCase().includes(n) || p.displayName.toLowerCase().includes(n) || p.category.toLowerCase().includes(n)
    ) : xe;
  }, [xe, i]), be = Pe(() => {
    const n = (E == null ? void 0 : E.node_packs) || {}, p = Object.entries(n).map(([f, w]) => ({
      key: f,
      id: (w == null ? void 0 : w.id) || f,
      title: (w == null ? void 0 : w.title) || f,
      description: (w == null ? void 0 : w.description) || "",
      author: (w == null ? void 0 : w.author) || "",
      state: (w == null ? void 0 : w.state) || "unknown",
      action: (w == null ? void 0 : w.action) || "not-installed",
      updateState: (w == null ? void 0 : w["update-state"]) || "false",
      item: w
    })), b = i.trim().toLowerCase();
    return p.filter((f) => !(d === "installed" && !["enabled", "disabled", "updatable", "try-update"].includes(f.action) || d === "updates" && f.updateState !== "true" && f.action !== "updatable" && f.action !== "try-update" || d === "not_installed" && f.action !== "not-installed" && f.action !== "try-install")).filter((f) => b ? f.title.toLowerCase().includes(b) || f.id.toLowerCase().includes(b) || f.author.toLowerCase().includes(b) || f.description.toLowerCase().includes(b) : !0).sort((f, w) => f.title.localeCompare(w.title));
  }, [E, i, d]), Ge = Pe(
    () => be.filter((n) => !!Ze[n.key]),
    [be, Ze]
  ), G = Pe(
    () => be.length > 0 && be.every((n) => !!Ze[n.key]),
    [be, Ze]
  ), Yt = Pe(() => {
    const n = /* @__PURE__ */ new Map();
    return V && Object.entries(V).forEach(([p, b]) => {
      const f = Array.isArray(b == null ? void 0 : b[0]) ? b[0] : [], w = (b == null ? void 0 : b[1]) || {};
      n.set(ca(p), { nodes: f, titleAux: w == null ? void 0 : w.title_aux });
    }), n;
  }, [V]), Rt = Pe(() => new Set(xe.map((n) => n.className)), [xe]), da = (n, p) => {
    const b = vs(n);
    for (const w of b) {
      const _ = Yt.get(w);
      if (_)
        return _.nodes;
    }
    const f = p.toLowerCase();
    for (const w of Yt.values())
      if (w.titleAux && w.titleAux.toLowerCase().includes(f))
        return w.nodes;
    return [];
  }, He = async () => {
    ae(!0);
    try {
      const [n, p, b, f, w, _, te] = await Promise.all([
        fetch("/api/manager/status", { cache: "no-store" }),
        fetch("/api/manager/extensions", { cache: "no-store" }),
        fetch("/api/manager/catalog?mode=cache&skip_update=true", { cache: "no-store" }),
        fetch("/api/manager/mappings?mode=local", { cache: "no-store" }),
        fetch("/api/manager/activity?limit=8", { cache: "no-store" }),
        fetch("/api/manager/snapshots", { cache: "no-store" }),
        fetch("/api/manager/compatibility-set", { cache: "no-store" })
      ]);
      if (n.ok && L(await n.json()), p.ok && O(await p.json()), b.ok)
        P(await b.json()), B(null);
      else {
        const $ = await b.json().catch(() => ({}));
        B(($ == null ? void 0 : $.hint) || ($ == null ? void 0 : $.error) || `Manager catalog request failed (${b.status})`);
      }
      if (f.ok)
        J(await f.json()), ce(null);
      else {
        const $ = await f.json().catch(() => ({}));
        ce(($ == null ? void 0 : $.error) || `Mappings request failed (${f.status})`);
      }
      if (w.ok)
        se(await w.json()), U(null);
      else {
        const $ = await w.json().catch(() => ({}));
        U(($ == null ? void 0 : $.error) || `Activity request failed (${w.status})`);
      }
      if (_.ok)
        le(await _.json()), K(null);
      else {
        const $ = await _.json().catch(() => ({}));
        K(($ == null ? void 0 : $.error) || `Snapshots request failed (${_.status})`);
      }
      if (te.ok) {
        const $ = await te.json();
        Z(($ == null ? void 0 : $.compatibilitySet) || null);
      } else
        Z(null);
    } finally {
      ae(!1);
    }
  };
  we(() => {
    t && (He(), s && s());
  }, [t, s]), we(() => {
    st((n) => {
      const p = {};
      for (const b of be)
        n[b.key] && (p[b.key] = !0);
      return p;
    });
  }, [be]);
  const ft = async () => {
    Me(!0);
    try {
      const n = await fetch("/api/backend/logs?lines=140", { cache: "no-store" });
      n.ok && ee(await n.json());
    } finally {
      Me(!1);
    }
  };
  we(() => {
    if (!t || c !== "diagnostics") return;
    ft();
    const n = setInterval(() => {
      ft();
    }, 1500);
    return () => clearInterval(n);
  }, [t, c]);
  const Xt = (n) => {
    const p = n.action;
    return p === "enabled" || p === "updatable" || p === "try-update" ? "update" : p === "disabled" ? "enable" : p === "invalid-installation" ? "reinstall" : p === "import-fail" ? "fix" : p === "unknown" || p === "try-install" || p === "not-installed" ? "install" : p === "uninstall" ? "uninstall" : "install";
  }, ma = (n) => {
    const p = Xt(n);
    return p === "update" ? "Update" : p === "enable" ? "Enable" : p === "reinstall" ? "Reinstall" : p === "fix" ? "Fix" : p === "uninstall" ? "Uninstall" : "Install";
  }, pa = async (n) => {
    try {
      await navigator.clipboard.writeText(n), U("Fix command copied to clipboard.");
    } catch {
      U("Unable to copy. Please copy the fix command manually.");
    }
  }, ha = async (n) => {
    bt(n);
    try {
      const p = await fetch("/api/manager/fix", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ issueId: n })
      }), b = await p.json().catch(() => ({}));
      !p.ok || (b == null ? void 0 : b.ok) === !1 ? U((b == null ? void 0 : b.error) || `Failed to apply fix for ${n}`) : (U(`Fix applied for ${n}. Running automatic backend apply cycle...`), b != null && b.restartTriggered && await (async (_ = 18e4) => {
        const te = Date.now();
        for (; Date.now() - te < _; ) {
          await ft();
          const $ = await fetch("/api/manager/status", { cache: "no-store" });
          if ($.ok) {
            const T = await $.json();
            if (T != null && T.backendUp)
              return !0;
          }
          await new Promise((T) => setTimeout(T, 1500));
        }
        return !1;
      })() && s && await s()), await He(), U(null);
    } finally {
      bt(null);
    }
  }, $t = async (n, p) => {
    C(`${n}:${p || ""}`);
    try {
      const b = await fetch("/api/manager/snapshots", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: n, target: p })
      }), f = await b.json().catch(() => ({}));
      !b.ok || (f == null ? void 0 : f.ok) === !1 ? K((f == null ? void 0 : f.error) || `Snapshot action '${n}' failed`) : (K(null), n === "restore" && (U("Snapshot restore scheduled. Applying reboot cycle..."), await fetch("/api/manager/reboot", { method: "POST" }), await new Promise((w) => setTimeout(w, 3e3)), s && await s(), U(null))), await He();
    } finally {
      C(null);
    }
  }, ua = async (n) => {
    var b, f;
    const p = Xt(n);
    ie(n.key);
    try {
      ["install", "update", "reinstall", "fix", "enable"].includes(p) && await Ot([{ key: n.key, item: n.item }], ((b = n.item) == null ? void 0 : b.title) || n.key), await zt(p, [n.item], ((f = n.item) == null ? void 0 : f.title) || n.key);
    } catch (w) {
      const _ = (w == null ? void 0 : w.message) || "Failed to run pack action";
      B(_), U(_);
    } finally {
      ie(null);
    }
  }, Lt = async (n = 12e4) => {
    var b, f;
    const p = Date.now();
    for (; Date.now() - p < n; ) {
      const w = await fetch("/api/manager/activity?limit=1", { cache: "no-store" });
      if (w.ok) {
        const _ = await w.json();
        if (!((b = _ == null ? void 0 : _.status) != null && b.is_processing) && (((f = _ == null ? void 0 : _.status) == null ? void 0 : f.pending_count) ?? 0) === 0)
          return !0;
      }
      await new Promise((_) => setTimeout(_, 1e3));
    }
    return !1;
  }, Et = async (n = 18e4) => {
    const p = Date.now();
    for (; Date.now() - p < n; ) {
      const b = await fetch("/api/manager/status", { cache: "no-store" });
      if (b.ok) {
        const f = await b.json();
        if (f != null && f.backendUp && (f != null && f.managerRoutesReachable))
          return !0;
      }
      await new Promise((f) => setTimeout(f, 1500));
    }
    return !1;
  }, Ft = (n) => {
    if (!n) {
      H([]);
      return;
    }
    const p = Array.isArray(n.warningKeys) ? n.warningKeys : [], b = Array.isArray(n.blockedKeys) ? n.blockedKeys : [], f = Array.isArray(n.perItem) ? n.perItem.filter((_) => _.decision !== "installable").map((_) => _.key) : [], w = Array.from(/* @__PURE__ */ new Set([...p, ...b, ...f])).filter(Boolean);
    H(w);
  }, Ot = async (n, p, b) => {
    var $, T;
    const f = !!(b != null && b.forceRefresh), w = z != null && z.createdAt ? new Date(z.createdAt).getTime() : 0, _ = w > 0 && Date.now() - w < 15 * 60 * 1e3, te = !(z != null && z.hardwareProfile) || !(g != null && g.hardwareProfile) || z.hardwareProfile === g.hardwareProfile;
    if (!f && (z != null && z.pipHealthy) && _ && te)
      return z;
    me(!0);
    try {
      const ke = await fetch("/api/manager/compatibility-set", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "prepare", items: n.map((ze) => dt(ze)) })
      }), F = await ke.json().catch(() => ({}));
      if (!ke.ok || (F == null ? void 0 : F.ok) === !1)
        throw new Error((F == null ? void 0 : F.error) || "Failed to create compatible hardware set");
      Z((F == null ? void 0 : F.compatibilitySet) || null);
      const he = (($ = F == null ? void 0 : F.compatibilitySet) == null ? void 0 : $.dependencyAudit) || (F == null ? void 0 : F.dependencyAudit), re = Number((he == null ? void 0 : he.conflictCount) || 0), ye = Number((he == null ? void 0 : he.filesScanned) || 0);
      return (T = F == null ? void 0 : F.compatibilitySet) != null && T.pipHealthy ? U(
        re > 0 ? `Compatibility set refreshed for ${p}. Scanned ${ye} requirement file(s); ${re} dependency conflict(s) logged.` : `Compatible hardware set refreshed for ${p}.`
      ) : U("Compatibility set saved with warnings. Install will continue, but check Diagnostics for dependency issues."), F == null ? void 0 : F.compatibilitySet;
    } finally {
      me(!1);
    }
  }, ba = async (n) => {
    if (n.length === 0) {
      U("No packs available for size estimate.");
      return;
    }
    fe(!0);
    try {
      const p = await fetch("/api/manager/size-estimate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: n.map((f) => dt(f)) })
      }), b = await p.json().catch(() => ({}));
      if (!p.ok || (b == null ? void 0 : b.ok) === !1) {
        U((b == null ? void 0 : b.error) || "Failed to estimate pack sizes.");
        return;
      }
      ve(b), U(`Estimated visible repository footprint: ${b.totalGB} GB (${b.knownCount}/${b.total} known).`);
    } finally {
      fe(!1);
    }
  }, Ie = (n) => {
    const p = `[${(/* @__PURE__ */ new Date()).toLocaleTimeString()}] ${n}`;
    Ee((b) => {
      if (!b) return b;
      const f = [...b.logs, p].slice(-300);
      return { ...b, logs: f };
    });
  }, xt = (n, p, b) => {
    const f = new Set(n);
    Ee((w) => {
      if (!w) return w;
      const _ = w.items.map(($) => f.has($.key) ? { ...$, status: p, details: b } : $), te = _.filter(($) => ["done", "failed", "skipped"].includes($.status)).length;
      return {
        ...w,
        items: _,
        completed: te,
        remaining: Math.max(0, _.length - te)
      };
    });
  }, Zt = async (n) => {
    const b = fa(n === "selected" ? Ge : be);
    if (b.length === 0) {
      U("No install candidates in selected scope.");
      return;
    }
    const f = await fetch("/api/manager/preflight", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mode: "install", items: b.map((T) => dt({ key: T.key, item: T.item })) })
    });
    if (!f.ok) {
      const T = await f.json().catch(() => ({}));
      U((T == null ? void 0 : T.error) || "Compatibility preflight failed.");
      return;
    }
    const w = await f.json();
    de(w), Ft(w);
    const _ = new Set(
      (Array.isArray(w == null ? void 0 : w.perItem) ? w.perItem : []).filter((T) => (T == null ? void 0 : T.decision) !== "installable").map((T) => String((T == null ? void 0 : T.key) || "")).filter(Boolean)
    ), te = b.filter((T) => !_.has(T.key)), $ = b.length - te.length;
    if (te.length === 0) {
      U("All visible candidates are incompatible for this hardware/runtime profile.");
      return;
    }
    Ee({
      running: !1,
      mode: "install",
      scope: n,
      startedAt: (/* @__PURE__ */ new Date()).toISOString(),
      total: te.length,
      completed: 0,
      remaining: te.length,
      currentChunk: 0,
      totalChunks: 0,
      logs: [
        `[${(/* @__PURE__ */ new Date()).toLocaleTimeString()}] Install plan prepared for ${te.length} installable pack(s).`,
        ...$ > 0 ? [`[${(/* @__PURE__ */ new Date()).toLocaleTimeString()}] Removed ${$} incompatible pack(s) from download list.`] : []
      ],
      items: te.map((T) => ({
        key: T.key,
        title: T.title,
        selected: !0,
        status: "pending"
      }))
    }), h("install");
  }, ga = async () => {
    if (!Q || Q.running) return;
    ot.current = !1;
    const n = new Set(
      Q.items.filter((b) => b.selected).map((b) => b.key)
    ), p = be.filter((b) => n.has(b.key)).filter((b) => !Bt(b.action));
    if (p.length === 0) {
      U("No selected install candidates to run.");
      return;
    }
    Ee((b) => b && { ...b, running: !0, total: p.length, remaining: p.length, completed: 0 });
    try {
      Ie(`Starting smart install for ${p.length} selected pack(s).`);
      const b = await fetch("/api/manager/preflight", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode: "install", items: p.map((T) => dt({ key: T.key, item: T.item })) })
      });
      if (!b.ok) {
        const T = await b.json().catch(() => ({}));
        throw new Error((T == null ? void 0 : T.error) || "Preflight failed.");
      }
      const f = await b.json();
      de(f), Ft(f);
      const w = (Array.isArray(f == null ? void 0 : f.perItem) ? f.perItem : []).filter((T) => (T == null ? void 0 : T.decision) !== "installable").map((T) => String((T == null ? void 0 : T.key) || ""));
      w.length > 0 && (xt(w, "skipped", "removed by compatibility preflight"), Ie(`Skipped ${w.length} incompatible pack(s).`));
      const _ = p.filter((T) => !w.includes(T.key));
      if (_.length === 0) {
        Ie("No installable packs remain after compatibility filtering.");
        return;
      }
      await Ot(_.map((T) => ({ key: T.key, item: T.item })), `${_.length} pack(s)`), await fetch("/api/manager/snapshots", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "save" })
      });
      const te = _.length > 200 ? 20 : 40, $ = Math.ceil(_.length / te);
      Ee((T) => T && { ...T, totalChunks: $ });
      for (let T = 0; T < _.length; T += te) {
        if (ot.current) {
          Ie("Install canceled by user.");
          break;
        }
        const ke = _.slice(T, T + te), F = ke.map((re) => re.key), he = Math.floor(T / te) + 1;
        Ee((re) => re && { ...re, currentChunk: he }), xt(F, "queued", `queued in chunk ${he}`), Ie(`Queueing chunk ${he}/${$}: ${ke.map((re) => re.title).join(", ")}`);
        try {
          await zt(
            "install",
            ke.map((re) => re.item),
            `${ke.length} pack(s)`,
            { skipSnapshot: !0, skipApplyCycle: !0, skipWaitForQueue: !0, keepCurrentTab: !0 }
          ), xt(F, "done", `queued successfully in chunk ${he}`);
        } catch (re) {
          xt(F, "failed", (re == null ? void 0 : re.message) || "chunk failed"), Ie(`Chunk ${he} failed: ${(re == null ? void 0 : re.message) || "unknown error"}`);
        }
      }
      if (!ot.current) {
        const T = Math.max(3e5, $ * 45e3);
        if (!await Lt(T))
          throw new Error("Bulk queue did not become idle in time.");
        Ie("Queue drained. Applying backend refresh...");
        const F = await fetch("/api/manager/reboot", { method: "POST" });
        if (!F.ok) {
          const re = await F.json().catch(() => ({}));
          throw new Error((re == null ? void 0 : re.error) || "Automatic apply failed after queue.");
        }
        if (!await Et())
          throw new Error("Backend did not become ready after apply cycle.");
        s && await s();
        try {
          Ie("Running post-install dependency reconciliation...");
          const re = await fetch("/api/manager/fix", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ issueId: "pip_check_failed" })
          }), ye = await re.json().catch(() => ({}));
          if (re.ok && (ye != null && ye.ok)) {
            const ze = Array.isArray(ye == null ? void 0 : ye.removedConflictingPackages) ? ye.removedConflictingPackages.length : 0;
            Ie(`Dependency reconciliation complete${ze > 0 ? ` (removed ${ze} conflicting package(s))` : ""}.`);
          } else
            Ie(`Dependency reconciliation reported issues: ${(ye == null ? void 0 : ye.error) || "unknown error"}`);
        } catch (re) {
          Ie(`Dependency reconciliation failed: ${(re == null ? void 0 : re.message) || "unknown error"}`);
        }
        await He(), Ie("Install session finished successfully.");
      }
    } catch (b) {
      Ie(`Install session failed: ${(b == null ? void 0 : b.message) || "unknown error"}`), U((b == null ? void 0 : b.message) || "Install session failed");
    } finally {
      Ee((b) => b && { ...b, running: !1 });
    }
  }, zt = async (n, p, b, f) => {
    var re, ye;
    if (p.length === 0) return;
    const w = !!(f != null && f.skipSnapshot), _ = !!(f != null && f.skipApplyCycle), te = !!(f != null && f.skipWaitForQueue), $ = !!(f != null && f.keepCurrentTab);
    U(null);
    const T = ["install", "update", "reinstall", "fix", "enable", "uninstall"].includes(n);
    T && !w && await fetch("/api/manager/snapshots", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "save" })
    });
    const ke = await fetch("/api/manager/batch", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        mode: n,
        channel: (E == null ? void 0 : E.channel) || "default",
        sourceMode: "cache",
        items: p
      })
    }), F = await ke.json().catch(() => ({}));
    if (!ke.ok)
      throw new Error((F == null ? void 0 : F.error) || "Manager action failed");
    const he = Array.isArray(F == null ? void 0 : F.skipped) ? F.skipped.length : 0;
    if (he > 0) {
      const ze = (ye = (re = F == null ? void 0 : F.skipped) == null ? void 0 : re[0]) == null ? void 0 : ye.reason;
      U(`Manager queued ${p.length - he}/${p.length} item(s). ${he} skipped${ze ? ` (${ze})` : ""}.`);
    }
    if (!te) {
      if (!await Lt())
        throw new Error("Manager queue did not become idle in time.");
      await He();
    }
    if (T && !_) {
      const ze = await fetch("/api/manager/reboot", { method: "POST" });
      if (ze.ok)
        U(`Applying ${b} changes and refreshing node catalog...`), await Et() && s && await s(), await He(), U(null);
      else {
        const yt = await ze.json().catch(() => ({}));
        throw new Error((yt == null ? void 0 : yt.error) || "Batch action completed, but automatic apply failed. Use Refresh and retry.");
      }
    }
    $ || h("activity");
  }, Bt = (n) => ["enabled", "disabled", "updatable", "try-update", "uninstall", "import-fail", "invalid-installation"].includes(n), fa = (n) => n.filter((p) => !Bt(p.action)), xa = (n) => n.filter((p) => Bt(p.action)), er = async (n, p) => {
    const f = xa(p === "selected" ? Ge : be);
    if (f.length === 0) {
      U(`No ${n} candidates found in ${p === "selected" ? "selected packs" : "visible list"}.`);
      return;
    }
    oe(`${n}:${p}`);
    try {
      await fetch("/api/manager/snapshots", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "save" })
      });
      const w = f.length > 200 ? 20 : 40, _ = Math.ceil(f.length / w), te = [];
      for (let F = 0; F < f.length; F += w) {
        const he = f.slice(F, F + w), re = Math.floor(F / w) + 1;
        U(`${n === "install" ? "Installing" : "Uninstalling"} chunk ${re}/${_} (${he.length} packs)...`);
        try {
          await zt(
            n,
            he.map((ye) => ye.item),
            `${he.length} pack(s)`,
            { skipSnapshot: !0, skipApplyCycle: !0, skipWaitForQueue: !0 }
          );
        } catch (ye) {
          te.push(`chunk ${re}: ${(ye == null ? void 0 : ye.message) || "failed"}`);
        }
      }
      const $ = Math.max(3e5, _ * 45e3);
      if (!await Lt($))
        throw new Error("Bulk queue did not become idle in time.");
      await He();
      const ke = await fetch("/api/manager/reboot", { method: "POST" });
      if (ke.ok)
        await Et() && s && await s(), await He();
      else {
        const F = await ke.json().catch(() => ({}));
        throw new Error((F == null ? void 0 : F.error) || "Automatic apply failed after bulk queue.");
      }
      te.length > 0 ? U(`${n === "install" ? "Install" : "Uninstall"} finished with warnings. ${te.length} chunk(s) failed.`) : U(`${n === "install" ? "Installed" : "Uninstalled"} ${f.length} pack(s).`), p === "selected" && st({});
    } catch (w) {
      B((w == null ? void 0 : w.message) || "Failed to run bulk action");
    } finally {
      oe(null);
    }
  }, tr = async (n) => {
    const p = n === "selected" ? Ge : be;
    if (p.length === 0) {
      U(`No packs in ${n === "selected" ? "selected list" : "visible list"} for compatibility check.`);
      return;
    }
    Re(!0);
    try {
      const b = await fetch("/api/manager/preflight", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode: "install", items: p.map((w) => dt(w)) })
      }), f = await b.json().catch(() => ({}));
      if (!b.ok || (f == null ? void 0 : f.ok) === !1)
        U((f == null ? void 0 : f.error) || "Compatibility check failed.");
      else {
        de(f), Ft(f);
        const w = await Ot(
          p.map((he) => ({ key: he.key, item: he.item })),
          `${p.length} selected pack(s)`,
          { forceRefresh: !0 }
        ), _ = w == null ? void 0 : w.dependencyAudit, te = w == null ? void 0 : w.catalogAudit, $ = Number((_ == null ? void 0 : _.conflictCount) || 0), T = Number((_ == null ? void 0 : _.filesScanned) || 0), ke = Number((te == null ? void 0 : te.totalCatalogItems) || p.length), F = Number((te == null ? void 0 : te.incompatibleCount) || 0);
        $ > 0 ? U(`Compatibility check complete. Catalog audited: ${ke} pack(s), incompatible: ${F}. Dependency conflicts: ${$} across ${T} requirement file(s).`) : U(`Compatibility check complete. Catalog audited: ${ke} pack(s), incompatible: ${F}. Compatible set saved.`);
      }
    } finally {
      Re(!1);
    }
  };
  if (!t) return null;
  const Gt = (((rr = $e.find((n) => n.name === k)) == null ? void 0 : rr.nodes) || []).filter((n) => {
    const p = i.trim().toLowerCase();
    return p ? n.className.toLowerCase().includes(p) || n.displayName.toLowerCase().includes(p) || n.category.toLowerCase().includes(p) : !0;
  }), ya = g != null && g.managerRoutesReachable ? "bg-green-500/10 border-green-500/20 text-green-300" : "bg-amber-500/10 border-amber-500/20 text-amber-300", wa = (g == null ? void 0 : g.nodeCount) ?? xe.length, va = new Set(v);
  return /* @__PURE__ */ e("div", { className: "fixed inset-0 z-[100] flex items-center justify-center bg-[#050510]/80 backdrop-blur-md p-6", children: /* @__PURE__ */ r("div", { className: "w-full max-w-7xl h-[88vh] rounded-3xl border border-purple-500/30 bg-gradient-to-b from-[#0a0f1a]/95 to-[#000000]/95 backdrop-blur-3xl shadow-[0_30px_100px_rgba(168,85,247,0.25),inset_0_1px_0_rgba(255,255,255,0.05)] flex flex-col overflow-hidden", children: [
    /* @__PURE__ */ r("div", { className: "px-6 py-4 border-b border-purple-500/20 bg-gradient-to-r from-purple-900/30 via-transparent to-transparent flex items-center justify-between", children: [
      /* @__PURE__ */ r("div", { className: "flex items-center space-x-3", children: [
        /* @__PURE__ */ e("div", { className: "w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-fuchsia-600 border border-purple-400/50 flex items-center justify-center shadow-[0_0_15px_rgba(217,70,239,0.5)]", children: /* @__PURE__ */ e(pr, { className: "w-5 h-5 text-white" }) }),
        /* @__PURE__ */ r("div", { children: [
          /* @__PURE__ */ e("h2", { className: "text-2xl font-extrabold tracking-tight text-white drop-shadow-[0_0_10px_rgba(168,85,247,0.4)]", children: "Modusnap ComfyUI Manager" }),
          /* @__PURE__ */ e("p", { className: "text-xs text-purple-200/60 font-medium tracking-wide border-l-2 border-purple-500/50 pl-2", children: "COMFYUI CATALOG // PACK MAPPINGS // DIAGNOSTICS" })
        ] })
      ] }),
      /* @__PURE__ */ e(
        "button",
        {
          onClick: a,
          className: "w-11 h-11 rounded-full bg-black/40 hover:bg-purple-900/60 border border-white/10 hover:border-purple-500/60 text-gray-300 hover:text-white hover:shadow-[0_0_20px_rgba(168,85,247,0.4)] transition-all flex items-center justify-center",
          children: /* @__PURE__ */ e(De, { className: "w-5 h-5" })
        }
      )
    ] }),
    /* @__PURE__ */ r("div", { className: "px-6 py-3 border-b border-white/5 bg-black/20 flex flex-wrap items-center gap-2 text-xs", children: [
      /* @__PURE__ */ r("span", { className: "px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-gray-300", children: [
        wa,
        " total nodes"
      ] }),
      /* @__PURE__ */ r("span", { className: "px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-gray-300", children: [
        $e.length,
        " category roots"
      ] }),
      /* @__PURE__ */ r("span", { className: "px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-gray-300", children: [
        $e.filter((n) => !ws.has(n.name)).length,
        " custom packs"
      ] }),
      /* @__PURE__ */ r("span", { className: `px-3 py-1.5 rounded-lg border ${ya}`, children: [
        "manager ",
        g != null && g.managerRoutesReachable ? "active" : "not detected"
      ] }),
      ((ar = D == null ? void 0 : D.status) == null ? void 0 : ar.is_processing) && /* @__PURE__ */ e("span", { className: "px-3 py-1.5 rounded-lg border border-blue-500/20 bg-blue-500/10 text-blue-300", children: "install queue running" })
    ] }),
    /* @__PURE__ */ r("div", { className: "flex flex-1 overflow-hidden", children: [
      /* @__PURE__ */ e("div", { className: "w-64 border-r border-purple-500/10 bg-black/40 p-4 overflow-y-auto custom-scrollbar", children: /* @__PURE__ */ r("div", { className: "space-y-2", children: [
        /* @__PURE__ */ e(tt, { active: c === "all", onClick: () => h("all"), icon: /* @__PURE__ */ e(Lr, { className: "w-4 h-4" }), label: "All Nodes" }),
        /* @__PURE__ */ e(tt, { active: c === "categories", onClick: () => h("categories"), icon: /* @__PURE__ */ e(Ga, { className: "w-4 h-4" }), label: "Categories" }),
        /* @__PURE__ */ e(tt, { active: c === "packs", onClick: () => h("packs"), icon: /* @__PURE__ */ e(pr, { className: "w-4 h-4" }), label: "Node Packs" }),
        /* @__PURE__ */ e(tt, { active: c === "install", onClick: () => h("install"), icon: /* @__PURE__ */ e(Gr, { className: "w-4 h-4" }), label: "Install Center" }),
        /* @__PURE__ */ e(tt, { active: c === "diagnostics", onClick: () => h("diagnostics"), icon: /* @__PURE__ */ e(Ur, { className: "w-4 h-4" }), label: "Diagnostics" }),
        /* @__PURE__ */ e(tt, { active: c === "activity", onClick: () => h("activity"), icon: /* @__PURE__ */ e(Ua, { className: "w-4 h-4" }), label: "Activity" }),
        /* @__PURE__ */ e(tt, { active: c === "recovery", onClick: () => h("recovery"), icon: /* @__PURE__ */ e(Mr, { className: "w-4 h-4" }), label: "Recovery" })
      ] }) }),
      /* @__PURE__ */ r("div", { className: "flex-1 flex flex-col overflow-hidden", children: [
        /* @__PURE__ */ r("div", { className: "px-6 py-4 border-b border-white/5 flex items-center justify-between gap-4", children: [
          /* @__PURE__ */ r("div", { className: "relative w-full max-w-lg", children: [
            /* @__PURE__ */ e(lt, { className: "w-4 h-4 absolute text-gray-400 left-3 top-1/2 -translate-y-1/2" }),
            /* @__PURE__ */ e(
              "input",
              {
                type: "text",
                placeholder: c === "packs" ? "Search pack, id, author..." : "Search class, label, category...",
                className: "w-full bg-black/40 border border-white/10 rounded-xl py-2.5 pl-9 pr-4 text-sm text-gray-200 focus:outline-none focus:border-blue-500/60 focus:bg-white/5 transition-all",
                value: i,
                onChange: (n) => l(n.target.value)
              }
            )
          ] }),
          c === "packs" && /* @__PURE__ */ r("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ e(Da, { className: "w-4 h-4 text-gray-500" }),
            /* @__PURE__ */ r(
              "select",
              {
                className: "bg-black/40 border border-white/10 rounded-lg py-2 px-2 text-xs text-gray-200 focus:outline-none",
                value: d,
                onChange: (n) => m(n.target.value),
                children: [
                  /* @__PURE__ */ e("option", { value: "all", children: "All packs" }),
                  /* @__PURE__ */ e("option", { value: "installed", children: "Installed" }),
                  /* @__PURE__ */ e("option", { value: "updates", children: "Updates available" }),
                  /* @__PURE__ */ e("option", { value: "not_installed", children: "Not installed" })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ e(
            "button",
            {
              onClick: He,
              className: "px-4 py-2 rounded-xl text-xs font-bold bg-purple-900/30 border border-purple-500/30 text-purple-200 hover:text-white hover:bg-purple-600/50 hover:shadow-[0_0_15px_rgba(168,85,247,0.4)] transition-all",
              children: W ? "Refreshing..." : "Refresh"
            }
          )
        ] }),
        c === "all" && /* @__PURE__ */ r("div", { className: "flex-1 overflow-y-auto p-6 custom-scrollbar", children: [
          /* @__PURE__ */ r("div", { className: "text-xs text-gray-400 mb-4", children: [
            "Showing ",
            Ke.length,
            " / ",
            xe.length,
            " nodes from `object_info`."
          ] }),
          /* @__PURE__ */ e("div", { className: "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4", children: Ke.map((n) => /* @__PURE__ */ r("div", { className: "rounded-xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-black/40 hover:border-blue-500/30 hover:from-blue-500/[0.08] transition-all p-4", children: [
            /* @__PURE__ */ e("div", { className: "text-sm font-semibold text-gray-100 truncate", title: n.displayName, children: n.displayName }),
            /* @__PURE__ */ e("div", { className: "text-[11px] text-gray-400 font-mono truncate mt-1", title: n.className, children: n.className }),
            /* @__PURE__ */ e("div", { className: "text-[11px] text-blue-300/80 mt-2 truncate", title: n.category, children: n.category })
          ] }, n.className)) }),
          Ke.length === 0 && /* @__PURE__ */ e("div", { className: "text-sm text-gray-500 text-center py-16", children: "No nodes match your search." })
        ] }),
        c === "categories" && /* @__PURE__ */ r("div", { className: "flex-1 overflow-hidden p-6 grid grid-cols-[260px,1fr] gap-4", children: [
          /* @__PURE__ */ r("div", { className: "rounded-2xl border border-white/10 bg-black/25 p-3 overflow-y-auto custom-scrollbar", children: [
            /* @__PURE__ */ e("div", { className: "text-xs text-gray-400 px-2 pb-2", children: "Category roots" }),
            /* @__PURE__ */ e("div", { className: "space-y-1", children: $e.map((n) => /* @__PURE__ */ r(
              "button",
              {
                onClick: () => M(n.name),
                className: `w-full text-left px-3 py-2 rounded-lg border text-sm transition-colors ${k === n.name ? "bg-blue-500/15 border-blue-500/30 text-blue-300" : "bg-white/0 border-transparent text-gray-300 hover:bg-white/5 hover:border-white/10"}`,
                children: [
                  /* @__PURE__ */ e("div", { className: "font-semibold capitalize", children: n.name.replace(/_/g, " ") }),
                  /* @__PURE__ */ r("div", { className: "text-[11px] text-gray-400", children: [
                    n.nodes.length,
                    " nodes"
                  ] })
                ]
              },
              n.name
            )) })
          ] }),
          /* @__PURE__ */ r("div", { className: "rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-black/40 p-4 overflow-y-auto custom-scrollbar", children: [
            /* @__PURE__ */ e("div", { className: "text-sm text-gray-300 mb-3", children: k ? /* @__PURE__ */ r(qe, { children: [
              /* @__PURE__ */ e("span", { className: "text-white font-semibold capitalize", children: k.replace(/_/g, " ") }),
              " · ",
              Gt.length,
              " shown"
            ] }) : "Select a category root" }),
            /* @__PURE__ */ e("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-3", children: Gt.map((n) => /* @__PURE__ */ r("div", { className: "rounded-xl border border-white/10 bg-black/30 p-3", children: [
              /* @__PURE__ */ e("div", { className: "text-sm font-semibold text-gray-100 truncate", title: n.displayName, children: n.displayName }),
              /* @__PURE__ */ e("div", { className: "text-[11px] text-gray-400 font-mono truncate mt-1", title: n.className, children: n.className }),
              /* @__PURE__ */ e("div", { className: "text-[11px] text-blue-300/80 mt-2 truncate", title: n.category, children: n.category })
            ] }, n.className)) }),
            k && Gt.length === 0 && /* @__PURE__ */ e("div", { className: "text-sm text-gray-500 text-center py-16", children: "No nodes found in this category for the current search." })
          ] })
        ] }),
        c === "packs" && /* @__PURE__ */ r("div", { className: "flex-1 overflow-y-auto p-6 custom-scrollbar space-y-4", children: [
          y && /* @__PURE__ */ e("div", { className: "rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-200 px-4 py-3 text-xs", children: y }),
          ne && /* @__PURE__ */ e("div", { className: "rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-200 px-4 py-3 text-xs", children: ne }),
          /* @__PURE__ */ e("div", { className: "text-xs text-gray-400", children: W ? "Loading manager catalog and mappings..." : `${be.length} packs shown${E != null && E.channel ? ` (channel: ${E.channel})` : ""}` }),
          /* @__PURE__ */ r("div", { className: "rounded-2xl border border-white/10 bg-black/25 p-3 flex flex-wrap items-center gap-2 text-xs", children: [
            /* @__PURE__ */ r("label", { className: "inline-flex items-center gap-2 text-gray-200", children: [
              /* @__PURE__ */ e(
                "input",
                {
                  type: "checkbox",
                  checked: G,
                  onChange: (n) => {
                    const p = n.target.checked;
                    st((b) => {
                      const f = { ...b };
                      for (const w of be)
                        p ? f[w.key] = !0 : delete f[w.key];
                      return f;
                    });
                  },
                  className: "rounded border-white/30 bg-black/50"
                }
              ),
              "Select all visible"
            ] }),
            /* @__PURE__ */ r("span", { className: "text-gray-400", children: [
              Ge.length,
              " selected"
            ] }),
            /* @__PURE__ */ r("label", { className: "inline-flex items-center gap-2 text-gray-300 px-2 py-1 rounded-md border border-white/10 bg-white/5", children: [
              /* @__PURE__ */ e(
                "input",
                {
                  type: "checkbox",
                  checked: pe,
                  onChange: (n) => Be(n.target.checked),
                  className: "rounded border-white/30 bg-black/50"
                }
              ),
              "Gray out incompatible"
            ] }),
            z && /* @__PURE__ */ r("span", { className: `px-2 py-1 rounded-md border ${z.pipHealthy ? "border-green-500/20 bg-green-500/10 text-green-300" : "border-amber-500/20 bg-amber-500/10 text-amber-300"}`, children: [
              "set: ",
              z.pipHealthy ? "ready" : "issues",
              " • ",
              z.hardwareProfile
            ] }),
            /* @__PURE__ */ e(
              "button",
              {
                onClick: async () => {
                  await Zt("selected");
                },
                disabled: S !== null || Ge.length === 0 || q || (Q == null ? void 0 : Q.running) === !0,
                className: "px-2.5 py-1.5 rounded-md border border-blue-500/30 bg-blue-500/20 text-blue-200 hover:bg-blue-500/30 disabled:opacity-50 disabled:cursor-not-allowed",
                children: S === "install:selected" ? "Installing..." : "Smart Install Selected"
              }
            ),
            /* @__PURE__ */ e(
              "button",
              {
                onClick: async () => {
                  await Zt("all_visible");
                },
                disabled: S !== null || be.length === 0 || q || (Q == null ? void 0 : Q.running) === !0,
                className: "px-2.5 py-1.5 rounded-md border border-blue-500/30 bg-blue-500/20 text-blue-200 hover:bg-blue-500/30 disabled:opacity-50 disabled:cursor-not-allowed",
                children: S === "install:all_visible" ? "Installing..." : "Smart Install All Visible"
              }
            ),
            /* @__PURE__ */ e(
              "button",
              {
                onClick: () => ht((n) => !n),
                className: "px-2.5 py-1.5 rounded-md border border-white/20 bg-white/10 text-gray-200 hover:bg-white/20",
                children: _e ? "Hide Advanced" : "Show Advanced"
              }
            ),
            _e && /* @__PURE__ */ r(qe, { children: [
              /* @__PURE__ */ e(
                "button",
                {
                  onClick: () => tr("selected"),
                  disabled: Le || Ge.length === 0,
                  className: "px-2.5 py-1.5 rounded-md border border-white/20 bg-white/10 text-gray-200 hover:bg-white/20 disabled:opacity-50 disabled:cursor-not-allowed",
                  children: Le ? "Checking..." : "Compatibility Check (Selected)"
                }
              ),
              /* @__PURE__ */ e(
                "button",
                {
                  onClick: () => tr("all_visible"),
                  disabled: Le || be.length === 0,
                  className: "px-2.5 py-1.5 rounded-md border border-white/20 bg-white/10 text-gray-200 hover:bg-white/20 disabled:opacity-50 disabled:cursor-not-allowed",
                  children: Le ? "Checking..." : "Compatibility Check (All Visible)"
                }
              ),
              /* @__PURE__ */ e(
                "button",
                {
                  onClick: () => ba(be.map((n) => ({ key: n.key, item: n.item }))),
                  disabled: Se || be.length === 0,
                  className: "px-2.5 py-1.5 rounded-md border border-cyan-500/30 bg-cyan-500/20 text-cyan-200 hover:bg-cyan-500/30 disabled:opacity-50 disabled:cursor-not-allowed",
                  children: Se ? "Estimating..." : "Estimate Size (Visible)"
                }
              )
            ] }),
            /* @__PURE__ */ e(
              "button",
              {
                onClick: () => er("uninstall", "selected"),
                disabled: S !== null || Ge.length === 0,
                className: "px-2.5 py-1.5 rounded-md border border-red-500/30 bg-red-500/20 text-red-200 hover:bg-red-500/30 disabled:opacity-50 disabled:cursor-not-allowed",
                children: S === "uninstall:selected" ? "Uninstalling..." : "Uninstall Selected"
              }
            ),
            /* @__PURE__ */ e(
              "button",
              {
                onClick: () => er("uninstall", "all_visible"),
                disabled: S !== null || be.length === 0,
                className: "px-2.5 py-1.5 rounded-md border border-red-500/30 bg-red-500/20 text-red-200 hover:bg-red-500/30 disabled:opacity-50 disabled:cursor-not-allowed",
                children: S === "uninstall:all_visible" ? "Uninstalling..." : "Uninstall All Visible"
              }
            )
          ] }),
          ge && /* @__PURE__ */ r("div", { className: "rounded-2xl border border-white/10 bg-black/25 p-3 space-y-2 text-xs", children: [
            /* @__PURE__ */ e("div", { className: "text-white font-semibold", children: "Compatibility Check" }),
            /* @__PURE__ */ r("div", { className: "text-gray-300", children: [
              "hardware: ",
              /* @__PURE__ */ e("span", { className: "text-white", children: ge.hardwareProfile }),
              " • total: ",
              /* @__PURE__ */ e("span", { className: "text-white", children: ge.summary.total }),
              " • installable: ",
              /* @__PURE__ */ e("span", { className: "text-green-300", children: ge.summary.installable }),
              " • warnings: ",
              /* @__PURE__ */ e("span", { className: "text-amber-300", children: ge.summary.warning }),
              " • blocked: ",
              /* @__PURE__ */ e("span", { className: "text-red-300", children: ge.summary.blocked })
            ] }),
            !ge.pipHealthy && /* @__PURE__ */ e("div", { className: "rounded-lg border border-amber-500/20 bg-amber-500/10 text-amber-200 px-2 py-1", children: "Environment has existing pip conflicts. Fix Diagnostics first for safest bulk install." }),
            ge.globalWarnings.length > 0 && /* @__PURE__ */ e("div", { className: "space-y-1", children: ge.globalWarnings.map((n) => /* @__PURE__ */ e("div", { className: "rounded-lg border border-amber-500/20 bg-amber-500/10 text-amber-200 px-2 py-1", children: n }, n)) }),
            ge.summary.warning > 0 && /* @__PURE__ */ e("div", { className: "rounded-lg border border-white/10 bg-black/30 p-2 max-h-36 overflow-auto custom-scrollbar space-y-1", children: ge.perItem.filter((n) => n.decision === "warning").slice(0, 40).map((n) => /* @__PURE__ */ r("div", { className: "text-amber-200", children: [
              /* @__PURE__ */ e("span", { className: "font-semibold", children: n.title }),
              n.reasons.map((p) => /* @__PURE__ */ e("div", { className: "text-[11px] text-amber-100/90", children: p }, p))
            ] }, n.key)) }),
            ge.summary.blocked > 0 && /* @__PURE__ */ e("div", { className: "rounded-lg border border-white/10 bg-black/30 p-2 max-h-36 overflow-auto custom-scrollbar space-y-1", children: ge.perItem.filter((n) => n.decision === "blocked").slice(0, 40).map((n) => {
              const p = n.reasons.some((b) => b.includes("License Policy Violation"));
              return /* @__PURE__ */ r("div", { className: "text-red-200", children: [
                /* @__PURE__ */ e("span", { className: "font-semibold", children: n.title }),
                n.reasons.map((b) => /* @__PURE__ */ e("div", { className: "text-[11px] text-red-100/90", children: b }, b)),
                p && /* @__PURE__ */ r("div", { className: "text-[11px] text-white mt-1 p-1 bg-red-500/20 rounded border border-red-500/50", children: [
                  /* @__PURE__ */ e("strong", { children: "Remediation:" }),
                  " Upgrade to a commercial tier to access these verified nodes. See ",
                  /* @__PURE__ */ e("a", { href: "https://modusnap.com/pricing", target: "_blank", rel: "noreferrer", className: "text-blue-300 underline", children: "modusnap.com/pricing" }),
                  " for options."
                ] })
              ] }, `blocked-${n.key}`);
            }) })
          ] }),
          Ae && /* @__PURE__ */ r("div", { className: "rounded-2xl border border-white/10 bg-black/25 p-3 space-y-2 text-xs", children: [
            /* @__PURE__ */ e("div", { className: "text-white font-semibold", children: "Repository Size Estimate" }),
            /* @__PURE__ */ r("div", { className: "text-gray-300", children: [
              "visible: ",
              /* @__PURE__ */ e("span", { className: "text-white", children: Ae.total }),
              " • known: ",
              /* @__PURE__ */ e("span", { className: "text-cyan-300", children: Ae.knownCount }),
              " • unknown: ",
              /* @__PURE__ */ e("span", { className: "text-amber-300", children: Ae.unknownCount }),
              " • total: ",
              /* @__PURE__ */ r("span", { className: "text-cyan-300", children: [
                Ae.totalGB,
                " GB"
              ] })
            ] }),
            /* @__PURE__ */ e("div", { className: "rounded-lg border border-white/10 bg-black/30 p-2 max-h-36 overflow-auto custom-scrollbar space-y-1", children: Ae.results.slice(0, 25).map((n) => /* @__PURE__ */ r("div", { className: "text-gray-200 flex items-center justify-between gap-2", children: [
              /* @__PURE__ */ e("span", { className: "truncate", children: n.title }),
              /* @__PURE__ */ e("span", { className: "font-mono text-[11px] text-cyan-200", children: n.sizeGB !== null ? `${n.sizeGB} GB` : n.status })
            ] }, `size-${n.key}`)) })
          ] }),
          be.map((n) => {
            const p = da(n.item, n.title), b = p.filter(($) => Rt.has($)), f = p.filter(($) => !Rt.has($)), w = !!Tt[n.key], _ = va.has(n.key), te = Ce === n.key || q || pe && _;
            return /* @__PURE__ */ r(
              "div",
              {
                className: `rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-black/40 p-4 ${pe && _ ? "opacity-45 saturate-50" : ""}`,
                children: [
                  /* @__PURE__ */ r("div", { className: "flex items-start justify-between gap-4", children: [
                    /* @__PURE__ */ r("div", { className: "min-w-0", children: [
                      /* @__PURE__ */ e("div", { className: "text-white font-semibold truncate", children: n.title }),
                      /* @__PURE__ */ e("div", { className: "text-[11px] text-gray-400 font-mono truncate mt-1", children: n.id }),
                      /* @__PURE__ */ e("div", { className: "text-xs text-gray-400 mt-1", children: n.description || "No description" }),
                      /* @__PURE__ */ r("div", { className: "mt-2 flex flex-wrap gap-2 text-[11px]", children: [
                        /* @__PURE__ */ r("span", { className: "px-2 py-1 rounded-md border border-white/10 bg-black/30 text-blue-300", children: [
                          "state: ",
                          n.state
                        ] }),
                        /* @__PURE__ */ r("span", { className: "px-2 py-1 rounded-md border border-white/10 bg-black/30 text-gray-300", children: [
                          "action: ",
                          n.action
                        ] }),
                        /* @__PURE__ */ r("span", { className: "px-2 py-1 rounded-md border border-white/10 bg-black/30 text-gray-300", children: [
                          "mapped nodes: ",
                          p.length
                        ] }),
                        /* @__PURE__ */ r("span", { className: "px-2 py-1 rounded-md border border-white/10 bg-black/30 text-gray-300", children: [
                          "active in object_info: ",
                          b.length
                        ] }),
                        f.length > 0 && /* @__PURE__ */ r("span", { className: "px-2 py-1 rounded-md border border-amber-500/20 bg-amber-500/10 text-amber-300", children: [
                          "missing after install: ",
                          f.length
                        ] }),
                        _ && /* @__PURE__ */ e("span", { className: "px-2 py-1 rounded-md border border-red-500/20 bg-red-500/10 text-red-300", children: "compatibility: flagged" })
                      ] })
                    ] }),
                    /* @__PURE__ */ r("div", { className: "flex shrink-0 items-center gap-2", children: [
                      /* @__PURE__ */ e("label", { className: "inline-flex items-center justify-center w-8 h-8 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 cursor-pointer", children: /* @__PURE__ */ e(
                        "input",
                        {
                          type: "checkbox",
                          checked: !!Ze[n.key],
                          onChange: ($) => {
                            const T = $.target.checked;
                            st((ke) => {
                              const F = { ...ke };
                              return T ? F[n.key] = !0 : delete F[n.key], F;
                            });
                          },
                          className: "rounded border-white/30 bg-black/50"
                        }
                      ) }),
                      /* @__PURE__ */ e(
                        "button",
                        {
                          onClick: () => jt(($) => ({ ...$, [n.key]: !$[n.key] })),
                          className: "px-3 py-2 rounded-lg text-xs bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:bg-white/10 transition-colors",
                          children: /* @__PURE__ */ r("span", { className: "inline-flex items-center gap-1", children: [
                            w ? /* @__PURE__ */ e(jr, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ e(Ir, { className: "w-3.5 h-3.5" }),
                            "Nodes"
                          ] })
                        }
                      ),
                      /* @__PURE__ */ e(
                        "button",
                        {
                          onClick: () => ua(n),
                          disabled: te,
                          className: "px-3 py-2 rounded-lg text-xs font-semibold bg-blue-500/20 border border-blue-500/30 text-blue-300 hover:bg-blue-500/30 disabled:opacity-50 disabled:cursor-not-allowed transition-colors",
                          children: Ce === n.key ? /* @__PURE__ */ r("span", { className: "inline-flex items-center", children: [
                            /* @__PURE__ */ e(Ue, { className: "w-3 h-3 mr-1 animate-spin" }),
                            "Working"
                          ] }) : pe && _ ? "Blocked" : ma(n)
                        }
                      )
                    ] })
                  ] }),
                  w && /* @__PURE__ */ r("div", { className: "mt-4 rounded-xl border border-white/10 bg-black/30 p-3", children: [
                    /* @__PURE__ */ e("div", { className: "text-xs text-gray-300 mb-2", children: "Pack node classes" }),
                    p.length === 0 ? /* @__PURE__ */ e("div", { className: "text-xs text-gray-500", children: "No mapping list found for this pack. Install/update can still work, but mapping metadata is missing." }) : /* @__PURE__ */ e("div", { className: "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-2", children: p.slice(0, 180).map(($) => /* @__PURE__ */ e("div", { className: `text-[11px] rounded-lg border px-2 py-1 font-mono truncate ${Rt.has($) ? "border-green-500/20 bg-green-500/10 text-green-300" : "border-white/10 bg-black/30 text-gray-300"}`, title: $, children: $ }, $)) })
                  ] })
                ]
              },
              n.key
            );
          }),
          be.length === 0 && !y && /* @__PURE__ */ e("div", { className: "text-sm text-gray-500 text-center py-16", children: "No packs available. Check Diagnostics for manager API status." }),
          /* @__PURE__ */ r("div", { className: "rounded-2xl border border-white/10 bg-black/25 p-4 text-xs text-gray-300", children: [
            /* @__PURE__ */ e("div", { className: "font-semibold text-white mb-2", children: "Local Custom Node Folders" }),
            /* @__PURE__ */ e("div", { className: "text-gray-400 mb-3 break-all", children: (N == null ? void 0 : N.customNodesDir) || "Not found" }),
            /* @__PURE__ */ r("div", { className: "flex flex-wrap gap-2", children: [
              ((N == null ? void 0 : N.localCustomNodeDirs) || []).map((n) => /* @__PURE__ */ e("span", { className: "px-2 py-1 rounded-lg bg-white/10 border border-white/10 text-gray-200 font-mono text-[11px]", children: n }, n)),
              ((N == null ? void 0 : N.localCustomNodeDirs) || []).length === 0 && /* @__PURE__ */ e("span", { className: "text-gray-500", children: "No custom node folders detected." })
            ] })
          ] })
        ] }),
        c === "install" && /* @__PURE__ */ r("div", { className: "flex-1 overflow-y-auto p-6 custom-scrollbar space-y-4", children: [
          !Q && /* @__PURE__ */ e("div", { className: "rounded-2xl border border-white/10 bg-black/25 p-8 text-center text-sm text-gray-500", children: "Start from Node Packs using Smart Install to open a tracked install session here." }),
          Q && /* @__PURE__ */ r(qe, { children: [
            /* @__PURE__ */ r("div", { className: "rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-black/40 p-4 space-y-3", children: [
              /* @__PURE__ */ r("div", { className: "flex items-center justify-between gap-3", children: [
                /* @__PURE__ */ r("div", { children: [
                  /* @__PURE__ */ e("div", { className: "text-white font-semibold", children: "Smart Install Session" }),
                  /* @__PURE__ */ r("div", { className: "text-xs text-gray-400", children: [
                    "scope: ",
                    Q.scope === "all_visible" ? "all visible" : "selected",
                    " • mode: ",
                    Q.mode
                  ] })
                ] }),
                /* @__PURE__ */ r("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ e(
                    "button",
                    {
                      onClick: () => Ee((n) => n && {
                        ...n,
                        items: n.items.map((p) => ({ ...p, selected: !0 }))
                      }),
                      disabled: Q.running,
                      className: "px-2.5 py-1.5 rounded-md border border-white/20 bg-white/10 text-gray-200 hover:bg-white/20 disabled:opacity-50 text-xs",
                      children: "Select All"
                    }
                  ),
                  /* @__PURE__ */ e(
                    "button",
                    {
                      onClick: () => Ee((n) => n && {
                        ...n,
                        items: n.items.map((p) => ({ ...p, selected: !1 }))
                      }),
                      disabled: Q.running,
                      className: "px-2.5 py-1.5 rounded-md border border-white/20 bg-white/10 text-gray-200 hover:bg-white/20 disabled:opacity-50 text-xs",
                      children: "Unselect All"
                    }
                  ),
                  /* @__PURE__ */ e(
                    "button",
                    {
                      onClick: ga,
                      disabled: Q.running || Q.items.filter((n) => n.selected).length === 0,
                      className: "px-3 py-2 rounded-lg border border-blue-500/30 bg-blue-500/20 text-blue-200 hover:bg-blue-500/30 disabled:opacity-50 text-xs font-semibold",
                      children: Q.running ? "Installing..." : "Start Smart Install"
                    }
                  ),
                  /* @__PURE__ */ e(
                    "button",
                    {
                      onClick: () => {
                        ot.current = !0, Ie("Cancel requested by user.");
                      },
                      disabled: !Q.running,
                      className: "px-3 py-2 rounded-lg border border-amber-500/30 bg-amber-500/20 text-amber-200 hover:bg-amber-500/30 disabled:opacity-50 text-xs font-semibold",
                      children: "Cancel"
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ r("div", { className: "grid grid-cols-1 md:grid-cols-5 gap-3", children: [
                /* @__PURE__ */ e(Ve, { title: "Selected", value: String(Q.items.filter((n) => n.selected).length) }),
                /* @__PURE__ */ e(Ve, { title: "Downloaded", value: String(Q.items.filter((n) => n.status === "done").length) }),
                /* @__PURE__ */ e(Ve, { title: "Failed", value: String(Q.items.filter((n) => n.status === "failed").length) }),
                /* @__PURE__ */ e(Ve, { title: "Skipped", value: String(Q.items.filter((n) => n.status === "skipped").length) }),
                /* @__PURE__ */ e(Ve, { title: "Remaining", value: String(Q.remaining) })
              ] }),
              /* @__PURE__ */ r("div", { className: "space-y-1", children: [
                /* @__PURE__ */ r("div", { className: "flex items-center justify-between text-xs text-gray-300", children: [
                  /* @__PURE__ */ e("span", { children: "Progress" }),
                  /* @__PURE__ */ r("span", { children: [
                    Math.min(100, Math.round((Q.completed || 0) / Math.max(1, Q.total) * 100)),
                    "%"
                  ] })
                ] }),
                /* @__PURE__ */ e("div", { className: "h-2 rounded-full bg-white/10 overflow-hidden", children: /* @__PURE__ */ e(
                  "div",
                  {
                    className: "h-full bg-gradient-to-r from-blue-500 to-cyan-400 transition-all",
                    style: { width: `${Math.min(100, Math.round((Q.completed || 0) / Math.max(1, Q.total) * 100))}%` }
                  }
                ) }),
                /* @__PURE__ */ r("div", { className: "text-[11px] text-gray-400", children: [
                  "chunk: ",
                  Q.currentChunk,
                  "/",
                  Q.totalChunks || 0
                ] })
              ] })
            ] }),
            /* @__PURE__ */ r("div", { className: "grid grid-cols-1 xl:grid-cols-2 gap-4", children: [
              /* @__PURE__ */ r("div", { className: "rounded-2xl border border-white/10 bg-black/25 p-3", children: [
                /* @__PURE__ */ e("div", { className: "text-xs text-gray-300 mb-2", children: "Install Queue Plan" }),
                /* @__PURE__ */ e("div", { className: "max-h-80 overflow-auto custom-scrollbar space-y-1", children: Q.items.map((n) => /* @__PURE__ */ r("label", { className: "flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-black/30 px-2 py-1.5 text-xs", children: [
                  /* @__PURE__ */ r("span", { className: "inline-flex items-center gap-2 min-w-0", children: [
                    /* @__PURE__ */ e(
                      "input",
                      {
                        type: "checkbox",
                        checked: n.selected,
                        disabled: Q.running,
                        onChange: (p) => {
                          const b = p.target.checked;
                          Ee((f) => f && {
                            ...f,
                            items: f.items.map((w) => w.key === n.key ? { ...w, selected: b } : w)
                          });
                        },
                        className: "rounded border-white/30 bg-black/50"
                      }
                    ),
                    /* @__PURE__ */ e("span", { className: "truncate text-gray-200", title: n.title, children: n.title })
                  ] }),
                  /* @__PURE__ */ e("span", { className: `text-[11px] font-mono ${n.status === "done" ? "text-green-300" : n.status === "failed" ? "text-red-300" : n.status === "skipped" ? "text-amber-300" : n.status === "queued" ? "text-blue-300" : "text-gray-400"}`, children: n.status })
                ] }, `install-item-${n.key}`)) })
              ] }),
              /* @__PURE__ */ r("div", { className: "rounded-2xl border border-white/10 bg-black/25 p-3", children: [
                /* @__PURE__ */ e("div", { className: "text-xs text-gray-300 mb-2", children: "Live Install Logs" }),
                /* @__PURE__ */ e("pre", { className: "h-80 overflow-auto text-[11px] text-gray-300 font-mono whitespace-pre-wrap rounded-lg border border-white/10 bg-black/40 p-2", children: (Q.logs || []).join(`
`) || "(no logs yet)" })
              ] })
            ] })
          ] })
        ] }),
        c === "diagnostics" && /* @__PURE__ */ r("div", { className: "flex-1 overflow-y-auto p-6 custom-scrollbar space-y-4 text-sm", children: [
          W && /* @__PURE__ */ e("div", { className: "text-gray-400", children: "Running diagnostics..." }),
          g && /* @__PURE__ */ r(qe, { children: [
            /* @__PURE__ */ r("div", { className: "rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-black/40 p-4", children: [
              /* @__PURE__ */ e("div", { className: "font-semibold text-white mb-3", children: "Runtime Health" }),
              /* @__PURE__ */ r("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-gray-300", children: [
                /* @__PURE__ */ r("div", { children: [
                  "Backend: ",
                  /* @__PURE__ */ e("span", { className: g.backendUp ? "text-green-400" : "text-red-400", children: g.backendUp ? "up" : "down" })
                ] }),
                /* @__PURE__ */ r("div", { children: [
                  "Manager route: ",
                  /* @__PURE__ */ e("span", { className: g.managerRoutesReachable ? "text-green-400" : "text-amber-400", children: g.managerRoutesReachable ? g.managerEndpoint : "not reachable" })
                ] }),
                /* @__PURE__ */ r("div", { children: [
                  "Manager version: ",
                  /* @__PURE__ */ e("span", { className: g.managerVersion ? "text-green-400" : "text-amber-400", children: g.managerVersion || "unknown" })
                ] }),
                /* @__PURE__ */ r("div", { children: [
                  "Python venv: ",
                  /* @__PURE__ */ e("span", { className: g.venvFound ? "text-green-400" : "text-amber-400", children: g.venvFound ? "found" : "missing" })
                ] }),
                /* @__PURE__ */ r("div", { children: [
                  "Manager backend: ",
                  /* @__PURE__ */ e("span", { className: g.managerRoutesReachable ? "text-green-400" : "text-amber-400", children: g.managerRoutesReachable ? "active" : "not detected" })
                ] }),
                /* @__PURE__ */ r("div", { children: [
                  "Manager package/import check: ",
                  /* @__PURE__ */ e("span", { className: g.managerImportRuntimeOk ? "text-green-400" : "text-amber-400", children: g.managerImportRuntimeOk ? "ok" : g.diagnosticsMode === "fast" ? "deferred (fast mode)" : "failed" })
                ] }),
                /* @__PURE__ */ r("div", { children: [
                  "pip check: ",
                  /* @__PURE__ */ e("span", { className: g.pipCheckPassed ? "text-green-400" : "text-amber-400", children: g.pipCheckPassed ? "clean" : "issues detected" })
                ] }),
                /* @__PURE__ */ r("div", { children: [
                  "Hardware profile: ",
                  /* @__PURE__ */ e("span", { className: "text-white", children: g.hardwareProfile || "unknown" })
                ] }),
                /* @__PURE__ */ r("div", { children: [
                  "Torch runtime: ",
                  /* @__PURE__ */ e("span", { className: "text-white", children: ((or = g.torchRuntime) == null ? void 0 : or.torchVersion) || "not detected" })
                ] }),
                /* @__PURE__ */ r("div", { children: [
                  "CUDA/MPS: ",
                  /* @__PURE__ */ e("span", { className: "text-white", children: (sr = g.torchRuntime) != null && sr.cudaAvailable ? `CUDA ${g.torchRuntime.cudaVersion || ""}` : (nr = g.torchRuntime) != null && nr.mpsAvailable ? "MPS" : "CPU" })
                ] }),
                /* @__PURE__ */ r("div", { children: [
                  "object_info node count: ",
                  /* @__PURE__ */ e("span", { className: "text-white", children: g.nodeCount })
                ] }),
                /* @__PURE__ */ r("div", { children: [
                  "KSampler seed mode metadata: ",
                  /* @__PURE__ */ e("span", { className: g.kSamplerHasSeedControl ? "text-green-400" : "text-amber-400", children: g.kSamplerHasSeedControl ? "present" : "missing" })
                ] })
              ] })
            ] }),
            /* @__PURE__ */ r("div", { className: "rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-black/40 p-4", children: [
              /* @__PURE__ */ e("div", { className: "font-semibold text-white mb-2", children: "Dependency and Compatibility Signals" }),
              /* @__PURE__ */ r("div", { className: "flex flex-wrap gap-2 text-xs", children: [
                /* @__PURE__ */ r("span", { className: `px-2 py-1 rounded-md border ${g.sslIssue ? "border-amber-500/20 bg-amber-500/10 text-amber-300" : "border-green-500/20 bg-green-500/10 text-green-300"}`, children: [
                  "SSL checks: ",
                  g.sslIssue ? "issues detected" : "clean"
                ] }),
                /* @__PURE__ */ r("span", { className: `px-2 py-1 rounded-md border ${g.pipIssue ? "border-amber-500/20 bg-amber-500/10 text-amber-300" : "border-green-500/20 bg-green-500/10 text-green-300"}`, children: [
                  "pip install health: ",
                  g.pipIssue ? "issues detected" : "clean"
                ] })
              ] })
            ] }),
            /* @__PURE__ */ r("div", { className: "rounded-2xl border border-white/10 bg-black/25 p-4", children: [
              /* @__PURE__ */ r("div", { className: "flex items-center justify-between gap-2 mb-2", children: [
                /* @__PURE__ */ e("div", { className: "font-semibold text-white", children: "Live Backend Logs" }),
                /* @__PURE__ */ r("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ e(
                    "button",
                    {
                      onClick: () => Oe((n) => !n),
                      className: "px-2 py-1 rounded-md border border-white/20 bg-white/10 text-gray-200 hover:bg-white/20 text-xs",
                      children: Fe ? "Hide" : "Show"
                    }
                  ),
                  /* @__PURE__ */ e(
                    "button",
                    {
                      onClick: ft,
                      className: "px-2 py-1 rounded-md border border-white/20 bg-white/10 text-gray-200 hover:bg-white/20 text-xs",
                      children: Te ? "Loading..." : "Refresh Logs"
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ r("div", { className: "text-[11px] text-gray-400 mb-2", children: [
                "backend: ",
                j != null && j.backendUp ? "up" : "down",
                " • restart log: ",
                /* @__PURE__ */ e("span", { className: "font-mono", children: (j == null ? void 0 : j.restartLogPath) || "n/a" })
              ] }),
              Fe && /* @__PURE__ */ r("div", { className: "grid grid-cols-1 xl:grid-cols-2 gap-3", children: [
                /* @__PURE__ */ r("div", { children: [
                  /* @__PURE__ */ e("div", { className: "text-xs text-gray-300 mb-1", children: "ComfyUI Log Tail" }),
                  /* @__PURE__ */ e("pre", { className: "h-44 overflow-auto text-[11px] text-gray-300 font-mono whitespace-pre-wrap rounded-lg border border-white/10 bg-black/40 p-2", children: (j == null ? void 0 : j.comfyLogTail) || "(no log output yet)" })
                ] }),
                /* @__PURE__ */ r("div", { children: [
                  /* @__PURE__ */ e("div", { className: "text-xs text-gray-300 mb-1", children: "Restart Worker Log Tail" }),
                  /* @__PURE__ */ e("pre", { className: "h-44 overflow-auto text-[11px] text-gray-300 font-mono whitespace-pre-wrap rounded-lg border border-white/10 bg-black/40 p-2", children: (j == null ? void 0 : j.restartLogTail) || "(no restart log output yet)" })
                ] })
              ] })
            ] }),
            /* @__PURE__ */ r("div", { className: "rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-black/40 p-4", children: [
              /* @__PURE__ */ e("div", { className: "font-semibold text-white mb-2", children: "Root Cause Analysis" }),
              /* @__PURE__ */ e("div", { className: "space-y-3", children: (g.issues || []).length === 0 ? /* @__PURE__ */ r("div", { className: "flex items-center text-green-400 text-xs", children: [
                /* @__PURE__ */ e(Ht, { className: "w-4 h-4 mr-2" }),
                "No blocking issues detected."
              ] }) : (g.issues || []).map((n) => /* @__PURE__ */ r("div", { className: `rounded-xl border p-3 text-xs ${n.severity === "error" ? "border-red-500/20 bg-red-500/10 text-red-200" : n.severity === "warning" ? "border-amber-500/20 bg-amber-500/10 text-amber-200" : "border-blue-500/20 bg-blue-500/10 text-blue-200"}`, children: [
                /* @__PURE__ */ e("div", { className: "font-semibold", children: n.title }),
                /* @__PURE__ */ r("div", { className: "mt-1", children: [
                  /* @__PURE__ */ e("span", { className: "text-white/80", children: "Cause:" }),
                  " ",
                  n.cause
                ] }),
                /* @__PURE__ */ r("div", { className: "mt-1", children: [
                  /* @__PURE__ */ e("span", { className: "text-white/80", children: "Evidence:" }),
                  " ",
                  /* @__PURE__ */ e("span", { className: "font-mono break-words", children: n.evidence })
                ] }),
                /* @__PURE__ */ e("div", { className: "mt-2", children: /* @__PURE__ */ e("span", { className: "text-white/80", children: "Fix:" }) }),
                /* @__PURE__ */ e("pre", { className: "mt-1 whitespace-pre-wrap break-words rounded-lg bg-black/30 border border-white/10 p-2 font-mono text-[11px]", children: n.fix }),
                /* @__PURE__ */ r("div", { className: "mt-2 flex flex-wrap gap-2", children: [
                  /* @__PURE__ */ e(
                    "button",
                    {
                      onClick: () => ha(n.id),
                      disabled: ut === n.id,
                      className: "px-2 py-1 rounded-md border border-blue-500/30 bg-blue-500/20 text-blue-200 hover:bg-blue-500/30 disabled:opacity-50",
                      children: ut === n.id ? "Applying..." : "Apply Fix"
                    }
                  ),
                  /* @__PURE__ */ r(
                    "button",
                    {
                      onClick: () => pa(n.fix),
                      className: "px-2 py-1 rounded-md border border-white/20 bg-white/10 text-gray-200 hover:bg-white/20 inline-flex items-center gap-1",
                      children: [
                        /* @__PURE__ */ e(Ka, { className: "w-3 h-3" }),
                        "Copy Fix"
                      ]
                    }
                  ),
                  /* @__PURE__ */ e(
                    "button",
                    {
                      onClick: () => It((p) => p === n.id ? null : n.id),
                      className: "px-2 py-1 rounded-md border border-white/20 bg-white/10 text-gray-200 hover:bg-white/20",
                      children: gt === n.id ? "Hide Evidence" : "View Evidence"
                    }
                  )
                ] }),
                gt === n.id && /* @__PURE__ */ e("pre", { className: "mt-2 whitespace-pre-wrap break-words rounded-lg bg-black/40 border border-white/10 p-2 font-mono text-[11px] text-gray-200", children: n.evidence })
              ] }, n.id)) })
            ] }),
            /* @__PURE__ */ r("div", { className: "rounded-2xl border border-white/10 bg-black/25 p-4 space-y-3", children: [
              /* @__PURE__ */ r("div", { children: [
                /* @__PURE__ */ e("div", { className: "font-semibold text-white mb-2", children: "Manager Package Check" }),
                /* @__PURE__ */ e("div", { className: "text-xs text-gray-300 font-mono break-words", children: g.managerImportCheck })
              ] }),
              /* @__PURE__ */ r("div", { children: [
                /* @__PURE__ */ e("div", { className: "font-semibold text-white mb-2", children: "Manager Runtime Import Output" }),
                /* @__PURE__ */ e("div", { className: "text-xs text-gray-300 font-mono break-words", children: g.managerImportRuntimeOutput || "N/A" })
              ] }),
              /* @__PURE__ */ r("div", { children: [
                /* @__PURE__ */ e("div", { className: "font-semibold text-white mb-2", children: "pip Check Output" }),
                /* @__PURE__ */ e("pre", { className: "text-xs text-gray-300 font-mono whitespace-pre-wrap break-words", children: g.pipCheckOutput || "N/A" })
              ] }),
              /* @__PURE__ */ r("div", { children: [
                /* @__PURE__ */ e("div", { className: "font-semibold text-white mb-2", children: "Manager Endpoint Probes" }),
                /* @__PURE__ */ r("div", { className: "space-y-1 text-xs", children: [
                  (g.managerProbeResults || []).map((n) => /* @__PURE__ */ r("div", { className: "flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-black/30 px-2 py-1", children: [
                    /* @__PURE__ */ e("span", { className: "font-mono text-gray-300", children: n.endpoint }),
                    /* @__PURE__ */ e("span", { className: n.ok ? "text-green-400" : "text-amber-300", children: n.ok ? `ok (${n.status})` : n.error ? `error (${n.error})` : `status ${n.status ?? "n/a"}` })
                  ] }, n.endpoint)),
                  (g.managerProbeResults || []).length === 0 && /* @__PURE__ */ e("div", { className: "text-gray-500", children: "No probes collected." })
                ] })
              ] })
            ] })
          ] }),
          !W && !g && /* @__PURE__ */ e("div", { className: "text-gray-500 text-xs", children: "Diagnostics unavailable." })
        ] }),
        c === "activity" && /* @__PURE__ */ r("div", { className: "flex-1 overflow-y-auto p-6 custom-scrollbar space-y-4", children: [
          ue && /* @__PURE__ */ e("div", { className: "rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-200 px-4 py-3 text-xs", children: ue }),
          /* @__PURE__ */ r("div", { className: "grid grid-cols-1 md:grid-cols-4 gap-3", children: [
            /* @__PURE__ */ e(Ve, { title: "Queue Total", value: String(((lr = D == null ? void 0 : D.status) == null ? void 0 : lr.total_count) ?? 0) }),
            /* @__PURE__ */ e(Ve, { title: "Queue Done", value: String(((ir = D == null ? void 0 : D.status) == null ? void 0 : ir.done_count) ?? 0) }),
            /* @__PURE__ */ e(Ve, { title: "In Progress", value: String(((cr = D == null ? void 0 : D.status) == null ? void 0 : cr.in_progress_count) ?? 0) }),
            /* @__PURE__ */ e(Ve, { title: "Processor", value: (dr = D == null ? void 0 : D.status) != null && dr.is_processing ? "running" : "idle" })
          ] }),
          /* @__PURE__ */ e("div", { className: "text-xs text-gray-400", children: "Recent operations" }),
          ((D == null ? void 0 : D.history) || []).map((n) => {
            var w;
            if (n.error)
              return /* @__PURE__ */ r("div", { className: "rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 text-xs text-amber-200", children: [
                /* @__PURE__ */ e("div", { className: "font-mono", children: n.id }),
                /* @__PURE__ */ e("div", { className: "mt-1", children: n.error })
              ] }, n.id);
            const p = ks(n.data), b = ((w = n.data) == null ? void 0 : w.batch) || {}, f = Object.keys(b).filter((_) => _ !== "batch_id");
            return /* @__PURE__ */ r("div", { className: "rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-black/40 p-4", children: [
              /* @__PURE__ */ r("div", { className: "flex items-center justify-between gap-3 mb-3", children: [
                /* @__PURE__ */ r("div", { children: [
                  /* @__PURE__ */ e("div", { className: "text-xs text-gray-400 font-mono", children: n.id }),
                  /* @__PURE__ */ r("div", { className: "text-[11px] text-gray-500", children: [
                    "modes: ",
                    f.length ? f.join(", ") : "unknown"
                  ] })
                ] }),
                /* @__PURE__ */ e("div", { className: `px-2 py-1 rounded-md border text-xs ${p.hasErrors ? "border-amber-500/20 bg-amber-500/10 text-amber-300" : "border-green-500/20 bg-green-500/10 text-green-300"}`, children: p.hasErrors ? "with errors" : "ok" })
              ] }),
              /* @__PURE__ */ r("div", { className: "space-y-2 text-xs", children: [
                p.nodepackRows.map((_) => /* @__PURE__ */ r("div", { className: `rounded-lg border px-3 py-2 ${_.isError ? "border-amber-500/20 bg-amber-500/10 text-amber-200" : "border-green-500/20 bg-green-500/10 text-green-200"}`, children: [
                  /* @__PURE__ */ e("div", { className: "font-mono break-all", children: _.name }),
                  /* @__PURE__ */ e("div", { className: "mt-1 break-words", children: _.message })
                ] }, _.name)),
                p.modelRows.map((_) => /* @__PURE__ */ r("div", { className: `rounded-lg border px-3 py-2 ${_.isError ? "border-amber-500/20 bg-amber-500/10 text-amber-200" : "border-green-500/20 bg-green-500/10 text-green-200"}`, children: [
                  /* @__PURE__ */ e("div", { className: "font-mono break-all", children: _.name }),
                  /* @__PURE__ */ e("div", { className: "mt-1 break-words", children: _.message })
                ] }, _.name)),
                p.failed.length > 0 && /* @__PURE__ */ r("div", { className: "rounded-lg border border-amber-500/20 bg-amber-500/10 px-3 py-2 text-amber-200", children: [
                  /* @__PURE__ */ e("div", { className: "font-semibold", children: "failed:" }),
                  /* @__PURE__ */ e("div", { className: "font-mono break-words mt-1", children: JSON.stringify(p.failed) })
                ] }),
                p.nodepackRows.length === 0 && p.modelRows.length === 0 && p.failed.length === 0 && /* @__PURE__ */ e("div", { className: "text-gray-500", children: "No detailed logs captured for this operation." })
              ] })
            ] }, n.id);
          }),
          ((D == null ? void 0 : D.history) || []).length === 0 && /* @__PURE__ */ e("div", { className: "rounded-2xl border border-white/10 bg-black/25 p-8 text-center text-sm text-gray-500", children: "No install/update history yet. Trigger an action from Node Packs to see full operation logs." })
        ] }),
        c === "recovery" && /* @__PURE__ */ r("div", { className: "flex-1 overflow-y-auto p-6 custom-scrollbar space-y-4", children: [
          A && /* @__PURE__ */ e("div", { className: "rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-200 px-4 py-3 text-xs", children: A }),
          /* @__PURE__ */ e("div", { className: "rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-black/40 p-4", children: /* @__PURE__ */ r("div", { className: "flex items-center justify-between gap-3", children: [
            /* @__PURE__ */ r("div", { children: [
              /* @__PURE__ */ e("div", { className: "font-semibold text-white", children: "Recovery Time Machine" }),
              /* @__PURE__ */ e("div", { className: "text-xs text-gray-400 mt-1", children: "Automatic snapshot is taken before node pack mutations. Use restore points to roll back." })
            ] }),
            /* @__PURE__ */ e(
              "button",
              {
                onClick: () => $t("save"),
                disabled: u === "save:",
                className: "px-3 py-2 rounded-lg text-xs font-semibold bg-blue-500/20 border border-blue-500/30 text-blue-300 hover:bg-blue-500/30 disabled:opacity-50",
                children: /* @__PURE__ */ r("span", { className: "inline-flex items-center gap-1", children: [
                  /* @__PURE__ */ e(Dr, { className: "w-3.5 h-3.5" }),
                  u === "save:" ? "Saving..." : "Create Snapshot"
                ] })
              }
            )
          ] }) }),
          /* @__PURE__ */ r("div", { className: "text-xs text-gray-400", children: [
            ((X == null ? void 0 : X.items) || []).length,
            " restore points"
          ] }),
          ((X == null ? void 0 : X.items) || []).map((n) => {
            const p = `restore:${n}`, b = `remove:${n}`;
            return /* @__PURE__ */ r("div", { className: "rounded-xl border border-white/10 bg-black/30 p-3 flex items-center justify-between gap-3", children: [
              /* @__PURE__ */ r("div", { className: "min-w-0", children: [
                /* @__PURE__ */ e("div", { className: "text-sm text-white font-semibold truncate", children: n }),
                /* @__PURE__ */ e("div", { className: "text-[11px] text-gray-400", children: "Snapshot restore point" })
              ] }),
              /* @__PURE__ */ r("div", { className: "flex items-center gap-2 shrink-0", children: [
                /* @__PURE__ */ r(
                  "button",
                  {
                    onClick: () => $t("restore", n),
                    disabled: u === p,
                    className: "px-2.5 py-1.5 rounded-md border border-green-500/30 bg-green-500/15 text-green-300 hover:bg-green-500/25 text-xs disabled:opacity-50 inline-flex items-center gap-1",
                    children: [
                      /* @__PURE__ */ e(Ha, { className: "w-3 h-3" }),
                      u === p ? "Restoring..." : "Restore"
                    ]
                  }
                ),
                /* @__PURE__ */ e(
                  "button",
                  {
                    onClick: () => $t("remove", n),
                    disabled: u === b,
                    className: "px-2.5 py-1.5 rounded-md border border-white/20 bg-white/10 text-gray-200 hover:bg-white/20 text-xs disabled:opacity-50",
                    children: u === b ? "Removing..." : "Remove"
                  }
                )
              ] })
            ] }, n);
          }),
          ((X == null ? void 0 : X.items) || []).length === 0 && /* @__PURE__ */ e("div", { className: "rounded-2xl border border-white/10 bg-black/25 p-8 text-center text-sm text-gray-500", children: "No snapshots found. Snapshots are created automatically before install/update operations." })
        ] })
      ] })
    ] })
  ] }) });
}
function Ve({ title: t, value: a }) {
  return /* @__PURE__ */ r("div", { className: "rounded-xl border border-white/10 bg-black/30 px-4 py-3", children: [
    /* @__PURE__ */ e("div", { className: "text-[11px] text-gray-400 uppercase tracking-wide", children: t }),
    /* @__PURE__ */ e("div", { className: "text-lg font-semibold text-white mt-1", children: a })
  ] });
}
function tt({
  active: t,
  onClick: a,
  icon: o,
  label: s
}) {
  return /* @__PURE__ */ r(
    "button",
    {
      onClick: a,
      className: `w-full flex items-center gap-3 px-4 py-3 rounded-xl border text-sm font-semibold transition-all ${t ? "bg-blue-500/15 border-blue-500/30 text-blue-300 shadow-[0_0_20px_rgba(59,130,246,0.15)]" : "bg-white/0 border-transparent text-gray-400 hover:text-white hover:bg-white/5 hover:border-white/10"}`,
      children: [
        o,
        /* @__PURE__ */ e("span", { children: s })
      ]
    }
  );
}
const Ss = {
  "Modusnap.ModelsRoot": "modelsRoot",
  "Modusnap.ShowTelemetryOverlay": "showTelemetryOverlay",
  "Modusnap.TelemetryShowCpu": "telemetryShowCpu",
  "Modusnap.TelemetryShowMemory": "telemetryShowMemory",
  "Modusnap.TelemetryShowDisk": "telemetryShowDisk",
  "Modusnap.TelemetryShowGpu": "telemetryShowGpu",
  "Modusnap.TelemetryShowTemperature": "telemetryShowTemperature",
  "Modusnap.AllowExplicitContent": "allowExplicitContent"
};
class _s {
  constructor() {
    this.snapshot = {}, this.comfySettings = {}, this.watchers = /* @__PURE__ */ new Map();
  }
  emit(a) {
    const o = this.watchers.get(a);
    if (!o) return;
    const s = this.snapshot[a];
    for (const i of o) i(s);
  }
  setLocal(a, o) {
    this.snapshot[a] = o, this.emit(a);
  }
  async hydrate(a) {
    if (!(a != null && a.force) && Object.keys(this.snapshot).length > 0)
      return this.snapshot;
    const [o, s] = await Promise.all([
      fetch("/api/settings", { cache: "no-store" }).then((l) => l.json().catch(() => ({}))).catch(() => ({})),
      fetch("/api/backend/comfy-settings", { cache: "no-store" }).then((l) => l.json().catch(() => ({}))).catch(() => ({}))
    ]), i = {};
    if (o != null && o.ok && (o != null && o.settings)) {
      const l = o.settings;
      i["Modusnap.ModelsRoot"] = typeof l.modelsRoot == "string" ? l.modelsRoot : "", i["Modusnap.ShowTelemetryOverlay"] = !!l.showTelemetryOverlay, i["Modusnap.TelemetryShowCpu"] = !!l.telemetryShowCpu, i["Modusnap.TelemetryShowMemory"] = !!l.telemetryShowMemory, i["Modusnap.TelemetryShowDisk"] = !!l.telemetryShowDisk, i["Modusnap.TelemetryShowGpu"] = !!l.telemetryShowGpu, i["Modusnap.TelemetryShowTemperature"] = !!l.telemetryShowTemperature, i["Modusnap.AllowExplicitContent"] = !!l.allowExplicitContent;
    }
    if (s != null && s.ok && (s != null && s.settings) && typeof s.settings == "object") {
      const l = s.settings;
      this.comfySettings = { ...l };
      for (const [c, h] of Object.entries(l))
        c.startsWith("Comfy.") && (i[c] = h);
    }
    this.snapshot = i;
    for (const l of Object.keys(this.watchers)) this.emit(l);
    return this.snapshot;
  }
  getSetting(a) {
    return this.snapshot[a];
  }
  async setSetting(a, o) {
    if (a.startsWith("Comfy.")) {
      this.comfySettings[a] = o;
      const h = { ...this.comfySettings, [a]: o }, d = await fetch("/api/backend/comfy-settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(h)
      }), m = await d.json().catch(() => ({}));
      if (!d.ok || !(m != null && m.ok))
        throw new Error((m == null ? void 0 : m.error) || "Failed to persist Comfy setting");
      return this.setLocal(a, o), o;
    }
    const s = Ss[a];
    if (!s)
      return this.setLocal(a, o), o;
    const i = { [s]: o }, l = await fetch("/api/settings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ settings: i })
    }), c = await l.json().catch(() => ({}));
    if (!l.ok || !(c != null && c.ok))
      throw new Error((c == null ? void 0 : c.error) || "Failed to persist Modusnap setting");
    return this.setLocal(a, o), o;
  }
  watchSetting(a, o) {
    const s = this.watchers.get(a) || /* @__PURE__ */ new Set();
    return s.add(o), this.watchers.set(a, s), o(this.snapshot[a]), () => {
      const i = this.watchers.get(a);
      i && (i.delete(o), i.size === 0 && this.watchers.delete(a));
    };
  }
}
const Nt = new _s(), Kt = {
  hydrate: (t) => Nt.hydrate(t),
  getSetting: (t) => Nt.getSetting(t),
  setSetting: (t, a) => Nt.setSetting(t, a),
  watchSetting: (t, a) => Nt.watchSetting(t, a)
};
function Ms(t, a) {
  const o = a == null ? void 0 : a[t];
  if (o) {
    const i = Array.isArray(o.category) ? o.category : [];
    return {
      group: i[0] || "Comfy",
      label: o.name || i.slice(1).join(" / ") || t
    };
  }
  const s = t.split(".");
  return s.length >= 3 && s[0] === "Comfy" ? {
    group: s[1] || "Comfy",
    label: s.slice(2).join(" / ")
  } : s.length === 2 ? {
    group: s[0] || "misc",
    label: s[1] || t
  } : s.length > 2 ? {
    group: s[0] || "misc",
    label: s.slice(1).join(" / ")
  } : { group: "misc", label: t };
}
function Ps(t, a = "", o) {
  if (!t || typeof t != "object") return [];
  const s = [], i = (l, c) => {
    if (!(!l || typeof l != "object"))
      for (const [h, d] of Object.entries(l)) {
        const m = c ? `${c}.${h}` : h, k = Ms(m, o);
        d === null ? s.push({ key: m, group: k.group, label: k.label, value: null, kind: "null" }) : typeof d == "string" ? s.push({ key: m, group: k.group, label: k.label, value: d, kind: "string" }) : typeof d == "number" ? s.push({ key: m, group: k.group, label: k.label, value: d, kind: "number" }) : typeof d == "boolean" ? s.push({ key: m, group: k.group, label: k.label, value: d, kind: "boolean" }) : Array.isArray(d) ? s.push({ key: m, group: k.group, label: k.label, value: d, kind: "json" }) : typeof d == "object" ? i(d, m) : s.push({ key: m, group: k.group, label: k.label, value: d, kind: "json" });
      }
  };
  return i(t, a), s;
}
function As(t) {
  return Array.isArray(t) ? t.map((o) => {
    if (o && typeof o == "object") {
      const s = o, i = s.value, l = s.text;
      if (typeof i == "string" || typeof i == "number" || typeof i == "boolean")
        return {
          label: typeof l == "string" && l.trim().length > 0 ? l : String(i),
          value: i
        };
    }
    return typeof o == "string" || typeof o == "number" || typeof o == "boolean" ? { label: String(o), value: o } : null;
  }).filter((o) => !!o) : [];
}
function cn({ onClose: t, settings: a, onUpdateSetting: o }) {
  const [s, i] = x("user"), [l, c] = x(null), [h, d] = x([]), [m, k] = x(null), [M, g] = x(!1), [L, N] = x(null), [O, E] = x(!1), [P, V] = x(!1), [J, D] = x(a.modelsRoot || ""), [se, X] = x(a.huggingFaceToken || ""), [le, y] = x(a.civitaiApiKey || ""), [B, ne] = x(a.modusnapUsername || ""), [ce, ue] = x(a.modusnapPassword || ""), [U, A] = x(a.comfyuiUsername || ""), [K, W] = x(a.comfyuiPassword || ""), [ae, Ce] = x({}), [ie, S] = x({}), [oe, Le] = x({}), [Re, ge] = x(""), [de, pe] = x("all"), [Be, v] = x(!1), H = async () => {
    try {
      const u = await fetch("/api/engine/keys", { cache: "no-store" }), C = await u.json().catch(() => ({}));
      u.ok && (C != null && C.ok) && (d(Array.isArray(C.keys) ? C.keys : []), N(null));
    } catch {
      N("Unable to load API keys.");
    }
  }, z = async () => {
    v(!0);
    try {
      const u = await fetch("/api/backend/comfy-settings", { cache: "no-store" }), C = await u.json().catch(() => ({}));
      u.ok && (C != null && C.ok) && C.settings && typeof C.settings == "object" ? (S(C.settings), C != null && C.catalog && typeof C.catalog == "object" && Le(C.catalog), N(null), await Kt.hydrate({ force: !0 })) : N((C == null ? void 0 : C.error) || `Comfy settings request failed (${u.status})`);
    } catch (u) {
      N((u == null ? void 0 : u.message) || "Unable to load Comfy settings from backend.");
    } finally {
      v(!1), window.dispatchEvent(new CustomEvent("comfy-settings-updated"));
    }
  };
  we(() => {
    H(), z(), fetch("/api/backend/system-stats", { cache: "no-store" }).then((u) => u.json()).then((u) => c((u == null ? void 0 : u.data) || u)).catch(() => {
    });
  }, []), we(() => {
    D(a.modelsRoot || ""), X(a.huggingFaceToken || ""), y(a.civitaiApiKey || ""), ne(a.modusnapUsername || ""), ue(a.modusnapPassword || ""), A(a.comfyuiUsername || ""), W(a.comfyuiPassword || "");
  }, [a.modelsRoot, a.huggingFaceToken, a.civitaiApiKey, a.modusnapUsername, a.modusnapPassword, a.comfyuiUsername, a.comfyuiPassword]);
  const Z = async () => {
    try {
      const u = await fetch("/api/settings", { cache: "no-store" }), C = await u.json().catch(() => ({}));
      if (u.ok && (C != null && C.ok) && C.settings) {
        const j = C.settings;
        typeof j.modelsRoot == "string" && (D(j.modelsRoot), o("modelsRoot", j.modelsRoot)), typeof j.showTelemetryOverlay == "boolean" && o("showTelemetryOverlay", j.showTelemetryOverlay), typeof j.telemetryShowCpu == "boolean" && o("telemetryShowCpu", j.telemetryShowCpu), typeof j.telemetryShowMemory == "boolean" && o("telemetryShowMemory", j.telemetryShowMemory), typeof j.telemetryShowDisk == "boolean" && o("telemetryShowDisk", j.telemetryShowDisk), typeof j.telemetryShowGpu == "boolean" && o("telemetryShowGpu", j.telemetryShowGpu), typeof j.telemetryShowTemperature == "boolean" && o("telemetryShowTemperature", j.telemetryShowTemperature), typeof j.allowExplicitContent == "boolean" && o("allowExplicitContent", j.allowExplicitContent), ne(String(j.modusnapUsername || "")), A(String(j.comfyuiUsername || "")), Ce({
          modelsRootExists: !!j.modelsRootExists,
          huggingFaceTokenMasked: String(j.huggingFaceTokenMasked || ""),
          civitaiApiKeyMasked: String(j.civitaiApiKeyMasked || ""),
          modusnapPasswordMasked: String(j.modusnapPasswordMasked || ""),
          comfyuiPasswordMasked: String(j.comfyuiPasswordMasked || "")
        });
      }
    } catch {
      N("Unable to load backend settings.");
    }
  };
  we(() => {
    Z();
  }, []), we(() => {
    s === "comfy" && (Object.keys(ie).length > 0 || z());
  }, [s, ie]);
  const q = async () => {
    var u, C, j, ee, Te, Me, Fe, Oe, xe, $e, Ke, be;
    E(!0);
    try {
      const Ge = await fetch("/api/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          settings: {
            modelsRoot: J,
            huggingFaceToken: se,
            civitaiApiKey: le,
            modusnapUsername: B,
            modusnapPassword: ce,
            comfyuiUsername: U,
            comfyuiPassword: K,
            showTelemetryOverlay: a.showTelemetryOverlay,
            telemetryShowCpu: a.telemetryShowCpu,
            telemetryShowMemory: a.telemetryShowMemory,
            telemetryShowDisk: a.telemetryShowDisk,
            telemetryShowGpu: a.telemetryShowGpu,
            telemetryShowTemperature: a.telemetryShowTemperature,
            allowExplicitContent: a.allowExplicitContent
          }
        })
      }), G = await Ge.json().catch(() => ({}));
      if (!Ge.ok || !(G != null && G.ok)) {
        N((G == null ? void 0 : G.error) || "Failed to save settings.");
        return;
      }
      o("modelsRoot", J), o("huggingFaceToken", se), o("civitaiApiKey", le), o("modusnapUsername", B), o("modusnapPassword", ce), o("comfyuiUsername", U), o("comfyuiPassword", K), typeof ((u = G == null ? void 0 : G.settings) == null ? void 0 : u.showTelemetryOverlay) == "boolean" && o("showTelemetryOverlay", G.settings.showTelemetryOverlay), typeof ((C = G == null ? void 0 : G.settings) == null ? void 0 : C.telemetryShowCpu) == "boolean" && o("telemetryShowCpu", G.settings.telemetryShowCpu), typeof ((j = G == null ? void 0 : G.settings) == null ? void 0 : j.telemetryShowMemory) == "boolean" && o("telemetryShowMemory", G.settings.telemetryShowMemory), typeof ((ee = G == null ? void 0 : G.settings) == null ? void 0 : ee.telemetryShowDisk) == "boolean" && o("telemetryShowDisk", G.settings.telemetryShowDisk), typeof ((Te = G == null ? void 0 : G.settings) == null ? void 0 : Te.telemetryShowGpu) == "boolean" && o("telemetryShowGpu", G.settings.telemetryShowGpu), typeof ((Me = G == null ? void 0 : G.settings) == null ? void 0 : Me.telemetryShowTemperature) == "boolean" && o("telemetryShowTemperature", G.settings.telemetryShowTemperature), typeof ((Fe = G == null ? void 0 : G.settings) == null ? void 0 : Fe.allowExplicitContent) == "boolean" && o("allowExplicitContent", G.settings.allowExplicitContent), Ce({
        modelsRootExists: !!((Oe = G == null ? void 0 : G.settings) != null && Oe.modelsRootExists),
        huggingFaceTokenMasked: String(((xe = G == null ? void 0 : G.settings) == null ? void 0 : xe.huggingFaceTokenMasked) || ""),
        civitaiApiKeyMasked: String((($e = G == null ? void 0 : G.settings) == null ? void 0 : $e.civitaiApiKeyMasked) || ""),
        modusnapPasswordMasked: String(((Ke = G == null ? void 0 : G.settings) == null ? void 0 : Ke.modusnapPasswordMasked) || ""),
        comfyuiPasswordMasked: String(((be = G == null ? void 0 : G.settings) == null ? void 0 : be.comfyuiPasswordMasked) || "")
      }), await Kt.hydrate({ force: !0 }), window.dispatchEvent(new CustomEvent("modusnap-settings-updated")), N("Settings saved.");
    } finally {
      E(!1);
    }
  }, me = async () => {
    V(!0);
    try {
      const u = await fetch("/api/backend/comfy-settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(ie)
      }), C = await u.json().catch(() => ({}));
      if (!u.ok || !(C != null && C.ok)) {
        N((C == null ? void 0 : C.error) || "Failed to save ComfyUI settings");
        return;
      }
      await Kt.hydrate({ force: !0 }), await z(), N("ComfyUI settings saved."), window.dispatchEvent(new CustomEvent("comfy-settings-updated"));
    } finally {
      V(!1);
    }
  }, Se = async () => {
    g(!0);
    try {
      const u = await fetch("/api/engine/keys", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "create", label: "ComfyUI Custom Manager" })
      }), C = await u.json().catch(() => ({}));
      if (!u.ok || !(C != null && C.ok)) {
        N((C == null ? void 0 : C.error) || "Failed to create API key.");
        return;
      }
      k(C.apiKey || null), N(null), await H();
    } finally {
      g(!1);
    }
  }, fe = async (u) => {
    try {
      await navigator.clipboard.writeText(u), N("Copied to clipboard.");
    } catch {
      N("Copy failed. Please copy manually.");
    }
  }, Ae = (u) => {
    const C = process.env.NEXT_PUBLIC_CORE_APP_URL || "http://localhost:3000", j = u === "comfy" ? `${C}/login?provider=comfyui` : `${C}/login?provider=modusnap`;
    window.open(j, "_blank", "noopener,noreferrer");
  }, ve = Pe(() => Ps(ie, "", oe), [ie, oe]), _e = Pe(() => ["all", ...Array.from(new Set(ve.map((C) => C.group))).sort((C, j) => C.localeCompare(j))], [ve]), ht = Pe(() => {
    const u = Re.trim().toLowerCase();
    return ve.filter((C) => de !== "all" && C.group !== de ? !1 : u ? C.key.toLowerCase().includes(u) || String(C.value ?? "").toLowerCase().includes(u) : !0);
  }, [ve, de, Re]), Q = (u, C) => {
    S((j) => {
      const ee = structuredClone(j || {});
      if (Object.prototype.hasOwnProperty.call(ee, u))
        return ee[u] = C, ee;
      const Te = u.split(".");
      let Me = ee;
      for (let Oe = 0; Oe < Te.length - 1; Oe++) {
        const xe = Te[Oe];
        xe && ((typeof Me[xe] != "object" || Me[xe] === null) && (Me[xe] = {}), Me = Me[xe]);
      }
      const Fe = Te[Te.length - 1];
      return Fe && (Me[Fe] = C), ee;
    });
  }, Ee = (u, C) => {
    try {
      const j = JSON.parse(C);
      Q(u, j), N(null);
    } catch {
      N(`Invalid JSON for ${u}`);
    }
  }, ot = (u, C, j) => {
    if ((j == null ? void 0 : j.type) === "boolean" || C === "boolean") return u === "true";
    if ((j == null ? void 0 : j.type) === "number" || C === "number") {
      const ee = Number(u);
      return Number.isNaN(ee) ? 0 : ee;
    }
    return u;
  }, Ze = () => /* @__PURE__ */ r("div", { className: "space-y-5", children: [
    /* @__PURE__ */ r("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ r("div", { children: [
        /* @__PURE__ */ e("div", { className: "text-sm font-semibold text-gray-200", children: "ComfyUI Login" }),
        /* @__PURE__ */ e("div", { className: "text-xs text-gray-500", children: "Use browser sign-in flow from Modusnap app auth." })
      ] }),
      /* @__PURE__ */ r("button", { onClick: () => Ae("comfy"), className: "px-3 py-1.5 rounded-lg border border-blue-500/30 bg-blue-500/15 text-blue-200 text-xs inline-flex items-center gap-1", children: [
        /* @__PURE__ */ e(ur, { className: "w-3.5 h-3.5" }),
        " Open ComfyUI Sign In"
      ] })
    ] }),
    /* @__PURE__ */ r("div", { className: "grid grid-cols-[220px_1fr] gap-4 h-[62vh] min-h-[460px] max-h-[700px] overflow-hidden", children: [
      /* @__PURE__ */ r("div", { className: "rounded-xl border border-white/10 bg-black/30 p-3 space-y-3 overflow-hidden flex flex-col", children: [
        /* @__PURE__ */ r("div", { className: "relative", children: [
          /* @__PURE__ */ e(lt, { className: "w-4 h-4 absolute text-gray-500 left-3 top-1/2 -translate-y-1/2" }),
          /* @__PURE__ */ e("input", { value: Re, onChange: (u) => ge(u.target.value), placeholder: "Search settings...", className: "w-full bg-black/50 border border-white/10 rounded-lg py-2 pl-9 pr-2 text-sm text-gray-200" })
        ] }),
        /* @__PURE__ */ e("div", { className: "flex-1 overflow-y-auto custom-scrollbar space-y-1 min-h-0", children: _e.map((u) => /* @__PURE__ */ e("button", { onClick: () => pe(u), className: `w-full text-left px-2 py-1.5 rounded text-sm ${de === u ? "bg-white/10 text-white" : "text-gray-400 hover:bg-white/5 hover:text-white"}`, children: u === "all" ? "All" : u }, u)) }),
        /* @__PURE__ */ r(
          "button",
          {
            onClick: async () => {
              await z(), window.dispatchEvent(new CustomEvent("modusnap-refresh-backend-caches"));
            },
            className: "w-full px-2 py-1.5 rounded-md border border-white/10 bg-white/5 text-gray-300 hover:bg-white/10 text-xs inline-flex items-center justify-center gap-1",
            children: [
              /* @__PURE__ */ e(br, { className: "w-3 h-3" }),
              " Refresh from Backend"
            ]
          }
        )
      ] }),
      /* @__PURE__ */ r("div", { className: "rounded-xl border border-white/10 bg-black/25 p-3 overflow-y-auto custom-scrollbar space-y-2 h-full min-h-0", children: [
        Be ? /* @__PURE__ */ e("div", { className: "text-sm text-gray-500", children: "Loading ComfyUI settings from backend..." }) : ht.length === 0 ? /* @__PURE__ */ e("div", { className: "text-sm text-gray-500", children: "No ComfyUI settings found from backend." }) : ht.map((u) => {
          const C = oe[u.key], j = As(C == null ? void 0 : C.options);
          return /* @__PURE__ */ r("div", { className: "rounded-lg border border-white/10 bg-black/30 p-2", children: [
            /* @__PURE__ */ e("div", { className: "text-xs text-gray-100 mb-1", children: u.label }),
            /* @__PURE__ */ e("div", { className: "text-[11px] text-gray-500 mb-1", children: u.key }),
            j.length > 0 ? /* @__PURE__ */ e(
              "select",
              {
                value: u.value === null ? "" : String(u.value),
                onChange: (ee) => Q(u.key, ot(ee.target.value, u.kind, C)),
                className: "w-full bg-black/50 border border-white/10 rounded-md px-2 py-1 text-sm text-gray-200",
                children: j.map((ee) => /* @__PURE__ */ e("option", { value: String(ee.value), children: ee.label }, `${u.key}-${String(ee.value)}`))
              }
            ) : u.kind === "boolean" ? /* @__PURE__ */ r("label", { className: "flex items-center justify-between text-sm text-gray-200", children: [
              /* @__PURE__ */ e("span", { children: u.value ? "Enabled" : "Disabled" }),
              /* @__PURE__ */ e("input", { type: "checkbox", checked: !!u.value, onChange: (ee) => Q(u.key, ee.target.checked) })
            ] }) : u.kind === "number" ? /* @__PURE__ */ e("input", { type: "number", value: Number(u.value), onChange: (ee) => Q(u.key, Number(ee.target.value)), className: "w-full bg-black/50 border border-white/10 rounded-md px-2 py-1 text-sm text-gray-200" }) : u.kind === "json" ? /* @__PURE__ */ e(
              "textarea",
              {
                value: JSON.stringify(u.value, null, 2),
                onChange: (ee) => Ee(u.key, ee.target.value),
                className: "w-full min-h-[94px] bg-black/50 border border-white/10 rounded-md px-2 py-1 text-xs text-gray-200 font-mono"
              }
            ) : /* @__PURE__ */ e("input", { type: "text", value: u.value === null ? "" : String(u.value), onChange: (ee) => Q(u.key, ee.target.value), className: "w-full bg-black/50 border border-white/10 rounded-md px-2 py-1 text-sm text-gray-200" })
          ] }, u.key);
        }),
        /* @__PURE__ */ e("div", { className: "pt-2 flex justify-end", children: /* @__PURE__ */ e("button", { onClick: me, disabled: P, className: "px-3 py-2 rounded-lg text-xs font-semibold bg-blue-500/20 border border-blue-500/30 text-blue-200 hover:bg-blue-500/30 disabled:opacity-50", children: P ? "Saving Comfy settings..." : "Save ComfyUI Settings" }) })
      ] })
    ] })
  ] }), st = () => /* @__PURE__ */ r("div", { className: "h-[62vh] min-h-[460px] max-h-[700px] flex flex-col rounded-xl border border-white/10 bg-black/25", children: [
    /* @__PURE__ */ e("div", { className: "px-4 py-3 border-b border-white/10 bg-black/30 text-xs text-gray-400 uppercase tracking-wider", children: "Modusnap Settings" }),
    /* @__PURE__ */ r("div", { className: "flex-1 overflow-y-auto overflow-x-visible custom-scrollbar p-4 space-y-6", children: [
      /* @__PURE__ */ r("div", { className: "space-y-3", children: [
        /* @__PURE__ */ e("div", { className: "text-sm font-semibold text-gray-200", children: "Modusnap Login" }),
        /* @__PURE__ */ r("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-3", children: [
          /* @__PURE__ */ e("input", { type: "text", value: B, onChange: (u) => ne(u.target.value), placeholder: "Modusnap username", className: "w-full bg-black/50 border border-white/10 rounded-lg px-3 py-2 text-sm text-gray-200 focus:outline-none focus:border-purple-500" }),
          /* @__PURE__ */ e("input", { type: "password", value: ce, onChange: (u) => ue(u.target.value), placeholder: "Modusnap password", className: "w-full bg-black/50 border border-white/10 rounded-lg px-3 py-2 text-sm text-gray-200 focus:outline-none focus:border-purple-500" })
        ] }),
        /* @__PURE__ */ r("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ r("label", { className: "flex items-center space-x-2 text-sm text-gray-300", children: [
            /* @__PURE__ */ e(Ht, { className: "w-4 h-4 text-amber-400" }),
            /* @__PURE__ */ e("span", { children: "Allow 18+ explicit Civitai content" }),
            /* @__PURE__ */ e("input", { type: "checkbox", checked: a.allowExplicitContent, onChange: (u) => o("allowExplicitContent", u.target.checked) })
          ] }),
          /* @__PURE__ */ r("button", { onClick: () => Ae("modusnap"), className: "px-3 py-1.5 rounded-lg border border-purple-500/30 bg-purple-500/15 text-purple-200 text-xs inline-flex items-center gap-1", children: [
            /* @__PURE__ */ e(ur, { className: "w-3.5 h-3.5" }),
            " Open Modusnap Sign In"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ r("div", { className: "space-y-3 pt-2 border-t border-white/10", children: [
        /* @__PURE__ */ e("div", { className: "text-sm font-semibold text-gray-200", children: "Canvas Preferences" }),
        /* @__PURE__ */ r("div", { className: "space-y-2", children: [
          /* @__PURE__ */ r("div", { className: "flex items-center justify-between rounded-xl border border-white/10 bg-black/30 p-3 text-sm text-gray-300", children: [
            /* @__PURE__ */ r("span", { className: "inline-flex items-center gap-2", children: [
              /* @__PURE__ */ e(qa, { className: "w-4 h-4 text-gray-500" }),
              "Snap to Grid"
            ] }),
            /* @__PURE__ */ e("input", { type: "checkbox", checked: a.snapToGrid, onChange: (u) => o("snapToGrid", u.target.checked) })
          ] }),
          /* @__PURE__ */ r("div", { className: "flex items-center justify-between rounded-xl border border-white/10 bg-black/30 p-3 text-sm text-gray-300", children: [
            /* @__PURE__ */ r("span", { className: "inline-flex items-center gap-2", children: [
              /* @__PURE__ */ e(Ja, { className: "w-4 h-4 text-gray-500" }),
              "Show Minimap"
            ] }),
            /* @__PURE__ */ e("input", { type: "checkbox", checked: a.showMiniMap, onChange: (u) => o("showMiniMap", u.target.checked) })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ r("div", { className: "space-y-3 pt-2 border-t border-white/10", children: [
        /* @__PURE__ */ e("div", { className: "text-sm font-semibold text-gray-200", children: "Hardware Overlay" }),
        /* @__PURE__ */ r("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-3", children: [
          /* @__PURE__ */ r("label", { className: "flex items-center justify-between rounded-xl border border-white/10 bg-black/30 p-3 text-sm text-gray-300", children: [
            /* @__PURE__ */ e("span", { children: "Enable Overlay" }),
            /* @__PURE__ */ e("input", { type: "checkbox", checked: a.showTelemetryOverlay, onChange: (u) => o("showTelemetryOverlay", u.target.checked) })
          ] }),
          /* @__PURE__ */ r("label", { className: "flex items-center justify-between rounded-xl border border-white/10 bg-black/30 p-3 text-sm text-gray-300", children: [
            /* @__PURE__ */ e("span", { children: "CPU Usage" }),
            /* @__PURE__ */ e("input", { type: "checkbox", checked: a.telemetryShowCpu, onChange: (u) => o("telemetryShowCpu", u.target.checked) })
          ] }),
          /* @__PURE__ */ r("label", { className: "flex items-center justify-between rounded-xl border border-white/10 bg-black/30 p-3 text-sm text-gray-300", children: [
            /* @__PURE__ */ e("span", { children: "Memory Usage" }),
            /* @__PURE__ */ e("input", { type: "checkbox", checked: a.telemetryShowMemory, onChange: (u) => o("telemetryShowMemory", u.target.checked) })
          ] }),
          /* @__PURE__ */ r("label", { className: "flex items-center justify-between rounded-xl border border-white/10 bg-black/30 p-3 text-sm text-gray-300", children: [
            /* @__PURE__ */ e("span", { children: "Disk Space" }),
            /* @__PURE__ */ e("input", { type: "checkbox", checked: a.telemetryShowDisk, onChange: (u) => o("telemetryShowDisk", u.target.checked) })
          ] }),
          /* @__PURE__ */ r("label", { className: "flex items-center justify-between rounded-xl border border-white/10 bg-black/30 p-3 text-sm text-gray-300", children: [
            /* @__PURE__ */ e("span", { children: "GPU Usage" }),
            /* @__PURE__ */ e("input", { type: "checkbox", checked: a.telemetryShowGpu, onChange: (u) => o("telemetryShowGpu", u.target.checked) })
          ] }),
          /* @__PURE__ */ r("label", { className: "flex items-center justify-between rounded-xl border border-white/10 bg-black/30 p-3 text-sm text-gray-300", children: [
            /* @__PURE__ */ e("span", { children: "Temperature" }),
            /* @__PURE__ */ e("input", { type: "checkbox", checked: a.telemetryShowTemperature, onChange: (u) => o("telemetryShowTemperature", u.target.checked) })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ r("div", { className: "space-y-3 pt-2 border-t border-white/10", children: [
        /* @__PURE__ */ e("div", { className: "text-sm text-gray-300", children: "Model Storage Location (any drive)" }),
        /* @__PURE__ */ e("input", { type: "text", value: J, onChange: (u) => D(u.target.value), placeholder: "/mnt/data/models or D:\\\\Models", className: "w-full bg-black/50 border border-white/10 rounded-xl px-3 py-2 text-sm text-gray-200 focus:outline-none focus:border-purple-500" }),
        /* @__PURE__ */ e("div", { className: "text-[11px] text-gray-500", children: ae.modelsRootExists ? "Path exists and is active." : "Path will be created if it does not exist." })
      ] }),
      /* @__PURE__ */ r("div", { className: "space-y-3 pt-2 border-t border-white/10", children: [
        /* @__PURE__ */ e("div", { className: "text-sm text-gray-300", children: "Hugging Face API Token" }),
        /* @__PURE__ */ e("input", { type: "password", value: se, onChange: (u) => X(u.target.value), placeholder: "hf_...", className: "w-full bg-black/50 border border-white/10 rounded-xl px-3 py-2 text-sm text-gray-200 focus:outline-none focus:border-cyan-500" }),
        ae.huggingFaceTokenMasked ? /* @__PURE__ */ r("div", { className: "text-[11px] text-gray-500", children: [
          "Saved token: ",
          ae.huggingFaceTokenMasked
        ] }) : null,
        /* @__PURE__ */ e("div", { className: "text-sm text-gray-300", children: "Civitai API Key" }),
        /* @__PURE__ */ e("input", { type: "password", value: le, onChange: (u) => y(u.target.value), placeholder: "civitai key", className: "w-full bg-black/50 border border-white/10 rounded-xl px-3 py-2 text-sm text-gray-200 focus:outline-none focus:border-emerald-500" }),
        ae.civitaiApiKeyMasked ? /* @__PURE__ */ r("div", { className: "text-[11px] text-gray-500", children: [
          "Saved key: ",
          ae.civitaiApiKeyMasked
        ] }) : null
      ] }),
      /* @__PURE__ */ r("div", { className: "space-y-3 pt-2 border-t border-white/10", children: [
        /* @__PURE__ */ r("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ r("div", { className: "flex items-center space-x-3 text-sm text-gray-300", children: [
            /* @__PURE__ */ e(Qa, { className: "w-4 h-4 text-blue-400" }),
            /* @__PURE__ */ e("span", { children: "Engine API Key" })
          ] }),
          /* @__PURE__ */ r("button", { onClick: H, className: "px-2 py-1 rounded-md border border-white/10 bg-white/5 text-gray-300 hover:bg-white/10 text-xs inline-flex items-center gap-1", children: [
            /* @__PURE__ */ e(br, { className: "w-3 h-3" }),
            "Refresh"
          ] })
        ] }),
        /* @__PURE__ */ r("div", { className: "rounded-xl border border-white/10 bg-black/30 p-3 space-y-2", children: [
          /* @__PURE__ */ e("button", { onClick: Se, disabled: M, className: "px-3 py-2 rounded-lg text-xs font-semibold bg-blue-500/20 border border-blue-500/30 text-blue-300 hover:bg-blue-500/30 disabled:opacity-50", children: M ? "Creating..." : "Create API Key" }),
          m && /* @__PURE__ */ r("div", { className: "rounded-lg border border-green-500/20 bg-green-500/10 p-2 text-xs text-green-200", children: [
            /* @__PURE__ */ e("div", { className: "font-semibold mb-1", children: "New key (copy now):" }),
            /* @__PURE__ */ e("div", { className: "font-mono break-all", children: m }),
            /* @__PURE__ */ r("button", { onClick: () => fe(m), className: "mt-2 px-2 py-1 rounded-md border border-green-400/30 bg-green-500/20 text-green-100 hover:bg-green-500/30 inline-flex items-center gap-1", children: [
              /* @__PURE__ */ e(Fr, { className: "w-3 h-3" }),
              "Copy Key"
            ] })
          ] }),
          /* @__PURE__ */ r("div", { className: "text-xs text-gray-400", children: [
            "Active keys: ",
            h.length
          ] })
        ] })
      ] })
    ] })
  ] }), Tt = [
    { id: "user", label: "User", icon: hr },
    { id: "comfy", label: "ComfyUI", icon: Wa, dividerAfter: !0 },
    { id: "keybinding", label: "Keybinding", icon: Kr },
    { id: "extension", label: "Extension", icon: Hr },
    { id: "about", label: "About", icon: Va, dividerAfter: !0 },
    { id: "modusnap", label: "Modusnap", icon: Ht }
  ];
  Pe(() => {
    const u = {
      comfy: ["Comfy", "Nodes 2.0", "API Nodes", "Dev Mode", "Edit Token Weight", "Execution", "Graph", "Queue", "Logging"],
      litegraph: ["LiteGraph", "Lite Graph"],
      appearance: ["Appearance", "Color", "Font", "Theme", "UI"],
      maskeditor: ["Mask Editor", "MaskEditor"],
      "3d": ["3D", "3d"]
    };
    return (C) => {
      const j = u[C];
      if (!j) return [];
      const ee = Re.trim().toLowerCase();
      return ve.filter((Te) => j.some((Me) => Te.group.toLowerCase() === Me.toLowerCase() || Te.key.toLowerCase().startsWith(Me.toLowerCase())) ? ee ? Te.key.toLowerCase().includes(ee) || String(Te.value ?? "").toLowerCase().includes(ee) : !0 : !1);
    };
  }, [ve, Re]);
  const jt = () => /* @__PURE__ */ r("div", { className: "space-y-6", children: [
    /* @__PURE__ */ e("h3", { className: "text-xl font-bold text-white", children: "My Account Settings" }),
    /* @__PURE__ */ e("p", { className: "text-sm text-gray-400", children: "Log in to your account" }),
    /* @__PURE__ */ r("button", { onClick: () => Ae("comfy"), className: "px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-bold inline-flex items-center gap-2 transition-all", children: [
      /* @__PURE__ */ e(hr, { className: "w-4 h-4" }),
      " Sign In / Sign Up"
    ] })
  ] }), ut = () => /* @__PURE__ */ r("div", { className: "space-y-4", children: [
    /* @__PURE__ */ e("h3", { className: "text-xl font-bold text-white", children: "Keyboard Shortcuts" }),
    /* @__PURE__ */ e("div", { className: "space-y-2", children: [
      { keys: "Space / Tab", desc: "Open node search" },
      { keys: "⌘ + C", desc: "Copy selected nodes" },
      { keys: "⌘ + V", desc: "Paste nodes" },
      { keys: "⌘ + D", desc: "Duplicate selected" },
      { keys: "⌘ + Z", desc: "Undo" },
      { keys: "⌘ + ⇧ + Z", desc: "Redo" },
      { keys: "Delete / Backspace", desc: "Delete selected" },
      { keys: "B", desc: "Bypass / Unbypass node" },
      { keys: "M", desc: "Mute / Unmute node" },
      { keys: "F", desc: "Fit view to selection" },
      { keys: "⌘ + S", desc: "Save workflow" },
      { keys: "⌘ + Enter", desc: "Queue prompt" }
    ].map((u) => /* @__PURE__ */ r("div", { className: "flex items-center justify-between rounded-lg border border-white/10 bg-black/30 px-4 py-2.5", children: [
      /* @__PURE__ */ e("span", { className: "text-sm text-gray-300", children: u.desc }),
      /* @__PURE__ */ e("kbd", { className: "px-2 py-1 rounded bg-white/10 text-xs font-mono text-gray-300 border border-white/10", children: u.keys })
    ] }, u.keys)) })
  ] }), bt = () => /* @__PURE__ */ r("div", { className: "space-y-4", children: [
    /* @__PURE__ */ e("h3", { className: "text-xl font-bold text-white", children: "Installed Extensions" }),
    /* @__PURE__ */ e("p", { className: "text-sm text-gray-400", children: "Extensions loaded by the ComfyUI backend:" }),
    /* @__PURE__ */ e("div", { className: "rounded-lg border border-white/10 bg-black/30 p-4 text-sm text-gray-300", children: "Use the ComfyUI Manager (Manage Extensions button in the top bar) to install, update, or remove extensions." })
  ] }), gt = () => {
    var u, C, j, ee, Te, Me, Fe, Oe, xe, $e, Ke;
    return /* @__PURE__ */ r("div", { className: "space-y-6", children: [
      /* @__PURE__ */ e("h3", { className: "text-xl font-bold text-white", children: "About ComfyUI" }),
      /* @__PURE__ */ r("div", { className: "space-y-3 text-sm", children: [
        /* @__PURE__ */ r("div", { className: "flex justify-between border-b border-white/10 pb-2", children: [
          /* @__PURE__ */ e("span", { className: "text-gray-400", children: "ComfyUI Version" }),
          /* @__PURE__ */ e("span", { className: "text-white font-medium", children: ((u = l == null ? void 0 : l.system) == null ? void 0 : u.comfyui_version) || "N/A" })
        ] }),
        /* @__PURE__ */ r("div", { className: "flex justify-between border-b border-white/10 pb-2", children: [
          /* @__PURE__ */ e("span", { className: "text-gray-400", children: "Frontend Version" }),
          /* @__PURE__ */ e("span", { className: "text-white font-medium", children: ((C = l == null ? void 0 : l.system) == null ? void 0 : C.required_frontend_version) || "N/A" })
        ] }),
        /* @__PURE__ */ r("div", { className: "flex justify-between border-b border-white/10 pb-2", children: [
          /* @__PURE__ */ e("span", { className: "text-gray-400", children: "Python Version" }),
          /* @__PURE__ */ e("span", { className: "text-white font-medium text-xs", children: ((ee = (j = l == null ? void 0 : l.system) == null ? void 0 : j.python_version) == null ? void 0 : ee.split(" ")[0]) || "N/A" })
        ] }),
        /* @__PURE__ */ r("div", { className: "flex justify-between border-b border-white/10 pb-2", children: [
          /* @__PURE__ */ e("span", { className: "text-gray-400", children: "PyTorch Version" }),
          /* @__PURE__ */ e("span", { className: "text-white font-medium", children: ((Te = l == null ? void 0 : l.system) == null ? void 0 : Te.pytorch_version) || "N/A" })
        ] }),
        /* @__PURE__ */ r("div", { className: "flex justify-between border-b border-white/10 pb-2", children: [
          /* @__PURE__ */ e("span", { className: "text-gray-400", children: "OS" }),
          /* @__PURE__ */ e("span", { className: "text-white font-medium", children: ((Me = l == null ? void 0 : l.system) == null ? void 0 : Me.os) || "N/A" })
        ] }),
        /* @__PURE__ */ r("div", { className: "flex justify-between border-b border-white/10 pb-2", children: [
          /* @__PURE__ */ e("span", { className: "text-gray-400", children: "Device" }),
          /* @__PURE__ */ r("span", { className: "text-white font-medium", children: [
            ((Oe = (Fe = l == null ? void 0 : l.devices) == null ? void 0 : Fe[0]) == null ? void 0 : Oe.name) || "N/A",
            " (",
            (($e = (xe = l == null ? void 0 : l.devices) == null ? void 0 : xe[0]) == null ? void 0 : $e.type) || "",
            ")"
          ] })
        ] }),
        /* @__PURE__ */ r("div", { className: "flex justify-between", children: [
          /* @__PURE__ */ e("span", { className: "text-gray-400", children: "Templates Version" }),
          /* @__PURE__ */ e("span", { className: "text-white font-medium", children: ((Ke = l == null ? void 0 : l.system) == null ? void 0 : Ke.installed_templates_version) || "N/A" })
        ] })
      ] })
    ] });
  }, It = () => {
    switch (s) {
      case "user":
        return jt();
      case "comfy":
        return Ze();
      case "keybinding":
        return ut();
      case "extension":
        return bt();
      case "about":
        return gt();
      case "modusnap":
        return st();
      default:
        return null;
    }
  };
  return /* @__PURE__ */ e("div", { className: "absolute inset-0 z-50 flex items-center justify-center bg-[#050510]/80 backdrop-blur-md", children: /* @__PURE__ */ r("div", { className: "w-[1180px] max-w-[96vw] max-h-[92vh] border border-fuchsia-500/30 bg-gradient-to-b from-[#0a0f1a]/95 to-[#000000]/95 backdrop-blur-3xl shadow-[0_30px_100px_rgba(217,70,239,0.25),inset_0_1px_0_rgba(255,255,255,0.05)] rounded-3xl overflow-hidden", onClick: (u) => u.stopPropagation(), children: [
    /* @__PURE__ */ r("div", { className: "flex items-center justify-between px-6 py-4 border-b border-fuchsia-500/20 bg-gradient-to-r from-fuchsia-900/30 via-transparent to-transparent", children: [
      /* @__PURE__ */ r("h2", { className: "text-lg font-extrabold text-white flex items-center gap-3 drop-shadow-md", children: [
        /* @__PURE__ */ e(Er, { className: "w-5 h-5 text-fuchsia-400 drop-shadow-[0_0_8px_rgba(217,70,239,0.8)]" }),
        " Settings"
      ] }),
      /* @__PURE__ */ e("button", { onClick: t, className: "w-8 h-8 rounded-full bg-black/40 hover:bg-fuchsia-900/60 border border-white/10 hover:border-fuchsia-500/60 text-gray-300 hover:text-white transition-all flex items-center justify-center", children: /* @__PURE__ */ e(De, { className: "w-4 h-4" }) })
    ] }),
    /* @__PURE__ */ r("div", { className: "grid grid-cols-[220px_1fr] min-h-[620px] max-h-[calc(92vh-120px)]", children: [
      /* @__PURE__ */ r("div", { className: "border-r border-fuchsia-500/10 p-3 space-y-1 bg-black/40 overflow-y-auto custom-scrollbar", children: [
        /* @__PURE__ */ r("div", { className: "relative mb-3", children: [
          /* @__PURE__ */ e(lt, { className: "w-4 h-4 absolute text-gray-500 left-3 top-1/2 -translate-y-1/2" }),
          /* @__PURE__ */ e("input", { placeholder: "Search Settings...", className: "w-full bg-black/50 border border-white/10 rounded-lg py-2 pl-9 pr-3 text-sm text-gray-200" })
        ] }),
        Tt.map((u) => {
          const C = u.icon, j = s === u.id, ee = u.id === "modusnap";
          return /* @__PURE__ */ r("div", { children: [
            /* @__PURE__ */ r(
              "button",
              {
                onClick: () => i(u.id),
                className: `w-full text-left px-3 py-2.5 rounded-lg text-sm transition-all flex items-center gap-3 ${j ? ee ? "bg-cyan-600/20 text-white border border-cyan-500/40" : "bg-blue-600/20 text-white border border-blue-500/40" : "border border-transparent text-gray-400 hover:text-white hover:bg-white/5"}`,
                children: [
                  /* @__PURE__ */ e(C, { className: "w-4 h-4" }),
                  /* @__PURE__ */ e("span", { className: "font-medium", children: u.label })
                ]
              }
            ),
            u.dividerAfter && /* @__PURE__ */ e("div", { className: "h-px bg-white/10 my-2" })
          ] }, u.id);
        })
      ] }),
      /* @__PURE__ */ r("div", { className: "flex flex-col min-h-0 h-full", children: [
        /* @__PURE__ */ r("div", { className: "flex-1 min-h-0 p-6 overflow-y-auto overflow-x-visible custom-scrollbar", children: [
          It(),
          L && /* @__PURE__ */ e("div", { className: "mt-4 text-xs text-amber-300", children: L })
        ] }),
        /* @__PURE__ */ r("div", { className: "sticky bottom-0 border-t border-fuchsia-500/20 bg-[#0A0A0A]/95 backdrop-blur px-6 py-4 flex items-center justify-end gap-3", children: [
          s === "modusnap" && /* @__PURE__ */ e("button", { onClick: q, disabled: O, className: "px-5 py-2.5 rounded-xl text-xs font-bold bg-fuchsia-600 hover:bg-fuchsia-500 text-white hover:shadow-[0_0_20px_rgba(217,70,239,0.5)] transition-all disabled:opacity-50", children: O ? "Saving..." : "Save Modusnap Settings" }),
          /* @__PURE__ */ e("button", { onClick: t, className: "px-6 py-2.5 bg-black/40 hover:bg-white/10 text-white text-xs font-bold rounded-xl transition-all border border-white/20", children: "Done" })
        ] })
      ] })
    ] })
  ] }) });
}
const Ts = [
  { key: "Double Click Canvas", action: "Open Node Library" },
  { key: "Right Click Canvas", action: "Open Context Menu" },
  { key: "Run Button", action: "Execute Prompt to ComfyUI Backend" },
  { key: "Nodes Icon", action: "Toggle Node Library" },
  { key: "Models Icon", action: "Toggle Model Library" },
  { key: "Console Icon", action: "View Live Backend Logs" }
];
function dn({ isOpen: t, onClose: a }) {
  return t ? /* @__PURE__ */ e("div", { className: "fixed inset-0 z-[100] flex items-center justify-center bg-[#050510]/80 backdrop-blur-md p-8", children: /* @__PURE__ */ r("div", { className: "bg-gradient-to-b from-[#0a0f1a]/95 to-[#000000]/95 backdrop-blur-3xl border border-purple-500/30 rounded-3xl w-[640px] max-w-full max-h-[75vh] overflow-hidden shadow-[0_30px_100px_rgba(168,85,247,0.25),inset_0_1px_0_rgba(255,255,255,0.05)]", children: [
    /* @__PURE__ */ r("div", { className: "flex items-center justify-between px-6 py-5 border-b border-purple-500/20 bg-gradient-to-r from-purple-900/30 via-transparent to-transparent", children: [
      /* @__PURE__ */ r("div", { className: "flex items-center space-x-3", children: [
        /* @__PURE__ */ e(Kr, { className: "w-5 h-5 text-purple-400 drop-shadow-[0_0_8px_rgba(168,85,247,0.8)]" }),
        /* @__PURE__ */ e("h2", { className: "text-sm font-extrabold text-white tracking-wider uppercase drop-shadow-[0_0_10px_rgba(168,85,247,0.5)]", children: "Shortcuts" })
      ] }),
      /* @__PURE__ */ e("button", { onClick: a, className: "w-8 h-8 rounded-full bg-black/40 hover:bg-purple-900/60 border border-white/10 hover:border-purple-500/60 text-gray-400 hover:text-white transition-all flex items-center justify-center", children: /* @__PURE__ */ e(De, { className: "w-4 h-4" }) })
    ] }),
    /* @__PURE__ */ e("div", { className: "p-6 space-y-3 max-h-[calc(75vh-65px)] overflow-y-auto custom-scrollbar bg-black/20", children: Ts.map((o) => /* @__PURE__ */ r("div", { className: "flex items-center justify-between rounded-2xl border border-white/5 bg-gradient-to-r from-white/[0.02] to-black/40 px-5 py-4 hover:border-purple-500/30 hover:from-purple-500/[0.05] transition-all shadow-sm", children: [
      /* @__PURE__ */ e("span", { className: "text-purple-200 font-bold tracking-wide drop-shadow-sm", children: o.key }),
      /* @__PURE__ */ e("span", { className: "text-gray-400 text-sm font-medium", children: o.action })
    ] }, o.key)) })
  ] }) }) : null;
}
function Cr(t, a) {
  const o = /* @__PURE__ */ new Map();
  return [...t, ...a].forEach((s) => {
    o.set(`${s.source}:${s.id}`, s);
  }), Array.from(o.values());
}
function mn({ isOpen: t, onClose: a, onLoadWorkflow: o }) {
  const [s, i] = x(""), [l, c] = x("all"), [h, d] = x(!1), [m, k] = x(!1), [M, g] = x([]), [L, N] = x([]), [O, E] = x([]), [P, V] = x([]), [J, D] = x("all"), [se, X] = x(null), [le, y] = x(""), [B, ne] = x({}), [ce, ue] = x(0), [U, A] = x(1), [K, W] = x(!0), [ae, Ce] = x(""), [ie, S] = x(!0);
  we(() => {
    if (!t) return;
    (async () => {
      var H;
      d(!0);
      try {
        const z = encodeURIComponent(s || ""), [Z, q, me, Se] = await Promise.all([
          fetch("/api/templates/local", { cache: "no-store" }),
          fetch("/api/templates/registry", { cache: "no-store" }),
          fetch(`/api/templates/civitai?q=${z}&limit=24&page=1`, { cache: "no-store" }),
          fetch(`/api/templates/huggingface?q=${z}&limit=24`, { cache: "no-store" })
        ]), [fe, Ae, ve, _e] = await Promise.all([
          Z.json().catch(() => ({})),
          q.json().catch(() => ({})),
          me.json().catch(() => ({})),
          Se.json().catch(() => ({}))
        ]);
        g(Array.isArray(fe == null ? void 0 : fe.items) ? fe.items : []), N(Array.isArray(Ae == null ? void 0 : Ae.items) ? Ae.items : []), E(Array.isArray(ve == null ? void 0 : ve.items) ? ve.items : []), V(Array.isArray(_e == null ? void 0 : _e.items) ? _e.items : []), A(1), W(!!((H = ve == null ? void 0 : ve.metadata) != null && H.nextPage)), Ce(String((_e == null ? void 0 : _e.nextCursor) || "")), S(!!(_e != null && _e.nextCursor)), y(String((fe == null ? void 0 : fe.source) || "")), ne({
          local: Z.ok ? "" : String((fe == null ? void 0 : fe.error) || "Local template fetch failed"),
          civitai: me.ok ? "" : String((ve == null ? void 0 : ve.error) || "Civitai fetch failed"),
          huggingface: Se.ok ? "" : String((_e == null ? void 0 : _e.error) || "Hugging Face fetch failed")
        });
      } finally {
        d(!1);
      }
    })();
  }, [t, s, ce]), we(() => {
    if (!t) return;
    const v = () => ue((H) => H + 1);
    return window.addEventListener("modusnap-settings-updated", v), () => window.removeEventListener("modusnap-settings-updated", v);
  }, [t]);
  const oe = Pe(
    () => [...L, ...M, ...O, ...P],
    [L, M, O, P]
  ), Le = Pe(() => {
    let v = l === "local" ? M : l === "civitai" ? O : l === "huggingface" ? P : oe;
    J !== "all" && (v = v.filter((q) => J === "default" ? q.source === "local" && q.localKind === "comfyui-default" : J === "local" ? q.source === "local" : J === "civitai" ? q.source === "civitai" : q.source === "huggingface"));
    const z = {
      "use-cases": "Use Cases",
      utility: "Utility",
      "getting-started": "Getting Started",
      image: "Image",
      video: "Video",
      audio: "Audio",
      "3d-model": "3D Model",
      llm: "LLM"
    }[l];
    z ? v = v.filter((q) => {
      if (q.source === "registry") return q.category === z;
      const me = (q.tags || []).map((fe) => fe.toLowerCase()), Se = (q.type || q.pipelineTag || "").toLowerCase();
      return me.some((fe) => fe.includes(z.toLowerCase())) || Se.includes(z.toLowerCase());
    }) : l === "popular" ? v = [...v].sort((q, me) => q.source === "registry" && me.source !== "registry" ? -1 : q.source !== "registry" && me.source === "registry" ? 1 : 0) : l === "partner-nodes" && (v = v.filter((q) => (q.tags || []).some((me) => me.toLowerCase().includes("partner"))));
    const Z = s.trim().toLowerCase();
    return Z ? v.filter((q) => {
      const me = q.title.toLowerCase().includes(Z), Se = (q.description || "").toLowerCase().includes(Z), fe = (q.tags || []).some((Ae) => Ae.toLowerCase().includes(Z));
      return me || Se || fe;
    }) : v;
  }, [l, oe, O, P, M, L, s, J]), Re = async () => {
    var v;
    if (!m) {
      k(!0);
      try {
        const H = encodeURIComponent(s || "");
        if ((l === "civitai" || l === "all") && K) {
          const z = U + 1, Z = await fetch(`/api/templates/civitai?q=${H}&limit=24&page=${z}`, { cache: "no-store" }), q = await Z.json().catch(() => ({}));
          if (Z.ok) {
            const me = Array.isArray(q == null ? void 0 : q.items) ? q.items : [];
            E((Se) => Cr(Se, me)), A(z), W(!!((v = q == null ? void 0 : q.metadata) != null && v.nextPage));
          }
        }
        if ((l === "huggingface" || l === "all") && ie) {
          const z = await fetch(`/api/templates/huggingface?q=${H}&limit=24&cursor=${encodeURIComponent(ae || "")}`, { cache: "no-store" }), Z = await z.json().catch(() => ({}));
          if (z.ok) {
            const q = Array.isArray(Z == null ? void 0 : Z.items) ? Z.items : [];
            V((me) => Cr(me, q)), Ce(String((Z == null ? void 0 : Z.nextCursor) || "")), S(!!(Z != null && Z.nextCursor));
          }
        }
      } finally {
        k(!1);
      }
    }
  }, ge = l === "civitai" && K || l === "huggingface" && ie || l === "all" && (K || ie);
  if (!t) return null;
  const de = (v) => v === "local" ? /* @__PURE__ */ e("span", { className: "text-[10px] px-2 py-0.5 rounded bg-blue-500/20 text-blue-300", children: "Local" }) : v === "civitai" ? /* @__PURE__ */ e("span", { className: "text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300", children: "Civitai" }) : /* @__PURE__ */ e("span", { className: "text-[10px] px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300", children: "Hugging Face" }), pe = async (v) => {
    try {
      if (X(`${v.source}:${v.id}`), v.source === "civitai" && v.downloadUrl && v.filename)
        await fetch("/api/models", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: "download_url",
            url: v.downloadUrl,
            filename: v.filename,
            targetFolder: "",
            pipelineTag: v.type || ""
          })
        });
      else if (v.source === "huggingface" && v.files && v.files.length > 0) {
        const H = v.files.find((z) => /\.(safetensors|ckpt|pt|pth|bin|onnx)$/i.test(z)) || v.files[0];
        await fetch("/api/models", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: "download_hf",
            repoId: v.id,
            filename: H,
            targetFolder: "",
            pipelineTag: v.pipelineTag || ""
          })
        });
      }
    } finally {
      X(null);
    }
  }, Be = async (v) => {
    if (!(v.source !== "local" && v.source !== "registry"))
      try {
        X(`loading:${v.source}:${v.id}`);
        let H;
        if (v.source === "registry" && v.workflowUrl)
          H = await fetch(v.workflowUrl, { cache: "no-store" });
        else {
          const Z = v.id.split("::"), q = Z[0] || "", me = Z[1] || "";
          H = await fetch(
            `/api/templates/local/workflow?pack=${encodeURIComponent(q)}&template=${encodeURIComponent(me)}`,
            { cache: "no-store" }
          );
        }
        const z = await H.json().catch(() => ({}));
        H.ok && (z != null && z.ok) && (z != null && z.workflow) ? (o == null || o(z.workflow), a()) : ne((Z) => ({ ...Z, local: (z == null ? void 0 : z.error) || "Failed to load template workflow" }));
      } catch (H) {
        ne((z) => ({ ...z, local: (H == null ? void 0 : H.message) || "Failed to load template workflow" }));
      } finally {
        X(null);
      }
  };
  return /* @__PURE__ */ e("div", { className: "fixed inset-0 z-[100] flex items-center justify-center bg-[#050510]/80 backdrop-blur-md p-8", children: /* @__PURE__ */ r("div", { className: "bg-gradient-to-b from-[#0a0f1a]/95 to-[#000000]/95 backdrop-blur-3xl border border-purple-500/30 rounded-3xl w-full max-w-7xl h-[85vh] flex overflow-hidden shadow-[0_30px_100px_rgba(168,85,247,0.25),inset_0_1px_0_rgba(255,255,255,0.05)]", children: [
    /* @__PURE__ */ r("div", { className: "w-64 bg-black/40 border-r border-purple-500/20 flex flex-col p-5 overflow-y-auto custom-scrollbar", children: [
      /* @__PURE__ */ r("h2", { className: "text-xl font-extrabold tracking-wide text-white mb-5 flex items-center gap-2 drop-shadow-[0_0_10px_rgba(168,85,247,0.4)]", children: [
        /* @__PURE__ */ e(Ct, { className: "w-5 h-5 text-purple-400" }),
        "Templates"
      ] }),
      /* @__PURE__ */ e("div", { className: "space-y-1 mb-4", children: [
        { id: "all", label: "All Templates", icon: Ya },
        { id: "popular", label: "Popular", icon: Xa },
        { id: "use-cases", label: "Use Cases", icon: Za },
        { id: "utility", label: "Utility", icon: Ur },
        { id: "getting-started", label: "Getting Started", icon: zr }
      ].map((v) => {
        const H = v.icon;
        return /* @__PURE__ */ r("button", { onClick: () => c(v.id), className: `w-full flex items-center px-3 py-2.5 rounded-lg text-sm font-medium transition-all gap-2.5 ${l === v.id ? "bg-purple-600/20 text-white border border-purple-500/40" : "border border-transparent text-gray-400 hover:text-white hover:bg-white/5"}`, children: [
          /* @__PURE__ */ e(H, { className: `w-4 h-4 ${l === v.id ? "text-purple-400" : "text-gray-500"}` }),
          v.label
        ] }, v.id);
      }) }),
      /* @__PURE__ */ e("div", { className: "text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-2 px-1", children: "Generation Type" }),
      /* @__PURE__ */ e("div", { className: "space-y-1 mb-4", children: [
        { id: "image", label: "Image", icon: Pr },
        { id: "video", label: "Video", icon: eo },
        { id: "audio", label: "Audio", icon: to },
        { id: "3d-model", label: "3D Model", icon: _r },
        { id: "llm", label: "LLM", icon: ro },
        { id: "partner-nodes", label: "Partner Nodes", icon: Hr }
      ].map((v) => {
        const H = v.icon;
        return /* @__PURE__ */ r("button", { onClick: () => c(v.id), className: `w-full flex items-center px-3 py-2.5 rounded-lg text-sm font-medium transition-all gap-2.5 ${l === v.id ? "bg-purple-600/20 text-white border border-purple-500/40" : "border border-transparent text-gray-400 hover:text-white hover:bg-white/5"}`, children: [
          /* @__PURE__ */ e(H, { className: `w-4 h-4 ${l === v.id ? "text-purple-400" : "text-gray-500"}` }),
          v.label
        ] }, v.id);
      }) }),
      /* @__PURE__ */ e("div", { className: "text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-2 px-1", children: "Sources" }),
      /* @__PURE__ */ e("div", { className: "space-y-1", children: [
        { id: "local", label: "Local" },
        { id: "civitai", label: "Civitai" },
        { id: "huggingface", label: "Hugging Face" }
      ].map((v) => /* @__PURE__ */ e("button", { onClick: () => c(v.id), className: `w-full flex items-center px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${l === v.id ? "bg-cyan-600/20 text-white border border-cyan-500/40" : "border border-transparent text-gray-400 hover:text-white hover:bg-white/5"}`, children: v.label }, v.id)) })
    ] }),
    /* @__PURE__ */ r("div", { className: "flex-1 flex flex-col bg-transparent overflow-hidden", children: [
      /* @__PURE__ */ r("div", { className: "px-6 py-4 flex items-center justify-between border-b border-purple-500/10 bg-gradient-to-r from-purple-900/10 via-transparent to-transparent", children: [
        /* @__PURE__ */ r("div", { className: "relative w-80 flex", children: [
          /* @__PURE__ */ e(
            "input",
            {
              type: "text",
              placeholder: "Search...",
              className: "w-full bg-black/40 border border-white/10 rounded-xl py-2.5 pl-11 pr-4 text-sm text-gray-200 focus:outline-none focus:border-purple-500/60 focus:bg-white/5 transition-all shadow-inner",
              value: s,
              onChange: (v) => i(v.target.value)
            }
          ),
          /* @__PURE__ */ e(lt, { className: "w-4 h-4 absolute text-purple-400/70 left-4 top-1/2 transform -translate-y-1/2" })
        ] }),
        /* @__PURE__ */ r("div", { className: "flex items-center space-x-2", children: [
          /* @__PURE__ */ e("select", { className: "bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-xs text-gray-300 cursor-pointer hover:border-purple-500/40 transition-all", children: /* @__PURE__ */ e("option", { children: "Model Filter" }) }),
          /* @__PURE__ */ e("select", { className: "bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-xs text-gray-300 cursor-pointer hover:border-purple-500/40 transition-all", children: /* @__PURE__ */ e("option", { children: "Tasks" }) }),
          /* @__PURE__ */ e("select", { className: "bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-xs text-gray-300 cursor-pointer hover:border-purple-500/40 transition-all", children: /* @__PURE__ */ e("option", { children: "Runs on" }) }),
          /* @__PURE__ */ r(
            "select",
            {
              value: J,
              onChange: (v) => D(v.target.value),
              className: "bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-xs text-gray-300 cursor-pointer hover:border-purple-500/40 transition-all",
              children: [
                /* @__PURE__ */ e("option", { value: "all", children: "Default" }),
                /* @__PURE__ */ e("option", { value: "default", children: "ComfyUI Default" }),
                /* @__PURE__ */ e("option", { value: "local", children: "Local" }),
                /* @__PURE__ */ e("option", { value: "civitai", children: "Civitai" }),
                /* @__PURE__ */ e("option", { value: "huggingface", children: "Hugging Face" })
              ]
            }
          ),
          /* @__PURE__ */ e("button", { onClick: a, className: "w-9 h-9 flex items-center justify-center bg-black/40 hover:bg-rose-500/20 hover:border-rose-500/40 hover:text-rose-400 rounded-lg text-gray-400 transition-all border border-white/10", children: /* @__PURE__ */ e(De, { className: "w-4 h-4" }) })
        ] })
      ] }),
      /* @__PURE__ */ e("div", { className: "px-6 py-4 pb-2", children: /* @__PURE__ */ e("h1", { className: "text-2xl font-extrabold text-white tracking-tight drop-shadow-sm", children: l === "all" ? "All Templates" : l === "popular" ? "Popular" : l === "use-cases" ? "Use Cases" : l === "utility" ? "Utility" : l === "getting-started" ? "Getting Started" : l === "image" ? "Image" : l === "video" ? "Video" : l === "audio" ? "Audio" : l === "3d-model" ? "3D Model" : l === "llm" ? "LLM" : l === "partner-nodes" ? "Partner Nodes" : l === "local" ? "Local" : l === "civitai" ? "Civitai" : "Hugging Face" }) }),
      (B.local || B.civitai || B.huggingface) && /* @__PURE__ */ r("div", { className: "mx-8 mb-4 rounded-xl border border-amber-500/20 bg-amber-500/10 text-amber-200 text-xs px-4 py-3 space-y-1", children: [
        B.local ? /* @__PURE__ */ r("div", { children: [
          "Local: ",
          B.local
        ] }) : null,
        B.civitai ? /* @__PURE__ */ r("div", { children: [
          "Civitai: ",
          B.civitai
        ] }) : null,
        B.huggingface ? /* @__PURE__ */ r("div", { children: [
          "Hugging Face: ",
          B.huggingface
        ] }) : null
      ] }),
      J === "default" && le && /* @__PURE__ */ r("div", { className: "mx-8 mb-4 text-xs text-gray-500", children: [
        "ComfyUI default source: ",
        le
      ] }),
      /* @__PURE__ */ r("div", { className: "flex-1 overflow-y-auto px-8 pb-8 custom-scrollbar", children: [
        h ? /* @__PURE__ */ r("div", { className: "h-full w-full flex items-center justify-center text-purple-300/80 font-medium", children: [
          /* @__PURE__ */ e(Ue, { className: "w-6 h-6 animate-spin mr-3 text-purple-400" }),
          "Loading templates..."
        ] }) : Le.length === 0 ? /* @__PURE__ */ r("div", { className: "h-full w-full flex flex-col items-center justify-center text-gray-500 font-medium space-y-4", children: [
          /* @__PURE__ */ e(Ct, { className: "w-12 h-12 text-gray-600/50" }),
          /* @__PURE__ */ e("span", { children: "No templates found." })
        ] }) : /* @__PURE__ */ e("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6", children: Le.map((v) => /* @__PURE__ */ r(
          "div",
          {
            onClick: () => v.source === "local" || v.source === "registry" ? Be(v) : void 0,
            className: `group relative rounded-2xl overflow-hidden bg-gradient-to-b from-white/[0.03] to-black/40 border border-white/5 hover:border-purple-500/40 hover:from-purple-500/[0.05] transition-all h-72 flex flex-col shadow-[0_5px_15px_rgba(0,0,0,0.5)] hover:shadow-[0_10px_30px_rgba(168,85,247,0.2)] ${v.source === "local" || v.source === "registry" ? "cursor-pointer" : ""}`,
            children: [
              /* @__PURE__ */ r("div", { className: "flex-1 overflow-hidden relative border-b border-white/5 group-hover:border-purple-500/30 transition-colors", children: [
                v.image ? /* @__PURE__ */ e("img", { src: v.image, className: "w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out", alt: v.title }) : /* @__PURE__ */ e("div", { className: "w-full h-full bg-gradient-to-br from-[#15151a] to-[#0a0a0c] flex items-center justify-center group-hover:from-purple-900/10 group-hover:to-fuchsia-900/10 transition-colors", children: /* @__PURE__ */ e(Ct, { className: "w-10 h-10 text-purple-500/30 group-hover:text-purple-400/60 transition-colors" }) }),
                /* @__PURE__ */ e("div", { className: "absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" }),
                /* @__PURE__ */ r("div", { className: "absolute bottom-3 right-3 flex space-x-1.5", children: [
                  de(v.source),
                  v.type ? /* @__PURE__ */ e("span", { className: "text-[10px] px-2 py-0.5 rounded font-medium bg-purple-500/20 text-purple-300 border border-purple-500/30", children: v.type }) : null
                ] })
              ] }),
              /* @__PURE__ */ r("div", { className: "p-4 bg-transparent relative z-10 flex flex-col justify-between h-28", children: [
                /* @__PURE__ */ e("h3", { className: "text-sm font-bold text-gray-200 line-clamp-2 group-hover:text-purple-300 transition-colors drop-shadow-sm", children: v.title }),
                v.description && /* @__PURE__ */ e("p", { className: "text-[10px] text-gray-400 line-clamp-2 mt-1", children: v.description }),
                /* @__PURE__ */ r("div", { className: "flex items-center justify-between mt-2", children: [
                  /* @__PURE__ */ e("span", { className: "text-[11px] font-medium text-purple-300/50 truncate w-32", children: v.creator || (v.tags || [])[0] || v.pipelineTag || "template" }),
                  v.source === "local" || v.source === "registry" ? se === `loading:${v.source}:${v.id}` ? /* @__PURE__ */ r("span", { className: "text-[11px] font-bold text-purple-300/80 bg-purple-900/20 px-2 py-0.5 rounded border border-purple-500/20 inline-flex items-center gap-1", children: [
                    /* @__PURE__ */ e(Ue, { className: "w-3 h-3 animate-spin" }),
                    " Loading..."
                  ] }) : /* @__PURE__ */ e("span", { className: "text-[11px] font-bold text-cyan-400/80 bg-cyan-900/20 px-2 py-0.5 rounded border border-cyan-500/20", children: "Click to Load" }) : /* @__PURE__ */ r(
                    "button",
                    {
                      onClick: () => pe(v),
                      disabled: se === `${v.source}:${v.id}`,
                      className: "px-3 py-1.5 rounded-lg font-semibold bg-purple-600/20 border border-purple-500/40 text-xs text-purple-200 hover:bg-purple-500/30 hover:shadow-[0_0_15px_rgba(168,85,247,0.3)] disabled:opacity-50 flex items-center transition-all disabled:shadow-none",
                      children: [
                        se === `${v.source}:${v.id}` ? /* @__PURE__ */ e(Ue, { className: "w-3.5 h-3.5 animate-spin mr-1.5" }) : /* @__PURE__ */ e(qt, { className: "w-3.5 h-3.5 mr-1.5" }),
                        "Install"
                      ]
                    }
                  )
                ] })
              ] })
            ]
          },
          `${v.source}:${v.id}`
        )) }),
        ge && !h && /* @__PURE__ */ e("div", { className: "pt-6 flex justify-center", children: /* @__PURE__ */ r(
          "button",
          {
            onClick: Re,
            disabled: m,
            className: "px-5 py-2 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-sm text-gray-200 disabled:opacity-50 inline-flex items-center gap-2",
            children: [
              m ? /* @__PURE__ */ e(Ue, { className: "w-4 h-4 animate-spin" }) : null,
              "Load more templates"
            ]
          }
        ) })
      ] })
    ] })
  ] }) });
}
function pn({ isOpen: t, onClose: a, nodes: o, edges: s, setNodes: i, setEdges: l }) {
  const [c, h] = x([]), [d, m] = x(""), [k, M] = x(!1), g = async () => {
    try {
      const V = await (await fetch("/api/workflows", { cache: "no-store" })).json();
      h(Array.isArray(V == null ? void 0 : V.workflows) ? V.workflows : []);
    } catch (P) {
      console.error("Failed to load workflows", P);
    }
  };
  we(() => {
    t && g();
  }, [t]);
  const L = async () => {
    if (d.trim()) {
      M(!0);
      try {
        const P = await fetch("/api/workflows", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: d.trim(),
            nodes: o,
            edges: s
          })
        });
        if (!P.ok) {
          const V = await P.json().catch(() => ({}));
          throw new Error((V == null ? void 0 : V.error) || "Failed to save workflow");
        }
        m(""), await g();
      } catch (P) {
        console.error("Failed to save workflow", P);
      } finally {
        M(!1);
      }
    }
  }, N = (P) => {
    i(P.nodes), l(P.edges), a();
  }, O = (P, V) => {
    V.stopPropagation(), window.open(`/?workflow=${encodeURIComponent(P)}`, "_blank", "noopener,noreferrer");
  }, E = async (P, V) => {
    V.stopPropagation();
    try {
      await fetch(`/api/workflows/${encodeURIComponent(P)}`, { method: "DELETE" }), await g();
    } catch (J) {
      console.error("Failed to delete workflow", J);
    }
  };
  return t ? /* @__PURE__ */ e("div", { className: "fixed inset-0 z-[100] flex items-center justify-center bg-[#050510]/80 backdrop-blur-md p-8", children: /* @__PURE__ */ r("div", { className: "bg-gradient-to-b from-[#0a0f1a]/95 to-[#000000]/95 backdrop-blur-3xl border border-purple-500/30 rounded-3xl w-[600px] h-[70vh] flex flex-col shadow-[0_30px_100px_rgba(168,85,247,0.25),inset_0_1px_0_rgba(255,255,255,0.05)] overflow-hidden", children: [
    /* @__PURE__ */ r("div", { className: "flex items-center justify-between px-6 py-5 border-b border-purple-500/20 shrink-0 bg-gradient-to-r from-purple-900/30 via-transparent to-transparent", children: [
      /* @__PURE__ */ r("h2", { className: "text-sm font-extrabold text-white flex items-center uppercase tracking-wider drop-shadow-[0_0_10px_rgba(168,85,247,0.5)]", children: [
        /* @__PURE__ */ e(ao, { className: "w-5 h-5 mr-3 text-purple-400 drop-shadow-[0_0_8px_rgba(168,85,247,0.8)]" }),
        "My Workflows"
      ] }),
      /* @__PURE__ */ e("button", { onClick: a, className: "w-8 h-8 rounded-full bg-black/40 hover:bg-purple-900/60 border border-white/10 hover:border-purple-500/60 text-gray-400 hover:text-white transition-all flex items-center justify-center", children: /* @__PURE__ */ e(De, { className: "w-4 h-4" }) })
    ] }),
    /* @__PURE__ */ r("div", { className: "p-6 border-b border-purple-500/10 shrink-0 bg-black/20", children: [
      /* @__PURE__ */ e("label", { className: "text-[11px] font-bold text-purple-300/60 uppercase tracking-widest mb-3 block", children: "Save Current Canvas" }),
      /* @__PURE__ */ r("div", { className: "flex space-x-3", children: [
        /* @__PURE__ */ e(
          "input",
          {
            type: "text",
            placeholder: "Workflow Name...",
            value: d,
            onChange: (P) => m(P.target.value),
            onKeyDown: (P) => P.key === "Enter" && L(),
            className: "flex-1 bg-black/40 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-gray-200 focus:outline-none focus:border-purple-500/60 focus:bg-white/5 transition-all placeholder-gray-600"
          }
        ),
        /* @__PURE__ */ r(
          "button",
          {
            onClick: L,
            disabled: !d.trim() || o.length === 0 || k,
            className: "flex items-center px-5 py-2.5 bg-purple-600 hover:bg-purple-500 disabled:bg-purple-900/50 disabled:text-purple-300/50 disabled:cursor-not-allowed text-white text-sm font-bold rounded-xl transition-all shadow-[0_0_20px_rgba(168,85,247,0.4)] disabled:shadow-none hover:shadow-[0_0_25px_rgba(168,85,247,0.6)]",
            children: [
              /* @__PURE__ */ e(Dr, { className: "w-4 h-4 mr-2" }),
              k ? "Saving..." : "Save"
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ e("div", { className: "flex-1 overflow-y-auto p-6 space-y-3 custom-scrollbar bg-black/40", children: c.length === 0 ? /* @__PURE__ */ r("div", { className: "h-full flex flex-col items-center justify-center text-purple-200/50 space-y-4", children: [
      /* @__PURE__ */ e("div", { className: "w-16 h-16 rounded-full border border-dashed border-purple-500/30 flex items-center justify-center bg-purple-500/5", children: /* @__PURE__ */ e(oo, { className: "w-8 h-8 text-purple-400/50" }) }),
      /* @__PURE__ */ e("p", { className: "text-sm font-medium tracking-wide", children: "No saved workflows yet." })
    ] }) : c.map((P) => /* @__PURE__ */ r(
      "div",
      {
        onClick: () => N(P),
        className: "group flex items-center justify-between p-4 bg-gradient-to-r from-white/[0.02] to-black/40 border border-white/5 rounded-2xl hover:border-purple-500/40 hover:from-purple-500/[0.05] cursor-pointer transition-all shadow-[0_0_15px_rgba(0,0,0,0.2)] hover:shadow-[0_0_20px_rgba(168,85,247,0.15)]",
        children: [
          /* @__PURE__ */ r("div", { children: [
            /* @__PURE__ */ e("h3", { className: "font-bold text-gray-200 group-hover:text-purple-200 transition-colors drop-shadow-sm", children: P.name }),
            /* @__PURE__ */ r("p", { className: "text-[11px] text-gray-500 mt-1.5 font-medium", children: [
              P.nodes.length,
              " nodes • ",
              /* @__PURE__ */ e("span", { className: "text-purple-300/50", children: P.date })
            ] })
          ] }),
          /* @__PURE__ */ r("div", { className: "flex items-center opacity-0 group-hover:opacity-100 transition-opacity gap-1", children: [
            /* @__PURE__ */ e(
              "button",
              {
                onClick: (V) => O(P.id, V),
                className: "w-8 h-8 flex items-center justify-center text-gray-400 hover:text-cyan-300 hover:bg-cyan-500/20 rounded-full transition-all border border-transparent hover:border-cyan-500/30",
                title: "Open in new tab",
                children: /* @__PURE__ */ e(Br, { className: "w-3.5 h-3.5" })
              }
            ),
            /* @__PURE__ */ e("div", { className: "w-px h-4 bg-white/10 mx-1" }),
            /* @__PURE__ */ e(
              "button",
              {
                onClick: (V) => E(P.id, V),
                className: "w-8 h-8 flex items-center justify-center text-gray-400 hover:text-rose-400 hover:bg-rose-500/20 rounded-full transition-all border border-transparent hover:border-rose-500/30",
                children: /* @__PURE__ */ e(Mt, { className: "w-3.5 h-3.5" })
              }
            )
          ] })
        ]
      },
      P.id
    )) })
  ] }) }) : null;
}
const hn = () => {
  const [t, a] = x([]), [o, s] = x(""), [i, l] = x(""), [c, h] = x(""), [d, m] = x(!1), [k, M] = x(null);
  we(() => {
    g();
  }, []);
  const g = async () => {
    try {
      const N = await fetch("/api/llm/api/ollama-models");
      if (N.ok) {
        const E = ((await N.json()).models || []).map((P) => ({
          name: P,
          size: 0,
          family: "unknown"
        }));
        a(E), E.length > 0 && s(E[0].name);
      }
    } catch (N) {
      console.error("Failed to fetch Ollama models", N);
    }
  }, L = async () => {
    if (!(!i.trim() || !o)) {
      m(!0), h(""), M(null);
      try {
        const N = await fetch("/api/llm/generate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ model: o, prompt: i, stream: !1 })
        }), O = await N.json();
        if (!N.ok) throw new Error(O.error || "Generation failed");
        h(O.response || "");
      } catch (N) {
        M(N.message || "Error communicating with local LLM");
      } finally {
        m(!1);
      }
    }
  };
  return /* @__PURE__ */ r("div", { className: "flex flex-col w-full max-w-sm bg-black/80 backdrop-blur-xl border border-violet-500/30 rounded-2xl overflow-hidden shadow-[0_0_40px_rgba(139,92,246,0.15)]", children: [
    /* @__PURE__ */ r("div", { className: "px-4 py-3 border-b border-violet-500/20 bg-gradient-to-r from-violet-900/40 to-transparent flex items-center justify-between", children: [
      /* @__PURE__ */ r("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ e(so, { className: "w-5 h-5 text-violet-400 drop-shadow-[0_0_8px_rgba(139,92,246,0.5)]" }),
        /* @__PURE__ */ e("h3", { className: "text-white font-bold text-sm tracking-wide", children: "Local LLM Node" })
      ] }),
      /* @__PURE__ */ e("button", { onClick: g, className: "text-gray-400 hover:text-white transition-colors", children: /* @__PURE__ */ e(_t, { className: "w-3.5 h-3.5" }) })
    ] }),
    /* @__PURE__ */ r("div", { className: "p-4 space-y-4", children: [
      /* @__PURE__ */ r("div", { className: "space-y-1", children: [
        /* @__PURE__ */ e("label", { className: "text-xs font-semibold text-gray-400 uppercase tracking-wider", children: "Model" }),
        /* @__PURE__ */ r(
          "select",
          {
            value: o,
            onChange: (N) => s(N.target.value),
            className: "w-full bg-white/5 border border-white/10 rounded-lg text-sm px-3 py-2 text-white focus:outline-none focus:border-violet-500/50 transition-colors",
            children: [
              t.map((N) => /* @__PURE__ */ e("option", { value: N.name, className: "bg-gray-900", children: N.name }, N.name)),
              t.length === 0 && /* @__PURE__ */ e("option", { value: "", disabled: !0, children: "No models found" })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ r("div", { className: "space-y-1", children: [
        /* @__PURE__ */ e("label", { className: "text-xs font-semibold text-gray-400 uppercase tracking-wider", children: "Prompt" }),
        /* @__PURE__ */ e(
          "textarea",
          {
            value: i,
            onChange: (N) => l(N.target.value),
            placeholder: "Ask the local model...",
            rows: 3,
            className: "w-full bg-white/5 border border-white/10 rounded-lg text-sm px-3 py-2 text-white focus:outline-none focus:border-violet-500/50 transition-colors resize-none"
          }
        )
      ] }),
      /* @__PURE__ */ r(
        "button",
        {
          onClick: L,
          disabled: d || !o || !i.trim(),
          className: "w-full flex items-center justify-center gap-2 py-2 rounded-lg font-bold text-sm bg-violet-600/30 text-violet-200 border border-violet-500/50 hover:bg-violet-600/50 hover:shadow-[0_0_15px_rgba(139,92,246,0.4)] disabled:opacity-50 transition-all",
          children: [
            d ? /* @__PURE__ */ e(_t, { className: "w-4 h-4 animate-spin" }) : /* @__PURE__ */ e(Gr, { className: "w-4 h-4" }),
            d ? "Generating..." : "Execute Prompt"
          ]
        }
      ),
      k && /* @__PURE__ */ e("div", { className: "text-xs text-red-400 bg-red-900/20 border border-red-500/30 rounded-lg px-3 py-2", children: k }),
      c && /* @__PURE__ */ r("div", { className: "mt-2 space-y-1", children: [
        /* @__PURE__ */ e("label", { className: "text-xs font-semibold text-violet-400 uppercase tracking-wider", children: "Output" }),
        /* @__PURE__ */ e("div", { className: "w-full bg-black/40 border border-violet-500/20 rounded-lg text-xs px-3 py-2 text-gray-300 max-h-40 overflow-y-auto whitespace-pre-wrap", children: c })
      ] })
    ] })
  ] });
}, un = () => {
  const [t, a] = x([
    { id: "w1", name: "GPU Cluster Alpha", ip: "192.168.1.100", status: "online", vram: "24GB" },
    { id: "w2", name: "Mac Studio Render", ip: "192.168.1.105", status: "busy", vram: "128GB Unified" }
  ]);
  return /* @__PURE__ */ r("div", { className: "flex flex-col w-full max-w-sm bg-black/80 backdrop-blur-xl border border-sky-500/30 rounded-2xl overflow-hidden shadow-[0_0_40px_rgba(14,165,233,0.15)]", children: [
    /* @__PURE__ */ r("div", { className: "px-4 py-3 border-b border-sky-500/20 bg-gradient-to-r from-sky-900/40 to-transparent flex items-center justify-between", children: [
      /* @__PURE__ */ r("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ e(no, { className: "w-5 h-5 text-sky-400 drop-shadow-[0_0_8px_rgba(14,165,233,0.5)]" }),
        /* @__PURE__ */ e("h3", { className: "text-white font-bold text-sm tracking-wide", children: "Remote Sync" })
      ] }),
      /* @__PURE__ */ e("button", { className: "text-gray-400 hover:text-white transition-colors", children: /* @__PURE__ */ e($r, { className: "w-4 h-4" }) })
    ] }),
    /* @__PURE__ */ r("div", { className: "p-3 space-y-2", children: [
      t.map((o) => /* @__PURE__ */ r("div", { className: "group flex items-center justify-between p-3 rounded-xl border border-white/5 bg-white/[0.02] hover:bg-sky-500/10 hover:border-sky-500/30 transition-all cursor-pointer", children: [
        /* @__PURE__ */ r("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ r("div", { className: "relative", children: [
            /* @__PURE__ */ e(lo, { className: `w-8 h-8 ${o.status === "online" ? "text-sky-400" : o.status === "busy" ? "text-amber-400" : "text-gray-600"}` }),
            /* @__PURE__ */ e("div", { className: `absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-black ${o.status === "online" ? "bg-green-500 shadow-[0_0_5px_#22c55e]" : o.status === "busy" ? "bg-amber-500" : "bg-gray-500"}` })
          ] }),
          /* @__PURE__ */ r("div", { className: "flex flex-col", children: [
            /* @__PURE__ */ e("span", { className: "text-sm font-bold text-white group-hover:text-sky-300 transition-colors", children: o.name }),
            /* @__PURE__ */ r("div", { className: "flex items-center gap-2 text-[10px] text-gray-400 font-mono", children: [
              /* @__PURE__ */ e(io, { className: "w-3 h-3" }),
              " ",
              o.ip
            ] })
          ] })
        ] }),
        /* @__PURE__ */ r("div", { className: "flex flex-col items-end gap-1", children: [
          /* @__PURE__ */ e("span", { className: "text-[10px] font-bold text-sky-200/50 bg-sky-900/30 px-1.5 py-0.5 rounded uppercase tracking-wider", children: o.vram }),
          /* @__PURE__ */ e("button", { className: "opacity-0 group-hover:opacity-100 transition-opacity text-sky-400 hover:text-white mt-1", children: /* @__PURE__ */ e(Rr, { className: "w-4 h-4" }) })
        ] })
      ] }, o.id)),
      t.length === 0 && /* @__PURE__ */ e("div", { className: "py-6 text-center text-gray-500 text-sm", children: "No remote workers connected." })
    ] })
  ] });
};
function js(...t) {
  return pt(mt(t));
}
const Is = Vt(
  ({ className: t, variant: a = "primary", size: o = "default", isLoading: s = !1, leftIcon: i, rightIcon: l, children: c, disabled: h, ...d }, m) => /* @__PURE__ */ r(
    "button",
    {
      ref: m,
      disabled: h || s,
      className: js(
        "inline-flex items-center justify-center whitespace-nowrap rounded-ms text-[11px] font-black uppercase tracking-[0.15em] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ms-primary focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-40 active:scale-[0.98] select-none",
        {
          "bg-gradient-to-tr from-ms-primary to-ms-secondary text-white hover:shadow-xl hover:shadow-ms-primary/30 border border-white/10": a === "primary",
          "bg-ms-secondary text-white hover:opacity-90 shadow-lg shadow-ms-secondary/20": a === "secondary",
          "border border-ms-border bg-white/5 hover:bg-white/10 text-ms-text-secondary hover:text-ms-text backdrop-blur-sm": a === "outline",
          "hover:bg-white/5 hover:text-ms-text text-ms-text-secondary": a === "ghost",
          "bg-red-500/10 text-red-400 hover:bg-red-500/20 border border-red-500/20": a === "danger",
          "h-11 px-8 py-2": o === "default",
          "h-9 rounded-lg px-4 text-[10px]": o === "sm",
          "h-14 rounded-2xl px-12 text-sm": o === "lg",
          "h-11 w-11 p-0": o === "icon"
        },
        t
      ),
      ...d,
      children: [
        s && /* @__PURE__ */ e(Ue, { className: "mr-2 h-3.5 w-3.5 animate-spin" }),
        !s && i && /* @__PURE__ */ e("span", { className: "mr-2 opacity-80", children: i }),
        /* @__PURE__ */ e("span", { className: "relative z-10", children: c }),
        !s && l && /* @__PURE__ */ e("span", { className: "ml-2 opacity-80", children: l })
      ]
    }
  )
);
Is.displayName = "Button";
function Rs(...t) {
  return pt(mt(t));
}
const $s = Vt(
  ({ className: t, type: a = "text", icon: o, error: s, ...i }, l) => /* @__PURE__ */ r("div", { className: "relative flex items-center w-full", children: [
    o && /* @__PURE__ */ e("div", { className: "absolute left-3 text-slate-500 pointer-events-none", children: o }),
    /* @__PURE__ */ e(
      "input",
      {
        type: a,
        className: Rs(
          "flex h-10 w-full rounded-lg border border-ms-border bg-ms-app/50 px-4 py-2 text-sm text-ms-text placeholder:text-ms-text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ms-primary/50 disabled:cursor-not-allowed disabled:opacity-50 transition-all",
          o && "pl-11",
          s && "border-ms-error focus-visible:ring-ms-error/50",
          t
        ),
        ref: l,
        ...i
      }
    )
  ] })
);
$s.displayName = "Input";
function Sr(...t) {
  return pt(mt(t));
}
const Ls = Vt(
  ({ className: t, checked: a, onCheckedChange: o, disabled: s, ...i }, l) => /* @__PURE__ */ r(
    "button",
    {
      type: "button",
      role: "switch",
      "aria-checked": a,
      disabled: s,
      onClick: () => o == null ? void 0 : o(!a),
      className: Sr(
        "peer inline-flex h-[24px] w-[44px] shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ms-primary focus-visible:ring-offset-2 focus-visible:ring-offset-ms-bg disabled:cursor-not-allowed disabled:opacity-50",
        a ? "bg-ms-primary shadow-[0_0_10px_var(--ms-accent-glow)]" : "bg-ms-app border-ms-border",
        t
      ),
      children: [
        /* @__PURE__ */ e(
          "input",
          {
            type: "checkbox",
            className: "sr-only",
            ref: l,
            checked: a,
            onChange: (c) => o == null ? void 0 : o(c.target.checked),
            disabled: s,
            ...i
          }
        ),
        /* @__PURE__ */ e(
          "span",
          {
            className: Sr(
              "pointer-events-none block h-5 w-5 rounded-full bg-white shadow-lg ring-0 transition-transform",
              a ? "translate-x-5" : "translate-x-0"
            )
          }
        )
      ]
    }
  )
);
Ls.displayName = "Switch";
function it(...t) {
  return pt(mt(t));
}
const Es = Je.forwardRef(
  ({ className: t, ...a }, o) => /* @__PURE__ */ e(
    "div",
    {
      ref: o,
      className: it("rounded-[32px] border border-ms-border bg-ms-glass text-ms-text shadow-[0_30px_100px_-20px_rgba(0,0,0,0.5)] backdrop-blur-3xl relative overflow-hidden transition-all duration-500 hover:shadow-[0_40px_120px_-20px_var(--ms-accent-glow)] group", t),
      ...a,
      children: /* @__PURE__ */ e("div", { className: "absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none" })
    }
  )
);
Es.displayName = "Card";
const Fs = Je.forwardRef(
  ({ className: t, ...a }, o) => /* @__PURE__ */ e(
    "div",
    {
      ref: o,
      className: it("flex flex-col space-y-1.5 p-6", t),
      ...a
    }
  )
);
Fs.displayName = "CardHeader";
const Os = Je.forwardRef(
  ({ className: t, ...a }, o) => /* @__PURE__ */ e(
    "h3",
    {
      ref: o,
      className: it("font-semibold leading-none tracking-tight text-white", t),
      ...a
    }
  )
);
Os.displayName = "CardTitle";
const zs = Je.forwardRef(
  ({ className: t, ...a }, o) => /* @__PURE__ */ e(
    "p",
    {
      ref: o,
      className: it("text-sm text-slate-400", t),
      ...a
    }
  )
);
zs.displayName = "CardDescription";
const Bs = Je.forwardRef(
  ({ className: t, ...a }, o) => /* @__PURE__ */ e("div", { ref: o, className: it("p-6 pt-0", t), ...a })
);
Bs.displayName = "CardContent";
const Gs = Je.forwardRef(
  ({ className: t, ...a }, o) => /* @__PURE__ */ e(
    "div",
    {
      ref: o,
      className: it("flex items-center p-6 pt-0", t),
      ...a
    }
  )
);
Gs.displayName = "CardFooter";
function Us(...t) {
  return pt(mt(t));
}
function bn({ className: t, variant: a = "default", ...o }) {
  return /* @__PURE__ */ e(
    "div",
    {
      className: Us(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest transition-colors focus:outline-none focus:ring-2 focus:ring-ms-primary focus:ring-offset-2",
        {
          "border-transparent bg-ms-primary text-ms-text shadow-sm": a === "default",
          "border-transparent bg-ms-app text-ms-text-secondary hover:text-ms-text": a === "secondary",
          "border-transparent bg-ms-error/10 text-ms-error hover:bg-ms-error/20": a === "destructive",
          "border-transparent bg-ms-success/10 text-ms-success hover:bg-ms-success/20": a === "success",
          "text-ms-text-secondary border-ms-border": a === "outline"
        },
        t
      ),
      ...o
    }
  );
}
export {
  Qs as AppLayout,
  Qs as AppLayout_ModusnapFrontendForComfyui,
  Qs as AppPage,
  Qs as AppPage_ModusnapFrontendForComfyui,
  bn as Badge,
  Is as Button,
  Es as Card,
  Bs as CardContent,
  zs as CardDescription,
  Gs as CardFooter,
  Fs as CardHeader,
  Os as CardTitle,
  tn as ClientErrorBoundary,
  rn as ConsoleModal,
  an as ContextMenu,
  on as CustomNode,
  sn as DeterministicSmartEdge,
  Js as GlobalThemeProvider,
  Zs as HDDView,
  Ys as HardwareWidget,
  nn as HelpSupportModal,
  Xs as HuggingFaceHubPanel,
  $s as Input,
  en as ModelLibraryPanel,
  ls as NodeWidgetRenderer,
  ln as NodesManagerModal,
  hn as OllamaWidget,
  un as RemoteDesktopWidget,
  cn as SettingsModal,
  dn as ShortcutsModal,
  Ls as Switch,
  mn as TemplatesModal,
  pn as WorkflowsModal,
  it as cn,
  Wr as defaultTheme,
  qs as useModuSnapTheme
};
