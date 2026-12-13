import e, { createContext as t, forwardRef as n, useCallback as r, useContext as i, useEffect as a, useId as o, useMemo as s, useRef as c, useState as l } from "react";
import { AlertCircle as u, ArrowDown as d, ArrowDownRight as f, ArrowUp as p, ArrowUpDown as m, ArrowUpRight as h, Check as g, CheckCircle2 as _, ChevronDown as v, ChevronLeft as y, ChevronRight as b, FolderOpen as x, Info as S, Loader2 as C, Minus as w, Search as T, TriangleAlert as E, X as D } from "lucide-react";
// \0rolldown/runtime.js
var O = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), k = /* @__PURE__ */ ((e) => typeof require < "u" ? require : typeof Proxy < "u" ? new Proxy(e, { get: (e, t) => (typeof require < "u" ? require : e)[t] }) : e)(function(e) {
	if (typeof require < "u") return require.apply(this, arguments);
	throw Error("Calling `require` for \"" + e + "\" in an environment that doesn't expose the `require` function. See https://rolldown.rs/in-depth/bundling-cjs#require-external-modules for more details.");
}), A = /* @__PURE__ */ O(((e) => {
	e.Fragment = Symbol.for("react.fragment"), e.jsxDEV = void 0;
})), j = /* @__PURE__ */ O(((e) => {
	process.env.NODE_ENV !== "production" && (function() {
		function t(e) {
			if (e == null) return null;
			if (typeof e == "function") return e.$$typeof === A ? null : e.displayName || e.name || null;
			if (typeof e == "string") return e;
			switch (e) {
				case _: return "Fragment";
				case y: return "Profiler";
				case v: return "StrictMode";
				case C: return "Suspense";
				case w: return "SuspenseList";
				case D: return "Activity";
				case O: return "ViewTransition";
			}
			if (typeof e == "object") switch (typeof e.tag == "number" && console.error("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), e.$$typeof) {
				case g: return "Portal";
				case x: return e.displayName || "Context";
				case b: return (e._context.displayName || "Context") + ".Consumer";
				case S:
					var n = e.render;
					return e = e.displayName, e ||= (e = n.displayName || n.name || "", e === "" ? "ForwardRef" : "ForwardRef(" + e + ")");
				case T: return n = e.displayName || null, n === null ? t(e.type) || "Memo" : n;
				case E:
					n = e._payload, e = e._init;
					try {
						return t(e(n));
					} catch {}
			}
			return null;
		}
		function n(e) {
			return "" + e;
		}
		function r(e) {
			try {
				n(e);
				var t = !1;
			} catch {
				t = !0;
			}
			if (t) {
				t = console;
				var r = t.error, i = typeof Symbol == "function" && Symbol.toStringTag && e[Symbol.toStringTag] || e.constructor.name || "Object";
				return r.call(t, "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.", i), n(e);
			}
		}
		function i(e) {
			if (e === _) return "<>";
			if (typeof e == "object" && e && e.$$typeof === E) return "<...>";
			try {
				var n = t(e);
				return n ? "<" + n + ">" : "<...>";
			} catch {
				return "<...>";
			}
		}
		function a() {
			var e = j.A;
			return e === null ? null : e.getOwner();
		}
		function o() {
			return Error("react-stack-top-frame");
		}
		function s(e) {
			if (M.call(e, "key")) {
				var t = Object.getOwnPropertyDescriptor(e, "key").get;
				if (t && t.isReactWarning) return !1;
			}
			return e.key !== void 0;
		}
		function c(e, t) {
			function n() {
				F || (F = !0, console.error("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)", t));
			}
			n.isReactWarning = !0, Object.defineProperty(e, "key", {
				get: n,
				configurable: !0
			});
		}
		function l() {
			var e = t(this.type);
			return I[e] || (I[e] = !0, console.error("Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release.")), e = this.props.ref, e === void 0 ? null : e;
		}
		function u(e, t, n, r, i, a) {
			var o = n.ref;
			return e = {
				$$typeof: h,
				type: e,
				key: t,
				props: n,
				_owner: r
			}, (o === void 0 ? null : o) === null ? Object.defineProperty(e, "ref", {
				enumerable: !1,
				value: null
			}) : Object.defineProperty(e, "ref", {
				enumerable: !1,
				get: l
			}), e._store = {}, Object.defineProperty(e._store, "validated", {
				configurable: !1,
				enumerable: !1,
				writable: !0,
				value: 0
			}), Object.defineProperty(e, "_debugInfo", {
				configurable: !1,
				enumerable: !1,
				writable: !0,
				value: null
			}), Object.defineProperty(e, "_debugStack", {
				configurable: !1,
				enumerable: !1,
				writable: !0,
				value: i
			}), Object.defineProperty(e, "_debugTask", {
				configurable: !1,
				enumerable: !1,
				writable: !0,
				value: a
			}), Object.freeze && (Object.freeze(e.props), Object.freeze(e)), e;
		}
		function d(e, n, i, o, l, d) {
			var p = n.children;
			if (p !== void 0) {
				if (o) {
					if (N(p)) {
						for (o = 0; o < p.length; o++) f(p[o]);
						Object.freeze && Object.freeze(p);
					} else console.error("React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead.");
				} else f(p);
			}
			if (M.call(n, "key")) {
				p = t(e);
				var m = Object.keys(n).filter(function(e) {
					return e !== "key";
				});
				o = 0 < m.length ? "{key: someKey, " + m.join(": ..., ") + ": ...}" : "{key: someKey}", z[p + o] || (m = 0 < m.length ? "{" + m.join(": ..., ") + ": ...}" : "{}", console.error("A props object containing a \"key\" prop is being spread into JSX:\n  let props = %s;\n  <%s {...props} />\nReact keys must be passed directly to JSX without using spread:\n  let props = %s;\n  <%s key={someKey} {...props} />", o, p, m, p), z[p + o] = !0);
			}
			if (p = null, i !== void 0 && (r(i), p = "" + i), s(n) && (r(n.key), p = "" + n.key), "key" in n) for (var h in i = {}, n) h !== "key" && (i[h] = n[h]);
			else i = n;
			return p && c(i, typeof e == "function" ? e.displayName || e.name || "Unknown" : e), u(e, p, i, a(), l, d);
		}
		function f(e) {
			p(e) ? e._store && (e._store.validated = 1) : typeof e == "object" && e && e.$$typeof === E && (e._payload.status === "fulfilled" ? p(e._payload.value) && e._payload.value._store && (e._payload.value._store.validated = 1) : e._store && (e._store.validated = 1));
		}
		function p(e) {
			return typeof e == "object" && !!e && e.$$typeof === h;
		}
		var m = k("react"), h = Symbol.for("react.transitional.element"), g = Symbol.for("react.portal"), _ = Symbol.for("react.fragment"), v = Symbol.for("react.strict_mode"), y = Symbol.for("react.profiler"), b = Symbol.for("react.consumer"), x = Symbol.for("react.context"), S = Symbol.for("react.forward_ref"), C = Symbol.for("react.suspense"), w = Symbol.for("react.suspense_list"), T = Symbol.for("react.memo"), E = Symbol.for("react.lazy"), D = Symbol.for("react.activity"), O = Symbol.for("react.view_transition"), A = Symbol.for("react.client.reference"), j = m.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, M = Object.prototype.hasOwnProperty, N = Array.isArray, P = console.createTask ? console.createTask : function() {
			return null;
		};
		m = { react_stack_bottom_frame: function(e) {
			return e();
		} };
		var F, I = {}, L = m.react_stack_bottom_frame.bind(m, o)(), R = P(i(o)), z = {};
		e.Fragment = _, e.jsxDEV = function(e, t, n, r) {
			var a = 1e4 > j.recentlyCreatedOwnerStacks++;
			if (a) {
				var o = Error.stackTraceLimit;
				Error.stackTraceLimit = 10;
				var s = Error("react-stack-top-frame");
				Error.stackTraceLimit = o;
			} else s = L;
			return d(e, t, n, r, s, a ? P(i(e)) : R);
		};
	})();
})), M = (/* @__PURE__ */ O(((e, t) => {
	t.exports = process.env.NODE_ENV === "production" ? A() : j();
})))(), N = "/app/applet/src/lib/theme/ThemeProvider.tsx", P = [
	{
		id: "cobalt",
		name: "Cobalto Corporativo",
		primaryLight: "#1d4ed8",
		primaryHoverLight: "#1e40af",
		primaryDark: "#3b82f6",
		primaryHoverDark: "#60a5fa",
		foreground: "#ffffff"
	},
	{
		id: "emerald",
		name: "Esmeralda Mineral",
		primaryLight: "#047857",
		primaryHoverLight: "#065f46",
		primaryDark: "#10b981",
		primaryHoverDark: "#34d399",
		foreground: "#ffffff"
	},
	{
		id: "amber",
		name: "Âmbar Industrial",
		primaryLight: "#b45309",
		primaryHoverLight: "#92400e",
		primaryDark: "#f59e0b",
		primaryHoverDark: "#fbbf24",
		foreground: "#ffffff"
	},
	{
		id: "crimson",
		name: "Carmesim Editorial",
		primaryLight: "#be123c",
		primaryHoverLight: "#9f1239",
		primaryDark: "#f43f5e",
		primaryHoverDark: "#fb7185",
		foreground: "#ffffff"
	},
	{
		id: "teal",
		name: "Petróleo Técnico",
		primaryLight: "#0f766e",
		primaryHoverLight: "#115e59",
		primaryDark: "#14b8a6",
		primaryHoverDark: "#2dd4bf",
		foreground: "#ffffff"
	},
	{
		id: "slate",
		name: "Grafite Monocromo",
		primaryLight: "#0f172a",
		primaryHoverLight: "#1e293b",
		primaryDark: "#e2e8f0",
		primaryHoverDark: "#ffffff",
		foreground: "#ffffff"
	}
], F = {
	mode: "light",
	primaryColor: "#1d4ed8",
	radiusBase: 8,
	density: "comfortable",
	presetId: "cobalt"
}, I = "vertice-ui-theme-v1", L = t(null);
function R(e, t) {
	let n = e.replace("#", "");
	if (n.length !== 6 && n.length !== 3) return `rgba(29, 78, 216, ${t})`;
	let r = n.length === 3 ? n.split("").map((e) => e + e).join("") : n, i = parseInt(r.slice(0, 2), 16), a = parseInt(r.slice(2, 4), 16), o = parseInt(r.slice(4, 6), 16);
	return Number.isNaN(i) || Number.isNaN(a) || Number.isNaN(o) ? `rgba(29, 78, 216, ${t})` : `rgba(${i}, ${a}, ${o}, ${t})`;
}
function z(e) {
	let t = e.replace("#", "");
	if (t.length !== 6) return "#ffffff";
	let n = parseInt(t.slice(0, 2), 16), r = parseInt(t.slice(2, 4), 16), i = parseInt(t.slice(4, 6), 16);
	return (.299 * n + .587 * r + .114 * i) / 255 > .62 ? "#0f172a" : "#ffffff";
}
function B(e, t) {
	let n = e.replace("#", "");
	if (n.length !== 6) return e;
	let r = (e) => Math.max(0, Math.min(255, e));
	return `#${[
		r(parseInt(n.slice(0, 2), 16) + t),
		r(parseInt(n.slice(2, 4), 16) + t),
		r(parseInt(n.slice(4, 6), 16) + t)
	].map((e) => e.toString(16).padStart(2, "0")).join("")}`;
}
function ee({ children: e, defaultTheme: t, persist: n = !0 }) {
	let [r, i] = l(() => {
		if (n && typeof window < "u") try {
			let e = window.localStorage.getItem(I);
			if (e) return {
				...F,
				...t,
				...JSON.parse(e)
			};
		} catch {}
		return {
			...F,
			...t
		};
	});
	a(() => {
		let e = document.documentElement;
		r.mode === "dark" ? e.classList.add("dark") : e.classList.remove("dark");
		let t = P.find((e) => e.id === r.presetId), i = t ? r.mode === "dark" ? t.primaryDark : t.primaryLight : r.primaryColor, a = t ? r.mode === "dark" ? t.primaryHoverDark : t.primaryHoverLight : B(r.primaryColor, r.mode === "dark" ? 18 : -18), o = z(i);
		if (e.style.setProperty("--ui-primary", i), e.style.setProperty("--ui-primary-hover", a), e.style.setProperty("--ui-primary-soft", R(i, r.mode === "dark" ? .16 : .1)), e.style.setProperty("--ui-primary-foreground", o), e.style.setProperty("--ui-ring", i), e.style.setProperty("--ui-radius-base", `${r.radiusBase}px`), n) try {
			window.localStorage.setItem(I, JSON.stringify(r));
		} catch {}
		try {
			document.querySelectorAll("iframe[data-vertice-preview=\"true\"]").forEach((e) => {
				e.contentWindow?.postMessage({
					type: "VERTICE_THEME_SYNC",
					theme: r
				}, "*");
			});
		} catch {}
	}, [r, n]), a(() => {
		let e = (e) => {
			e.data && e.data.type === "VERTICE_THEME_SYNC" && e.data.theme && i(e.data.theme);
		}, t = (e) => {
			if (e.key === I && e.newValue) try {
				i(JSON.parse(e.newValue));
			} catch {}
		};
		return window.addEventListener("message", e), window.addEventListener("storage", t), () => {
			window.removeEventListener("message", e), window.removeEventListener("storage", t);
		};
	}, []);
	let o = s(() => ({
		theme: r,
		setMode: (e) => i((t) => ({
			...t,
			mode: e
		})),
		toggleMode: () => i((e) => ({
			...e,
			mode: e.mode === "light" ? "dark" : "light"
		})),
		setPreset: (e) => {
			let t = P.find((t) => t.id === e);
			t && i((n) => ({
				...n,
				presetId: e,
				primaryColor: n.mode === "dark" ? t.primaryDark : t.primaryLight
			}));
		},
		setPrimaryColor: (e) => {
			i((t) => ({
				...t,
				presetId: "custom",
				primaryColor: e
			}));
		},
		setRadiusBase: (e) => {
			i((t) => ({
				...t,
				radiusBase: e
			}));
		},
		setDensity: (e) => {
			i((t) => ({
				...t,
				density: e
			}));
		},
		resetTheme: () => i(F),
		exportCssTokens: () => {
			let e = P.find((e) => e.id === r.presetId), t = e ? e.primaryLight : r.primaryColor, n = e ? e.primaryHoverLight : B(r.primaryColor, -18), i = e ? e.primaryDark : B(r.primaryColor, 24), a = e ? e.primaryHoverDark : B(r.primaryColor, 42);
			return `:root {
  --ui-primary: ${t};
  --ui-primary-hover: ${n};
  --ui-primary-soft: ${R(t, .1)};
  --ui-primary-foreground: ${z(t)};
  --ui-radius-base: ${r.radiusBase}px;
  --ui-bg: #f8fafc;
  --ui-surface: #ffffff;
  --ui-text: #0f172a;
  --ui-border: #e2e8f0;
}

.dark {
  --ui-primary: ${i};
  --ui-primary-hover: ${a};
  --ui-primary-soft: ${R(i, .16)};
  --ui-primary-foreground: ${z(i)};
  --ui-bg: #0b0f17;
  --ui-surface: #111827;
  --ui-text: #f8fafc;
  --ui-border: #1e293b;
}`;
		}
	}), [r]);
	return /* @__PURE__ */ (0, M.jsxDEV)(L.Provider, {
		value: o,
		children: e
	}, void 0, !1, {
		fileName: N,
		lineNumber: 313,
		columnNumber: 10
	}, this);
}
function te() {
	let e = i(L);
	if (!e) throw Error("useTheme deve ser usado dentro de um ThemeProvider");
	return e;
}
// src/lib/utils/cn.ts
function V(...e) {
	let t = [];
	for (let n of e) if (n) {
		if (typeof n == "string" || typeof n == "number") t.push(String(n));
		else if (typeof n == "object") for (let [e, r] of Object.entries(n)) r && t.push(e);
	}
	return t.join(" ");
}
// src/lib/components/Button.tsx
var H = "/app/applet/src/lib/components/Button.tsx", ne = {
	sm: "h-8 px-3 text-xs gap-1.5",
	md: "h-10 px-4 text-sm gap-2",
	lg: "h-11 px-5 text-sm gap-2"
};
function re(e) {
	switch (e) {
		case "primary": return {
			isCustom: !1,
			token: "primary"
		};
		case "success": return {
			isCustom: !1,
			token: "success"
		};
		case "warning": return {
			isCustom: !1,
			token: "warning"
		};
		case "danger": return {
			isCustom: !1,
			token: "danger"
		};
		case "info": return {
			isCustom: !1,
			token: "info"
		};
		case "neutral": return {
			isCustom: !1,
			token: "neutral"
		};
		default: return {
			isCustom: !0,
			token: "custom",
			style: { "--btn-custom": e }
		};
	}
}
var ie = n(({ variant: e = "solid", color: t = "primary", size: n = "md", loading: r = !1, disabled: i, leftIcon: a, rightIcon: o, fullWidth: s = !1, className: c, children: l, style: u, type: d = "button", ...f }, p) => {
	let m = i || r, { isCustom: h, token: g, style: _ } = re(t), v = "";
	if (h) v = e === "solid" ? "bg-[var(--btn-custom)] text-white hover:opacity-90 border border-transparent shadow-[var(--ui-shadow-sm)]" : e === "outline" ? "bg-transparent border border-[var(--btn-custom)] text-[var(--btn-custom)] hover:bg-[color-mix(in_srgb,var(--btn-custom)_10%,transparent)]" : e === "soft" ? "bg-[color-mix(in_srgb,var(--btn-custom)_12%,transparent)] text-[var(--btn-custom)] border border-transparent hover:bg-[color-mix(in_srgb,var(--btn-custom)_20%,transparent)]" : e === "ghost" ? "bg-transparent text-[var(--btn-custom)] border border-transparent hover:bg-[color-mix(in_srgb,var(--btn-custom)_10%,transparent)]" : "bg-transparent text-[var(--btn-custom)] underline-offset-4 hover:underline border border-transparent px-1";
	else if (g === "neutral") v = e === "solid" ? "bg-[var(--ui-text)] text-[var(--ui-bg)] hover:opacity-90 border border-transparent shadow-[var(--ui-shadow-sm)]" : e === "outline" ? "bg-[var(--ui-surface)] text-[var(--ui-text)] border border-[var(--ui-border-strong)] hover:bg-[var(--ui-surface-subtle)]" : e === "soft" ? "bg-[var(--ui-surface-subtle)] text-[var(--ui-text)] border border-transparent hover:bg-[var(--ui-border)]" : e === "ghost" ? "bg-transparent text-[var(--ui-text-secondary)] border border-transparent hover:bg-[var(--ui-surface-subtle)] hover:text-[var(--ui-text)]" : "bg-transparent text-[var(--ui-text)] underline-offset-4 hover:underline border border-transparent px-1";
	else if (g === "primary") v = e === "solid" ? "bg-[var(--ui-primary)] text-[var(--ui-primary-foreground)] hover:bg-[var(--ui-primary-hover)] border border-transparent shadow-[var(--ui-shadow-sm)]" : e === "outline" ? "bg-transparent text-[var(--ui-primary)] border border-[var(--ui-primary)] hover:bg-[var(--ui-primary-soft)]" : e === "soft" ? "bg-[var(--ui-primary-soft)] text-[var(--ui-primary)] border border-transparent hover:opacity-85" : e === "ghost" ? "bg-transparent text-[var(--ui-primary)] border border-transparent hover:bg-[var(--ui-primary-soft)]" : "bg-transparent text-[var(--ui-primary)] underline-offset-4 hover:underline border border-transparent px-1";
	else {
		let t = `var(--ui-${g})`, n = `var(--ui-${g}-soft)`, r = `var(--ui-${g}-text)`;
		v = e === "solid" ? `bg-[${t}] text-white hover:opacity-90 border border-transparent shadow-[var(--ui-shadow-sm)]` : e === "outline" ? `bg-transparent text-[${r}] border border-[${t}] hover:bg-[${n}]` : e === "soft" ? `bg-[${n}] text-[${r}] border border-transparent hover:opacity-85` : e === "ghost" ? `bg-transparent text-[${r}] border border-transparent hover:bg-[${n}]` : `bg-transparent text-[${r}] underline-offset-4 hover:underline border border-transparent px-1`;
	}
	let y = !h && g !== "neutral" && g !== "primary" ? {
		"--btn-sem": `var(--ui-${g})`,
		"--btn-sem-soft": `var(--ui-${g}-soft)`,
		"--btn-sem-text": `var(--ui-${g}-text)`
	} : void 0;
	return !h && g !== "neutral" && g !== "primary" && (v = e === "solid" ? "bg-[var(--btn-sem)] text-white hover:opacity-90 border border-transparent shadow-[var(--ui-shadow-sm)]" : e === "outline" ? "bg-transparent text-[var(--btn-sem-text)] border border-[var(--btn-sem)] hover:bg-[var(--btn-sem-soft)]" : e === "soft" ? "bg-[var(--btn-sem-soft)] text-[var(--btn-sem-text)] border border-transparent hover:opacity-85" : e === "ghost" ? "bg-transparent text-[var(--btn-sem-text)] border border-transparent hover:bg-[var(--btn-sem-soft)]" : "bg-transparent text-[var(--btn-sem-text)] underline-offset-4 hover:underline border border-transparent px-1"), /* @__PURE__ */ (0, M.jsxDEV)("button", {
		ref: p,
		type: d,
		disabled: m,
		"aria-busy": r || void 0,
		style: {
			..._,
			...y,
			...u
		},
		className: V("inline-flex items-center justify-center font-medium whitespace-nowrap shrink-0 select-none", "rounded-[var(--ui-radius-md)] transition-all duration-150 ease-[cubic-bezier(0.16,1,0.3,1)]", "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ui-ring)]", "disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98]", ne[n], v, s && "w-full", c),
		...f,
		children: [
			r ? /* @__PURE__ */ (0, M.jsxDEV)(C, {
				className: "h-4 w-4 animate-spin shrink-0",
				"aria-hidden": "true"
			}, void 0, !1, {
				fileName: H,
				lineNumber: 192,
				columnNumber: 11
			}, void 0) : a && /* @__PURE__ */ (0, M.jsxDEV)("span", {
				className: "shrink-0 inline-flex items-center",
				children: a
			}, void 0, !1, {
				fileName: H,
				lineNumber: 194,
				columnNumber: 23
			}, void 0),
			l && /* @__PURE__ */ (0, M.jsxDEV)("span", {
				className: "truncate",
				children: l
			}, void 0, !1, {
				fileName: H,
				lineNumber: 196,
				columnNumber: 22
			}, void 0),
			!r && o && /* @__PURE__ */ (0, M.jsxDEV)("span", {
				className: "shrink-0 inline-flex items-center",
				children: o
			}, void 0, !1, {
				fileName: H,
				lineNumber: 198,
				columnNumber: 11
			}, void 0)
		]
	}, void 0, !0, {
		fileName: H,
		lineNumber: 173,
		columnNumber: 7
	}, void 0);
});
ie.displayName = "Button";
function ae({ children: e, className: t }) {
	return /* @__PURE__ */ (0, M.jsxDEV)("div", {
		role: "group",
		className: V("inline-flex items-center [&>*:not(:first-child)]:rounded-l-none [&>*:not(:last-child)]:rounded-r-none [&>*:not(:first-child)]:-ml-px", t),
		children: e
	}, void 0, !1, {
		fileName: H,
		lineNumber: 214,
		columnNumber: 5
	}, this);
}
// src/lib/components/Input.tsx
var U = "/app/applet/src/lib/components/Input.tsx", oe = {
	sm: "h-8 text-xs px-2.5",
	md: "h-10 text-sm px-3",
	lg: "h-11 text-sm px-3.5"
}, se = n(({ label: e, helperText: t, errorText: n, status: r = "default", size: i = "md", leftAddon: a, rightAddon: s, clearable: c = !1, onClear: l, containerClassName: u, className: d, id: f, value: p, required: m, disabled: h, ...g }, _) => {
	let v = o(), y = f || v, b = `${y}-msg`, x = n ? "error" : r, S = p != null && String(p).length > 0, C = x === "error" ? "border-[var(--ui-danger)] focus-within:ring-2 focus-within:ring-[var(--ui-danger-soft)]" : x === "success" ? "border-[var(--ui-success)] focus-within:ring-2 focus-within:ring-[var(--ui-success-soft)]" : "border-[var(--ui-border-strong)] hover:border-[var(--ui-text-muted)] focus-within:border-[var(--ui-primary)] focus-within:ring-2 focus-within:ring-[var(--ui-primary-soft)]";
	return /* @__PURE__ */ (0, M.jsxDEV)("div", {
		className: V("flex flex-col gap-1.5 w-full", u),
		children: [
			e && /* @__PURE__ */ (0, M.jsxDEV)("label", {
				htmlFor: y,
				className: "text-xs font-medium text-[var(--ui-text-secondary)] flex items-center gap-1",
				children: [/* @__PURE__ */ (0, M.jsxDEV)("span", { children: e }, void 0, !1, {
					fileName: U,
					lineNumber: 69,
					columnNumber: 13
				}, void 0), m && /* @__PURE__ */ (0, M.jsxDEV)("span", {
					className: "text-[var(--ui-danger)]",
					"aria-hidden": "true",
					children: "*"
				}, void 0, !1, {
					fileName: U,
					lineNumber: 71,
					columnNumber: 15
				}, void 0)]
			}, void 0, !0, {
				fileName: U,
				lineNumber: 65,
				columnNumber: 11
			}, void 0),
			/* @__PURE__ */ (0, M.jsxDEV)("div", {
				className: V("flex items-center w-full bg-[var(--ui-surface)] border rounded-[var(--ui-radius-md)] transition-all duration-150", C, h && "opacity-55 bg-[var(--ui-surface-subtle)] cursor-not-allowed"),
				children: [
					a && /* @__PURE__ */ (0, M.jsxDEV)("span", {
						className: "pl-3 text-[var(--ui-text-muted)] shrink-0 inline-flex items-center",
						children: a
					}, void 0, !1, {
						fileName: U,
						lineNumber: 86,
						columnNumber: 13
					}, void 0),
					/* @__PURE__ */ (0, M.jsxDEV)("input", {
						ref: _,
						id: y,
						value: p,
						disabled: h,
						required: m,
						"aria-invalid": x === "error" || void 0,
						"aria-describedby": n || t ? b : void 0,
						className: V("w-full bg-transparent text-[var(--ui-text)] placeholder:text-[var(--ui-text-muted)] focus:outline-none disabled:cursor-not-allowed", oe[i], !!a && "pl-2", !!(s || c && S) && "pr-2", d),
						...g
					}, void 0, !1, {
						fileName: U,
						lineNumber: 91,
						columnNumber: 11
					}, void 0),
					c && S && !h && /* @__PURE__ */ (0, M.jsxDEV)("button", {
						type: "button",
						onClick: l,
						"aria-label": "Limpar campo",
						className: "p-1 mr-1.5 rounded text-[var(--ui-text-muted)] hover:text-[var(--ui-text)] hover:bg-[var(--ui-surface-subtle)] focus-visible:outline-2 focus-visible:outline-[var(--ui-ring)]",
						children: /* @__PURE__ */ (0, M.jsxDEV)(D, {
							className: "h-3.5 w-3.5",
							"aria-hidden": "true"
						}, void 0, !1, {
							fileName: U,
							lineNumber: 116,
							columnNumber: 15
						}, void 0)
					}, void 0, !1, {
						fileName: U,
						lineNumber: 110,
						columnNumber: 13
					}, void 0),
					s && /* @__PURE__ */ (0, M.jsxDEV)("span", {
						className: "pr-3 text-[var(--ui-text-muted)] shrink-0 inline-flex items-center",
						children: s
					}, void 0, !1, {
						fileName: U,
						lineNumber: 121,
						columnNumber: 13
					}, void 0)
				]
			}, void 0, !0, {
				fileName: U,
				lineNumber: 78,
				columnNumber: 9
			}, void 0),
			(n || t) && /* @__PURE__ */ (0, M.jsxDEV)("p", {
				id: b,
				className: V("text-xs", x === "error" ? "text-[var(--ui-danger-text)]" : x === "success" ? "text-[var(--ui-success-text)]" : "text-[var(--ui-text-muted)]"),
				children: n || t
			}, void 0, !1, {
				fileName: U,
				lineNumber: 128,
				columnNumber: 11
			}, void 0)
		]
	}, void 0, !0, {
		fileName: U,
		lineNumber: 63,
		columnNumber: 7
	}, void 0);
});
se.displayName = "Input";
var ce = n(({ label: e, helperText: t, errorText: n, status: r = "default", containerClassName: i, className: a, id: s, required: c, disabled: l, rows: u = 4, ...d }, f) => {
	let p = o(), m = s || p, h = `${m}-msg`, g = n ? "error" : r, _ = g === "error" ? "border-[var(--ui-danger)] focus:ring-2 focus:ring-[var(--ui-danger-soft)]" : g === "success" ? "border-[var(--ui-success)] focus:ring-2 focus:ring-[var(--ui-success-soft)]" : "border-[var(--ui-border-strong)] hover:border-[var(--ui-text-muted)] focus:border-[var(--ui-primary)] focus:ring-2 focus:ring-[var(--ui-primary-soft)]";
	return /* @__PURE__ */ (0, M.jsxDEV)("div", {
		className: V("flex flex-col gap-1.5 w-full", i),
		children: [
			e && /* @__PURE__ */ (0, M.jsxDEV)("label", {
				htmlFor: m,
				className: "text-xs font-medium text-[var(--ui-text-secondary)] flex items-center gap-1",
				children: [/* @__PURE__ */ (0, M.jsxDEV)("span", { children: e }, void 0, !1, {
					fileName: U,
					lineNumber: 193,
					columnNumber: 13
				}, void 0), c && /* @__PURE__ */ (0, M.jsxDEV)("span", {
					className: "text-[var(--ui-danger)]",
					"aria-hidden": "true",
					children: "*"
				}, void 0, !1, {
					fileName: U,
					lineNumber: 195,
					columnNumber: 15
				}, void 0)]
			}, void 0, !0, {
				fileName: U,
				lineNumber: 189,
				columnNumber: 11
			}, void 0),
			/* @__PURE__ */ (0, M.jsxDEV)("textarea", {
				ref: f,
				id: m,
				rows: u,
				disabled: l,
				required: c,
				"aria-invalid": g === "error" || void 0,
				"aria-describedby": n || t ? h : void 0,
				className: V("w-full px-3 py-2.5 text-sm bg-[var(--ui-surface)] text-[var(--ui-text)] placeholder:text-[var(--ui-text-muted)]", "border rounded-[var(--ui-radius-md)] transition-all duration-150 focus:outline-none disabled:opacity-55 disabled:cursor-not-allowed", _, a),
				...d
			}, void 0, !1, {
				fileName: U,
				lineNumber: 202,
				columnNumber: 9
			}, void 0),
			(n || t) && /* @__PURE__ */ (0, M.jsxDEV)("p", {
				id: h,
				className: V("text-xs", g === "error" ? "text-[var(--ui-danger-text)]" : "text-[var(--ui-text-muted)]"),
				children: n || t
			}, void 0, !1, {
				fileName: U,
				lineNumber: 220,
				columnNumber: 11
			}, void 0)
		]
	}, void 0, !0, {
		fileName: U,
		lineNumber: 187,
		columnNumber: 7
	}, void 0);
});
ce.displayName = "Textarea";
// src/lib/components/Select.tsx
var W = "/app/applet/src/lib/components/Select.tsx", le = {
	sm: "h-8 px-2.5 text-xs",
	md: "h-10 px-3 text-sm",
	lg: "h-11 px-3.5 text-sm"
};
function ue({ options: e, value: t, onChange: n, placeholder: r = "Selecionar opção...", label: i, helperText: s, errorText: u, searchable: d = !1, clearable: f = !1, disabled: p = !1, size: m = "md", className: h }) {
	let [_, y] = l(!1), [b, x] = l(""), [S, C] = l(-1), w = c(null), E = c(null), O = o(), k = o(), A = e.find((e) => e.value === t), j = d && b.trim() ? e.filter((e) => e.label.toLowerCase().includes(b.toLowerCase()) || e.description?.toLowerCase().includes(b.toLowerCase())) : e;
	a(() => {
		let e = (e) => {
			w.current && !w.current.contains(e.target) && y(!1);
		};
		return document.addEventListener("mousedown", e), () => document.removeEventListener("mousedown", e);
	}, []), a(() => {
		_ ? (C(Math.max(0, j.findIndex((e) => e.value === t))), d && setTimeout(() => E.current?.focus(), 10)) : x("");
	}, [_, d]);
	let N = (e) => {
		e.disabled || (n?.(e.value), y(!1));
	};
	return /* @__PURE__ */ (0, M.jsxDEV)("div", {
		ref: w,
		className: V("relative flex flex-col gap-1.5 w-full", h),
		onKeyDown: (e) => {
			p || (_ ? e.key === "Escape" ? (e.preventDefault(), y(!1)) : e.key === "ArrowDown" ? (e.preventDefault(), C((e) => e + 1 < j.length ? e + 1 : 0)) : e.key === "ArrowUp" ? (e.preventDefault(), C((e) => e - 1 >= 0 ? e - 1 : j.length - 1)) : e.key === "Enter" && S >= 0 && j[S] && (e.preventDefault(), N(j[S])) : (e.key === "Enter" || e.key === " " || e.key === "ArrowDown") && (e.preventDefault(), y(!0)));
		},
		children: [
			i && /* @__PURE__ */ (0, M.jsxDEV)("label", {
				htmlFor: O,
				className: "text-xs font-medium text-[var(--ui-text-secondary)]",
				children: i
			}, void 0, !1, {
				fileName: W,
				lineNumber: 127,
				columnNumber: 9
			}, this),
			/* @__PURE__ */ (0, M.jsxDEV)("div", {
				className: "relative",
				children: [/* @__PURE__ */ (0, M.jsxDEV)("button", {
					id: O,
					type: "button",
					role: "combobox",
					"aria-expanded": _,
					"aria-controls": k,
					"aria-haspopup": "listbox",
					disabled: p,
					onClick: () => y((e) => !e),
					className: V("w-full flex items-center justify-between gap-2 bg-[var(--ui-surface)] border rounded-[var(--ui-radius-md)] text-left transition-all duration-150", "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ui-ring)]", u ? "border-[var(--ui-danger)]" : _ ? "border-[var(--ui-primary)] ring-2 ring-[var(--ui-primary-soft)]" : "border-[var(--ui-border-strong)] hover:border-[var(--ui-text-muted)]", p && "opacity-55 cursor-not-allowed bg-[var(--ui-surface-subtle)]", le[m]),
					children: [/* @__PURE__ */ (0, M.jsxDEV)("span", {
						className: V("truncate", A ? "text-[var(--ui-text)]" : "text-[var(--ui-text-muted)]"),
						children: A ? A.label : r
					}, void 0, !1, {
						fileName: W,
						lineNumber: 154,
						columnNumber: 11
					}, this), /* @__PURE__ */ (0, M.jsxDEV)("span", {
						className: "flex items-center gap-1 shrink-0 text-[var(--ui-text-muted)]",
						children: [f && A && !p && /* @__PURE__ */ (0, M.jsxDEV)("span", {
							role: "button",
							tabIndex: 0,
							"aria-label": "Limpar seleção",
							onClick: (e) => {
								e.stopPropagation(), n?.("");
							},
							onKeyDown: (e) => {
								(e.key === "Enter" || e.key === " ") && (e.stopPropagation(), n?.(""));
							},
							className: "p-0.5 rounded hover:bg-[var(--ui-surface-subtle)] hover:text-[var(--ui-text)]",
							children: /* @__PURE__ */ (0, M.jsxDEV)(D, {
								className: "h-3.5 w-3.5",
								"aria-hidden": "true"
							}, void 0, !1, {
								fileName: W,
								lineNumber: 180,
								columnNumber: 17
							}, this)
						}, void 0, !1, {
							fileName: W,
							lineNumber: 164,
							columnNumber: 15
						}, this), /* @__PURE__ */ (0, M.jsxDEV)(v, {
							className: V("h-4 w-4 transition-transform duration-150", _ && "rotate-180"),
							"aria-hidden": "true"
						}, void 0, !1, {
							fileName: W,
							lineNumber: 183,
							columnNumber: 13
						}, this)]
					}, void 0, !0, {
						fileName: W,
						lineNumber: 162,
						columnNumber: 11
					}, this)]
				}, void 0, !0, {
					fileName: W,
					lineNumber: 133,
					columnNumber: 9
				}, this), _ && /* @__PURE__ */ (0, M.jsxDEV)("div", {
					className: "absolute z-50 mt-1.5 w-full bg-[var(--ui-surface-elevated)] border border-[var(--ui-border)] rounded-[var(--ui-radius-md)] shadow-[var(--ui-shadow-md)] overflow-hidden",
					children: [d && /* @__PURE__ */ (0, M.jsxDEV)("div", {
						className: "p-2 border-b border-[var(--ui-border)] flex items-center gap-2",
						children: [/* @__PURE__ */ (0, M.jsxDEV)(T, {
							className: "h-3.5 w-3.5 text-[var(--ui-text-muted)] shrink-0",
							"aria-hidden": "true"
						}, void 0, !1, {
							fileName: W,
							lineNumber: 199,
							columnNumber: 17
						}, this), /* @__PURE__ */ (0, M.jsxDEV)("input", {
							ref: E,
							type: "text",
							value: b,
							onChange: (e) => {
								x(e.target.value), C(0);
							},
							placeholder: "Filtrar opções...",
							"aria-label": "Filtrar opções",
							className: "w-full text-xs bg-transparent text-[var(--ui-text)] placeholder:text-[var(--ui-text-muted)] focus:outline-none"
						}, void 0, !1, {
							fileName: W,
							lineNumber: 200,
							columnNumber: 17
						}, this)]
					}, void 0, !0, {
						fileName: W,
						lineNumber: 198,
						columnNumber: 15
					}, this), /* @__PURE__ */ (0, M.jsxDEV)("ul", {
						id: k,
						role: "listbox",
						className: "max-h-60 overflow-y-auto py-1",
						children: j.length === 0 ? /* @__PURE__ */ (0, M.jsxDEV)("li", {
							className: "px-3 py-4 text-xs text-center text-[var(--ui-text-muted)]",
							children: "Nenhuma opção encontrada"
						}, void 0, !1, {
							fileName: W,
							lineNumber: 221,
							columnNumber: 17
						}, this) : j.map((e, n) => {
							let r = e.value === t, i = n === S;
							return /* @__PURE__ */ (0, M.jsxDEV)("li", {
								role: "option",
								"aria-selected": r,
								"aria-disabled": e.disabled,
								onMouseEnter: () => C(n),
								onClick: () => N(e),
								className: V("px-3 py-2 text-sm flex items-center justify-between gap-2 cursor-pointer transition-colors", e.disabled && "opacity-45 cursor-not-allowed", i && !e.disabled && "bg-[var(--ui-surface-subtle)]", r && "text-[var(--ui-primary)] font-medium"),
								children: [/* @__PURE__ */ (0, M.jsxDEV)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, M.jsxDEV)("div", {
										className: "truncate",
										children: e.label
									}, void 0, !1, {
										fileName: W,
										lineNumber: 244,
										columnNumber: 25
									}, this), e.description && /* @__PURE__ */ (0, M.jsxDEV)("div", {
										className: "text-xs text-[var(--ui-text-muted)] truncate",
										children: e.description
									}, void 0, !1, {
										fileName: W,
										lineNumber: 246,
										columnNumber: 27
									}, this)]
								}, void 0, !0, {
									fileName: W,
									lineNumber: 243,
									columnNumber: 23
								}, this), r && /* @__PURE__ */ (0, M.jsxDEV)(g, {
									className: "h-4 w-4 shrink-0 text-[var(--ui-primary)]",
									"aria-hidden": "true"
								}, void 0, !1, {
									fileName: W,
									lineNumber: 251,
									columnNumber: 38
								}, this)]
							}, e.value, !0, {
								fileName: W,
								lineNumber: 229,
								columnNumber: 21
							}, this);
						})
					}, void 0, !1, {
						fileName: W,
						lineNumber: 215,
						columnNumber: 13
					}, this)]
				}, void 0, !0, {
					fileName: W,
					lineNumber: 194,
					columnNumber: 11
				}, this)]
			}, void 0, !0, {
				fileName: W,
				lineNumber: 132,
				columnNumber: 7
			}, this),
			(u || s) && /* @__PURE__ */ (0, M.jsxDEV)("p", {
				className: V("text-xs", u ? "text-[var(--ui-danger-text)]" : "text-[var(--ui-text-muted)]"),
				children: u || s
			}, void 0, !1, {
				fileName: W,
				lineNumber: 262,
				columnNumber: 9
			}, this)
		]
	}, void 0, !0, {
		fileName: W,
		lineNumber: 125,
		columnNumber: 5
	}, this);
}
// src/lib/components/Controls.tsx
var G = "/app/applet/src/lib/components/Controls.tsx";
function K({ checked: e = !1, indeterminate: t = !1, onChange: n, label: r, description: i, disabled: a = !1, color: s = "primary", className: c }) {
	let l = o(), u = s === "primary" ? "var(--ui-primary)" : [
		"success",
		"warning",
		"danger",
		"info"
	].includes(s) ? `var(--ui-${s})` : s === "neutral" ? "var(--ui-text)" : s, d = e || t;
	return /* @__PURE__ */ (0, M.jsxDEV)("label", {
		htmlFor: l,
		className: V("inline-flex items-start gap-2.5 select-none", a ? "opacity-50 cursor-not-allowed" : "cursor-pointer", c),
		children: [/* @__PURE__ */ (0, M.jsxDEV)("span", {
			className: "relative flex items-center justify-center mt-0.5 shrink-0",
			children: [/* @__PURE__ */ (0, M.jsxDEV)("input", {
				id: l,
				type: "checkbox",
				checked: e,
				disabled: a,
				onChange: (e) => n?.(e.target.checked),
				className: "peer sr-only"
			}, void 0, !1, {
				fileName: G,
				lineNumber: 52,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, M.jsxDEV)("span", {
				"aria-hidden": "true",
				style: d ? {
					backgroundColor: u,
					borderColor: u
				} : void 0,
				className: V("h-4 w-4 rounded-[var(--ui-radius-sm)] border flex items-center justify-center transition-all duration-150", "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[var(--ui-ring)]", !d && "bg-[var(--ui-surface)] border-[var(--ui-border-strong)]"),
				children: t ? /* @__PURE__ */ (0, M.jsxDEV)(w, { className: "h-3 w-3 text-white stroke-[3]" }, void 0, !1, {
					fileName: G,
					lineNumber: 74,
					columnNumber: 13
				}, this) : e ? /* @__PURE__ */ (0, M.jsxDEV)(g, { className: "h-3 w-3 text-white stroke-[3]" }, void 0, !1, {
					fileName: G,
					lineNumber: 76,
					columnNumber: 13
				}, this) : null
			}, void 0, !1, {
				fileName: G,
				lineNumber: 60,
				columnNumber: 9
			}, this)]
		}, void 0, !0, {
			fileName: G,
			lineNumber: 51,
			columnNumber: 7
		}, this), (r || i) && /* @__PURE__ */ (0, M.jsxDEV)("span", {
			className: "flex flex-col",
			children: [r && /* @__PURE__ */ (0, M.jsxDEV)("span", {
				className: "text-sm font-medium text-[var(--ui-text)] leading-tight",
				children: r
			}, void 0, !1, {
				fileName: G,
				lineNumber: 83,
				columnNumber: 21
			}, this), i && /* @__PURE__ */ (0, M.jsxDEV)("span", {
				className: "text-xs text-[var(--ui-text-muted)] mt-0.5",
				children: i
			}, void 0, !1, {
				fileName: G,
				lineNumber: 84,
				columnNumber: 27
			}, this)]
		}, void 0, !0, {
			fileName: G,
			lineNumber: 82,
			columnNumber: 9
		}, this)]
	}, void 0, !0, {
		fileName: G,
		lineNumber: 43,
		columnNumber: 5
	}, this);
}
function de({ checked: e, onChange: t, label: n, description: r, disabled: i = !1, size: a = "md", color: s = "primary", className: c }) {
	let l = o(), u = s === "primary" ? "var(--ui-primary)" : [
		"success",
		"warning",
		"danger",
		"info"
	].includes(s) ? `var(--ui-${s})` : s === "neutral" ? "var(--ui-text)" : s, d = a === "sm" ? "w-8 h-4.5" : "w-10 h-5.5", f = a === "sm" ? "h-3.5 w-3.5" : "h-4 w-4", p = a === "sm" ? "translate-x-3.5" : "translate-x-4.5";
	return /* @__PURE__ */ (0, M.jsxDEV)("div", {
		className: V("inline-flex items-center justify-between gap-3", c),
		children: [(n || r) && /* @__PURE__ */ (0, M.jsxDEV)("label", {
			htmlFor: l,
			className: V("flex flex-col select-none", i ? "opacity-50 cursor-not-allowed" : "cursor-pointer"),
			children: [n && /* @__PURE__ */ (0, M.jsxDEV)("span", {
				className: "text-sm font-medium text-[var(--ui-text)]",
				children: n
			}, void 0, !1, {
				fileName: G,
				lineNumber: 139,
				columnNumber: 21
			}, this), r && /* @__PURE__ */ (0, M.jsxDEV)("span", {
				className: "text-xs text-[var(--ui-text-muted)]",
				children: r
			}, void 0, !1, {
				fileName: G,
				lineNumber: 140,
				columnNumber: 27
			}, this)]
		}, void 0, !0, {
			fileName: G,
			lineNumber: 132,
			columnNumber: 9
		}, this), /* @__PURE__ */ (0, M.jsxDEV)("button", {
			id: l,
			type: "button",
			role: "switch",
			"aria-checked": e,
			disabled: i,
			onClick: () => t(!e),
			style: e ? { backgroundColor: u } : void 0,
			className: V("relative inline-flex shrink-0 items-center rounded-full p-0.5 transition-colors duration-150", "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ui-ring)]", !e && "bg-[var(--ui-border-strong)]", i && "opacity-50 cursor-not-allowed", d),
			children: /* @__PURE__ */ (0, M.jsxDEV)("span", {
				"aria-hidden": "true",
				className: V("pointer-events-none inline-block rounded-full bg-white shadow-sm transition-transform duration-150", f, e ? p : "translate-x-0.5")
			}, void 0, !1, {
				fileName: G,
				lineNumber: 160,
				columnNumber: 9
			}, this)
		}, void 0, !1, {
			fileName: G,
			lineNumber: 144,
			columnNumber: 7
		}, this)]
	}, void 0, !0, {
		fileName: G,
		lineNumber: 130,
		columnNumber: 5
	}, this);
}
function fe({ options: e, value: t, onChange: n, name: r, label: i, orientation: a = "vertical", className: s }) {
	let c = o(), l = r || c;
	return /* @__PURE__ */ (0, M.jsxDEV)("fieldset", {
		className: V("flex flex-col gap-2", s),
		children: [i && /* @__PURE__ */ (0, M.jsxDEV)("legend", {
			className: "text-xs font-medium text-[var(--ui-text-secondary)] mb-1",
			children: i
		}, void 0, !1, {
			fileName: G,
			lineNumber: 208,
			columnNumber: 9
		}, this), /* @__PURE__ */ (0, M.jsxDEV)("div", {
			className: V("flex gap-3", a === "vertical" ? "flex-col" : "flex-row flex-wrap"),
			children: e.map((e) => {
				let r = e.value === t;
				return /* @__PURE__ */ (0, M.jsxDEV)("label", {
					className: V("inline-flex items-start gap-2.5 select-none", e.disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"),
					children: [
						/* @__PURE__ */ (0, M.jsxDEV)("input", {
							type: "radio",
							name: l,
							value: e.value,
							checked: r,
							disabled: e.disabled,
							onChange: () => n(e.value),
							className: "peer sr-only"
						}, void 0, !1, {
							fileName: G,
							lineNumber: 228,
							columnNumber: 15
						}, this),
						/* @__PURE__ */ (0, M.jsxDEV)("span", {
							"aria-hidden": "true",
							className: V("mt-0.5 h-4 w-4 rounded-full border flex items-center justify-center shrink-0 transition-all", "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[var(--ui-ring)]", r ? "border-[var(--ui-primary)] border-[5px] bg-white" : "border-[var(--ui-border-strong)] bg-[var(--ui-surface)]")
						}, void 0, !1, {
							fileName: G,
							lineNumber: 237,
							columnNumber: 15
						}, this),
						/* @__PURE__ */ (0, M.jsxDEV)("span", {
							className: "flex flex-col",
							children: [/* @__PURE__ */ (0, M.jsxDEV)("span", {
								className: "text-sm font-medium text-[var(--ui-text)] leading-tight",
								children: e.label
							}, void 0, !1, {
								fileName: G,
								lineNumber: 248,
								columnNumber: 17
							}, this), e.description && /* @__PURE__ */ (0, M.jsxDEV)("span", {
								className: "text-xs text-[var(--ui-text-muted)] mt-0.5",
								children: e.description
							}, void 0, !1, {
								fileName: G,
								lineNumber: 252,
								columnNumber: 19
							}, this)]
						}, void 0, !0, {
							fileName: G,
							lineNumber: 247,
							columnNumber: 15
						}, this)
					]
				}, e.value, !0, {
					fileName: G,
					lineNumber: 221,
					columnNumber: 13
				}, this);
			})
		}, void 0, !1, {
			fileName: G,
			lineNumber: 212,
			columnNumber: 7
		}, this)]
	}, void 0, !0, {
		fileName: G,
		lineNumber: 206,
		columnNumber: 5
	}, this);
}
function pe({ options: e, value: t, onChange: n, size: r = "md", className: i }) {
	return /* @__PURE__ */ (0, M.jsxDEV)("div", {
		role: "tablist",
		className: V("inline-flex items-center p-1 bg-[var(--ui-surface-subtle)] border border-[var(--ui-border)] rounded-[var(--ui-radius-md)] gap-1", i),
		children: e.map((e) => {
			let i = e.value === t;
			return /* @__PURE__ */ (0, M.jsxDEV)("button", {
				type: "button",
				role: "tab",
				"aria-selected": i,
				onClick: () => n(e.value),
				className: V("inline-flex items-center justify-center gap-1.5 font-medium whitespace-nowrap shrink-0 rounded-[var(--ui-radius-sm)] transition-all duration-150", "focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--ui-ring)]", r === "sm" ? "px-2.5 py-1 text-xs" : "px-3 py-1.5 text-xs", i ? "bg-[var(--ui-surface)] text-[var(--ui-text)] shadow-[var(--ui-shadow-sm)]" : "text-[var(--ui-text-muted)] hover:text-[var(--ui-text)]"),
				children: [e.icon && /* @__PURE__ */ (0, M.jsxDEV)("span", {
					className: "shrink-0",
					children: e.icon
				}, void 0, !1, {
					fileName: G,
					lineNumber: 315,
					columnNumber: 26
				}, this), /* @__PURE__ */ (0, M.jsxDEV)("span", { children: e.label }, void 0, !1, {
					fileName: G,
					lineNumber: 316,
					columnNumber: 13
				}, this)]
			}, e.value, !0, {
				fileName: G,
				lineNumber: 300,
				columnNumber: 11
			}, this);
		})
	}, void 0, !1, {
		fileName: G,
		lineNumber: 290,
		columnNumber: 5
	}, this);
}
// src/lib/components/Card.tsx
var q = "/app/applet/src/lib/components/Card.tsx", me = {
	none: "",
	sm: "p-4",
	md: "p-5",
	lg: "p-6"
};
function he({ padding: e = "md", interactive: t = !1, className: n, children: r, ...i }) {
	return /* @__PURE__ */ (0, M.jsxDEV)("div", {
		className: V("bg-[var(--ui-surface)] text-[var(--ui-text)] border border-[var(--ui-border)] rounded-[var(--ui-radius-lg)]", t && "transition-colors duration-150 hover:border-[var(--ui-border-strong)] cursor-pointer", me[e], n),
		...i,
		children: r
	}, void 0, !1, {
		fileName: q,
		lineNumber: 25,
		columnNumber: 5
	}, this);
}
function ge({ className: e, children: t, ...n }) {
	return /* @__PURE__ */ (0, M.jsxDEV)("div", {
		className: V("flex items-start justify-between gap-4 pb-4", e),
		...n,
		children: t
	}, void 0, !1, {
		fileName: q,
		lineNumber: 46,
		columnNumber: 5
	}, this);
}
function _e({ className: e, children: t, ...n }) {
	return /* @__PURE__ */ (0, M.jsxDEV)("h3", {
		className: V("text-base font-semibold text-[var(--ui-text)] tracking-tight", e),
		...n,
		children: t
	}, void 0, !1, {
		fileName: q,
		lineNumber: 58,
		columnNumber: 5
	}, this);
}
function ve({ className: e, children: t, ...n }) {
	return /* @__PURE__ */ (0, M.jsxDEV)("p", {
		className: V("text-xs text-[var(--ui-text-muted)] mt-0.5", e),
		...n,
		children: t
	}, void 0, !1, {
		fileName: q,
		lineNumber: 73,
		columnNumber: 5
	}, this);
}
function ye({ className: e, children: t, ...n }) {
	return /* @__PURE__ */ (0, M.jsxDEV)("div", {
		className: V("text-sm text-[var(--ui-text-secondary)]", e),
		...n,
		children: t
	}, void 0, !1, {
		fileName: q,
		lineNumber: 85,
		columnNumber: 5
	}, this);
}
function be({ className: e, children: t, ...n }) {
	return /* @__PURE__ */ (0, M.jsxDEV)("div", {
		className: V("flex items-center justify-between gap-3 pt-4 mt-4 border-t border-[var(--ui-border)]", e),
		...n,
		children: t
	}, void 0, !1, {
		fileName: q,
		lineNumber: 97,
		columnNumber: 5
	}, this);
}
function xe({ label: e, value: t, delta: n, deltaTrend: r = "neutral", context: i, className: a }) {
	let o = r === "up" ? h : r === "down" ? f : w, s = r === "up" ? "text-[var(--ui-success-text)]" : r === "down" ? "text-[var(--ui-danger-text)]" : "text-[var(--ui-text-muted)]";
	return /* @__PURE__ */ (0, M.jsxDEV)(he, {
		padding: "md",
		className: V("flex flex-col justify-between gap-2", a),
		children: [
			/* @__PURE__ */ (0, M.jsxDEV)("span", {
				className: "text-xs font-medium text-[var(--ui-text-muted)]",
				children: e
			}, void 0, !1, {
				fileName: q,
				lineNumber: 140,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, M.jsxDEV)("div", {
				className: "flex items-baseline justify-between gap-3",
				children: [/* @__PURE__ */ (0, M.jsxDEV)("span", {
					className: "text-2xl font-semibold text-[var(--ui-text)] font-mono tabular-nums tracking-tight",
					children: t
				}, void 0, !1, {
					fileName: q,
					lineNumber: 142,
					columnNumber: 9
				}, this), n && /* @__PURE__ */ (0, M.jsxDEV)("span", {
					className: V("inline-flex items-center gap-0.5 text-xs font-medium font-mono tabular-nums shrink-0", s),
					children: [/* @__PURE__ */ (0, M.jsxDEV)(o, {
						className: "h-3.5 w-3.5",
						"aria-hidden": "true"
					}, void 0, !1, {
						fileName: q,
						lineNumber: 152,
						columnNumber: 13
					}, this), /* @__PURE__ */ (0, M.jsxDEV)("span", { children: n }, void 0, !1, {
						fileName: q,
						lineNumber: 153,
						columnNumber: 13
					}, this)]
				}, void 0, !0, {
					fileName: q,
					lineNumber: 146,
					columnNumber: 11
				}, this)]
			}, void 0, !0, {
				fileName: q,
				lineNumber: 141,
				columnNumber: 7
			}, this),
			i && /* @__PURE__ */ (0, M.jsxDEV)("span", {
				className: "text-xs text-[var(--ui-text-muted)]",
				children: i
			}, void 0, !1, {
				fileName: q,
				lineNumber: 157,
				columnNumber: 19
			}, this)
		]
	}, void 0, !0, {
		fileName: q,
		lineNumber: 139,
		columnNumber: 5
	}, this);
}
// src/lib/components/Badge.tsx
var J = "/app/applet/src/lib/components/Badge.tsx";
function Se({ children: e, color: t = "neutral", variant: n = "soft", icon: r, onRemove: i, className: a }) {
	let o = [
		"primary",
		"success",
		"warning",
		"danger",
		"info"
	].includes(t), s = t === "neutral", c, l = "";
	return s ? l = n === "solid" ? "bg-[var(--ui-text)] text-[var(--ui-bg)] border-transparent" : n === "outline" ? "bg-transparent text-[var(--ui-text-secondary)] border-[var(--ui-border-strong)]" : "bg-[var(--ui-surface-subtle)] text-[var(--ui-text-secondary)] border-transparent" : o ? (c = {
		"--badge-base": t === "primary" ? "var(--ui-primary)" : `var(--ui-${t})`,
		"--badge-soft": t === "primary" ? "var(--ui-primary-soft)" : `var(--ui-${t}-soft)`,
		"--badge-text": t === "primary" ? "var(--ui-primary)" : `var(--ui-${t}-text)`
	}, l = n === "solid" ? "bg-[var(--badge-base)] text-white border-transparent" : n === "outline" ? "bg-transparent text-[var(--badge-text)] border-[var(--badge-base)]" : "bg-[var(--badge-soft)] text-[var(--badge-text)] border-transparent") : (c = { "--badge-custom": t }, l = n === "solid" ? "bg-[var(--badge-custom)] text-white border-transparent" : n === "outline" ? "bg-transparent text-[var(--badge-custom)] border-[var(--badge-custom)]" : "bg-[color-mix(in_srgb,var(--badge-custom)_14%,transparent)] text-[var(--badge-custom)] border-transparent"), /* @__PURE__ */ (0, M.jsxDEV)("span", {
		style: c,
		className: V("inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium border rounded-[var(--ui-radius-sm)] whitespace-nowrap shrink-0", l, a),
		children: [
			r && /* @__PURE__ */ (0, M.jsxDEV)("span", {
				className: "shrink-0 inline-flex items-center",
				children: r
			}, void 0, !1, {
				fileName: J,
				lineNumber: 75,
				columnNumber: 16
			}, this),
			/* @__PURE__ */ (0, M.jsxDEV)("span", { children: e }, void 0, !1, {
				fileName: J,
				lineNumber: 76,
				columnNumber: 7
			}, this),
			i && /* @__PURE__ */ (0, M.jsxDEV)("button", {
				type: "button",
				onClick: i,
				"aria-label": "Remover item",
				className: "ml-0.5 p-0.5 rounded hover:bg-black/10 dark:hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-[var(--ui-ring)]",
				children: /* @__PURE__ */ (0, M.jsxDEV)(D, {
					className: "h-3 w-3",
					"aria-hidden": "true"
				}, void 0, !1, {
					fileName: J,
					lineNumber: 84,
					columnNumber: 11
				}, this)
			}, void 0, !1, {
				fileName: J,
				lineNumber: 78,
				columnNumber: 9
			}, this)
		]
	}, void 0, !0, {
		fileName: J,
		lineNumber: 67,
		columnNumber: 5
	}, this);
}
var Ce = {
	success: {
		Icon: _,
		cls: "text-[var(--ui-success-text)]"
	},
	warning: {
		Icon: E,
		cls: "text-[var(--ui-warning-text)]"
	},
	danger: {
		Icon: u,
		cls: "text-[var(--ui-danger-text)]"
	},
	info: {
		Icon: S,
		cls: "text-[var(--ui-info-text)]"
	},
	neutral: {
		Icon: S,
		cls: "text-[var(--ui-text-muted)]"
	}
};
function we({ status: e, label: t, className: n }) {
	let { Icon: r, cls: i } = Ce[e];
	return /* @__PURE__ */ (0, M.jsxDEV)("span", {
		className: V("inline-flex items-center gap-1.5 text-xs font-medium whitespace-nowrap", i, n),
		children: [/* @__PURE__ */ (0, M.jsxDEV)(r, {
			className: "h-3.5 w-3.5 shrink-0",
			"aria-hidden": "true"
		}, void 0, !1, {
			fileName: J,
			lineNumber: 112,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, M.jsxDEV)("span", { children: t }, void 0, !1, {
			fileName: J,
			lineNumber: 113,
			columnNumber: 7
		}, this)]
	}, void 0, !0, {
		fileName: J,
		lineNumber: 111,
		columnNumber: 5
	}, this);
}
// src/lib/components/Alert.tsx
var Y = "/app/applet/src/lib/components/Alert.tsx", Te = {
	info: {
		Icon: S,
		bg: "bg-[var(--ui-info-soft)]",
		border: "border-[color-mix(in_srgb,var(--ui-info)_35%,transparent)]",
		iconColor: "text-[var(--ui-info-text)]"
	},
	success: {
		Icon: _,
		bg: "bg-[var(--ui-success-soft)]",
		border: "border-[color-mix(in_srgb,var(--ui-success)_35%,transparent)]",
		iconColor: "text-[var(--ui-success-text)]"
	},
	warning: {
		Icon: E,
		bg: "bg-[var(--ui-warning-soft)]",
		border: "border-[color-mix(in_srgb,var(--ui-warning)_35%,transparent)]",
		iconColor: "text-[var(--ui-warning-text)]"
	},
	danger: {
		Icon: u,
		bg: "bg-[var(--ui-danger-soft)]",
		border: "border-[color-mix(in_srgb,var(--ui-danger)_35%,transparent)]",
		iconColor: "text-[var(--ui-danger-text)]"
	}
};
function Ee({ type: e = "info", title: t, description: n, action: r, closable: i = !1, onClose: a, className: o }) {
	let { Icon: s, bg: c, border: l, iconColor: u } = Te[e];
	return /* @__PURE__ */ (0, M.jsxDEV)("div", {
		role: e === "danger" || e === "warning" ? "alert" : "status",
		className: V("flex items-start gap-3 p-4 border rounded-[var(--ui-radius-md)]", c, l, o),
		children: [
			/* @__PURE__ */ (0, M.jsxDEV)(s, {
				className: V("h-4 w-4 shrink-0 mt-0.5", u),
				"aria-hidden": "true"
			}, void 0, !1, {
				fileName: Y,
				lineNumber: 68,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, M.jsxDEV)("div", {
				className: "flex-1 min-w-0",
				children: [
					t && /* @__PURE__ */ (0, M.jsxDEV)("div", {
						className: "text-sm font-semibold text-[var(--ui-text)]",
						children: t
					}, void 0, !1, {
						fileName: Y,
						lineNumber: 70,
						columnNumber: 19
					}, this),
					n && /* @__PURE__ */ (0, M.jsxDEV)("div", {
						className: V("text-xs text-[var(--ui-text-secondary)]", t && "mt-1"),
						children: n
					}, void 0, !1, {
						fileName: Y,
						lineNumber: 72,
						columnNumber: 11
					}, this),
					r && /* @__PURE__ */ (0, M.jsxDEV)("div", {
						className: "mt-3",
						children: r
					}, void 0, !1, {
						fileName: Y,
						lineNumber: 76,
						columnNumber: 20
					}, this)
				]
			}, void 0, !0, {
				fileName: Y,
				lineNumber: 69,
				columnNumber: 7
			}, this),
			i && a && /* @__PURE__ */ (0, M.jsxDEV)("button", {
				type: "button",
				onClick: a,
				"aria-label": "Fechar alerta",
				className: "p-1 rounded text-[var(--ui-text-muted)] hover:text-[var(--ui-text)] hover:bg-black/5 dark:hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-[var(--ui-ring)]",
				children: /* @__PURE__ */ (0, M.jsxDEV)(D, {
					className: "h-4 w-4",
					"aria-hidden": "true"
				}, void 0, !1, {
					fileName: Y,
					lineNumber: 85,
					columnNumber: 11
				}, this)
			}, void 0, !1, {
				fileName: Y,
				lineNumber: 79,
				columnNumber: 9
			}, this)
		]
	}, void 0, !0, {
		fileName: Y,
		lineNumber: 59,
		columnNumber: 5
	}, this);
}
// src/lib/components/Feedback.tsx
var X = "/app/applet/src/lib/components/Feedback.tsx";
function De({ value: e, max: t = 100, label: n, showValue: r = !1, color: i = "primary", size: a = "md", className: o }) {
	let s = Math.max(0, Math.min(100, e / t * 100)), c = i === "primary" ? "var(--ui-primary)" : [
		"success",
		"warning",
		"danger",
		"info"
	].includes(i) ? `var(--ui-${i})` : i === "neutral" ? "var(--ui-text)" : i;
	return /* @__PURE__ */ (0, M.jsxDEV)("div", {
		className: V("w-full flex flex-col gap-1.5", o),
		children: [(n || r) && /* @__PURE__ */ (0, M.jsxDEV)("div", {
			className: "flex items-center justify-between text-xs",
			children: [n && /* @__PURE__ */ (0, M.jsxDEV)("span", {
				className: "font-medium text-[var(--ui-text-secondary)]",
				children: n
			}, void 0, !1, {
				fileName: X,
				lineNumber: 42,
				columnNumber: 21
			}, this), r && /* @__PURE__ */ (0, M.jsxDEV)("span", {
				className: "font-mono tabular-nums text-[var(--ui-text-muted)]",
				children: [Math.round(s), "%"]
			}, void 0, !0, {
				fileName: X,
				lineNumber: 44,
				columnNumber: 13
			}, this)]
		}, void 0, !0, {
			fileName: X,
			lineNumber: 41,
			columnNumber: 9
		}, this), /* @__PURE__ */ (0, M.jsxDEV)("div", {
			role: "progressbar",
			"aria-valuenow": Math.round(s),
			"aria-valuemin": 0,
			"aria-valuemax": 100,
			className: V("w-full bg-[var(--ui-surface-subtle)] rounded-full overflow-hidden", a === "sm" ? "h-1.5" : "h-2.5"),
			children: /* @__PURE__ */ (0, M.jsxDEV)("div", {
				style: {
					width: `${s}%`,
					backgroundColor: c
				},
				className: "h-full rounded-full transition-all duration-300 ease-out"
			}, void 0, !1, {
				fileName: X,
				lineNumber: 60,
				columnNumber: 9
			}, this)
		}, void 0, !1, {
			fileName: X,
			lineNumber: 50,
			columnNumber: 7
		}, this)]
	}, void 0, !0, {
		fileName: X,
		lineNumber: 39,
		columnNumber: 5
	}, this);
}
function Oe({ className: e }) {
	return /* @__PURE__ */ (0, M.jsxDEV)("div", {
		"aria-hidden": "true",
		className: V("animate-pulse bg-[var(--ui-surface-subtle)] rounded-[var(--ui-radius-sm)]", e)
	}, void 0, !1, {
		fileName: X,
		lineNumber: 74,
		columnNumber: 5
	}, this);
}
var ke = {
	sm: "h-8 w-8 text-xs",
	md: "h-10 w-10 text-sm",
	lg: "h-12 w-12 text-base"
};
function Ae({ src: e, alt: t, initials: n, size: r = "md", className: i }) {
	let [a, o] = l(!1), s = n || t.split(" ").slice(0, 2).map((e) => e[0]).join("").toUpperCase();
	return /* @__PURE__ */ (0, M.jsxDEV)("span", {
		className: V("inline-flex items-center justify-center rounded-full overflow-hidden shrink-0 bg-[var(--ui-primary-soft)] text-[var(--ui-primary)] font-semibold border border-[var(--ui-border)]", ke[r], i),
		children: e && !a ? /* @__PURE__ */ (0, M.jsxDEV)("img", {
			src: e,
			alt: t,
			referrerPolicy: "no-referrer",
			onError: () => o(!0),
			className: "h-full w-full object-cover"
		}, void 0, !1, {
			fileName: X,
			lineNumber: 122,
			columnNumber: 9
		}, this) : /* @__PURE__ */ (0, M.jsxDEV)("span", {
			"aria-label": t,
			children: s
		}, void 0, !1, {
			fileName: X,
			lineNumber: 130,
			columnNumber: 9
		}, this)
	}, void 0, !1, {
		fileName: X,
		lineNumber: 114,
		columnNumber: 5
	}, this);
}
function je({ children: e, className: t }) {
	return /* @__PURE__ */ (0, M.jsxDEV)("div", {
		className: V("flex items-center -space-x-2 [&>*]:ring-2 [&>*]:ring-[var(--ui-surface)]", t),
		children: e
	}, void 0, !1, {
		fileName: X,
		lineNumber: 138,
		columnNumber: 5
	}, this);
}
function Me({ icon: e, title: t, description: n, action: r, className: i }) {
	return /* @__PURE__ */ (0, M.jsxDEV)("div", {
		className: V("flex flex-col items-center justify-center text-center py-8 px-4 max-w-md mx-auto", i),
		children: [
			/* @__PURE__ */ (0, M.jsxDEV)("div", {
				className: "h-11 w-11 rounded-[var(--ui-radius-lg)] bg-[var(--ui-surface-subtle)] border border-[var(--ui-border)] flex items-center justify-center text-[var(--ui-text-muted)] mb-3",
				children: e || /* @__PURE__ */ (0, M.jsxDEV)(x, {
					className: "h-5 w-5",
					"aria-hidden": "true"
				}, void 0, !1, {
					fileName: X,
					lineNumber: 170,
					columnNumber: 18
				}, this)
			}, void 0, !1, {
				fileName: X,
				lineNumber: 169,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, M.jsxDEV)("h4", {
				className: "text-sm font-semibold text-[var(--ui-text)]",
				children: t
			}, void 0, !1, {
				fileName: X,
				lineNumber: 172,
				columnNumber: 7
			}, this),
			n && /* @__PURE__ */ (0, M.jsxDEV)("p", {
				className: "text-xs text-[var(--ui-text-muted)] mt-1 leading-relaxed",
				children: n
			}, void 0, !1, {
				fileName: X,
				lineNumber: 174,
				columnNumber: 9
			}, this),
			r && /* @__PURE__ */ (0, M.jsxDEV)("div", {
				className: "mt-4",
				children: r
			}, void 0, !1, {
				fileName: X,
				lineNumber: 178,
				columnNumber: 18
			}, this)
		]
	}, void 0, !0, {
		fileName: X,
		lineNumber: 163,
		columnNumber: 5
	}, this);
}
var Ne = t(null);
function Pe({ children: e }) {
	let [t, n] = l([]), i = r((e) => {
		n((t) => t.filter((t) => t.id !== e));
	}, []), a = r(({ durationMs: e = 4e3, type: t = "info", ...r }) => {
		let a = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
		n((e) => [...e.slice(-3), {
			id: a,
			type: t,
			...r
		}]), setTimeout(() => i(a), e);
	}, [i]);
	return /* @__PURE__ */ (0, M.jsxDEV)(Ne.Provider, {
		value: { toast: a },
		children: [e, /* @__PURE__ */ (0, M.jsxDEV)("div", {
			"aria-live": "polite",
			"aria-atomic": "true",
			className: "fixed bottom-4 right-4 z-[60] flex flex-col gap-2 w-full max-w-sm pointer-events-none px-4 sm:px-0",
			children: t.map((e) => {
				let t = e.type === "success" ? _ : e.type === "warning" ? E : e.type === "danger" ? u : S, n = e.type === "success" ? "text-[var(--ui-success-text)]" : e.type === "warning" ? "text-[var(--ui-warning-text)]" : e.type === "danger" ? "text-[var(--ui-danger-text)]" : "text-[var(--ui-info-text)]";
				return /* @__PURE__ */ (0, M.jsxDEV)("div", {
					role: "status",
					className: "pointer-events-auto flex items-start gap-3 p-3.5 bg-[var(--ui-surface-elevated)] border border-[var(--ui-border)] rounded-[var(--ui-radius-lg)] shadow-[var(--ui-shadow-md)]",
					children: [
						/* @__PURE__ */ (0, M.jsxDEV)(t, {
							className: V("h-4 w-4 shrink-0 mt-0.5", n),
							"aria-hidden": "true"
						}, void 0, !1, {
							fileName: X,
							lineNumber: 253,
							columnNumber: 15
						}, this),
						/* @__PURE__ */ (0, M.jsxDEV)("div", {
							className: "flex-1 min-w-0",
							children: [/* @__PURE__ */ (0, M.jsxDEV)("div", {
								className: "text-sm font-medium text-[var(--ui-text)]",
								children: e.title
							}, void 0, !1, {
								fileName: X,
								lineNumber: 255,
								columnNumber: 17
							}, this), e.description && /* @__PURE__ */ (0, M.jsxDEV)("div", {
								className: "text-xs text-[var(--ui-text-muted)] mt-0.5",
								children: e.description
							}, void 0, !1, {
								fileName: X,
								lineNumber: 257,
								columnNumber: 19
							}, this)]
						}, void 0, !0, {
							fileName: X,
							lineNumber: 254,
							columnNumber: 15
						}, this),
						/* @__PURE__ */ (0, M.jsxDEV)("button", {
							type: "button",
							onClick: () => i(e.id),
							"aria-label": "Fechar notificação",
							className: "p-1 rounded text-[var(--ui-text-muted)] hover:text-[var(--ui-text)]",
							children: /* @__PURE__ */ (0, M.jsxDEV)(D, {
								className: "h-3.5 w-3.5",
								"aria-hidden": "true"
							}, void 0, !1, {
								fileName: X,
								lineNumber: 268,
								columnNumber: 17
							}, this)
						}, void 0, !1, {
							fileName: X,
							lineNumber: 262,
							columnNumber: 15
						}, this)
					]
				}, e.id, !0, {
					fileName: X,
					lineNumber: 248,
					columnNumber: 13
				}, this);
			})
		}, void 0, !1, {
			fileName: X,
			lineNumber: 224,
			columnNumber: 7
		}, this)]
	}, void 0, !0, {
		fileName: X,
		lineNumber: 222,
		columnNumber: 5
	}, this);
}
function Fe() {
	let e = i(Ne);
	if (!e) throw Error("useToast deve ser usado dentro de um ToastProvider");
	return e;
}
// src/lib/components/Navigation.tsx
var Z = "/app/applet/src/lib/components/Navigation.tsx";
function Ie({ items: e, defaultTab: t, activeTab: n, onChange: r, variant: i = "line", className: a }) {
	let [s, c] = l(t || e[0]?.id || ""), u = n === void 0 ? s : n, d = o(), f = (e) => {
		n === void 0 && c(e), r?.(e);
	}, p = e.find((e) => e.id === u) || e[0];
	return /* @__PURE__ */ (0, M.jsxDEV)("div", {
		className: V("w-full", a),
		children: [/* @__PURE__ */ (0, M.jsxDEV)("div", {
			role: "tablist",
			className: V("flex items-center overflow-x-auto", i === "line" ? "border-b border-[var(--ui-border)] gap-6" : "p-1 bg-[var(--ui-surface-subtle)] border border-[var(--ui-border)] rounded-[var(--ui-radius-md)] gap-1 w-fit"),
			children: e.map((e) => {
				let t = e.id === p?.id;
				return /* @__PURE__ */ (0, M.jsxDEV)("button", {
					id: `${d}-tab-${e.id}`,
					type: "button",
					role: "tab",
					"aria-selected": t,
					"aria-controls": `${d}-panel-${e.id}`,
					disabled: e.disabled,
					onClick: () => f(e.id),
					className: V("inline-flex items-center gap-2 text-sm font-medium whitespace-nowrap shrink-0 transition-all duration-150", "focus-visible:outline-2 focus-visible:outline-[var(--ui-ring)] disabled:opacity-45 disabled:pointer-events-none", i === "line" ? V("py-2.5 border-b-2 -mb-px", t ? "border-[var(--ui-primary)] text-[var(--ui-text)]" : "border-transparent text-[var(--ui-text-muted)] hover:text-[var(--ui-text)]") : V("px-3 py-1.5 text-xs rounded-[var(--ui-radius-sm)]", t ? "bg-[var(--ui-surface)] text-[var(--ui-text)] shadow-[var(--ui-shadow-sm)]" : "text-[var(--ui-text-muted)] hover:text-[var(--ui-text)]")),
					children: [e.icon && /* @__PURE__ */ (0, M.jsxDEV)("span", {
						className: "shrink-0",
						children: e.icon
					}, void 0, !1, {
						fileName: Z,
						lineNumber: 85,
						columnNumber: 29
					}, this), /* @__PURE__ */ (0, M.jsxDEV)("span", { children: e.label }, void 0, !1, {
						fileName: Z,
						lineNumber: 86,
						columnNumber: 15
					}, this)]
				}, e.id, !0, {
					fileName: Z,
					lineNumber: 58,
					columnNumber: 13
				}, this);
			})
		}, void 0, !1, {
			fileName: Z,
			lineNumber: 46,
			columnNumber: 7
		}, this), p && /* @__PURE__ */ (0, M.jsxDEV)("div", {
			id: `${d}-panel-${p.id}`,
			role: "tabpanel",
			"aria-labelledby": `${d}-tab-${p.id}`,
			className: "pt-4",
			children: p.content
		}, void 0, !1, {
			fileName: Z,
			lineNumber: 93,
			columnNumber: 9
		}, this)]
	}, void 0, !0, {
		fileName: Z,
		lineNumber: 45,
		columnNumber: 5
	}, this);
}
function Le({ items: e, allowMultiple: t = !1, defaultOpenIds: n = [], className: r }) {
	let [i, a] = l(n), s = o(), c = (e) => {
		a((n) => n.includes(e) ? n.filter((t) => t !== e) : t ? [...n, e] : [e]);
	};
	return /* @__PURE__ */ (0, M.jsxDEV)("div", {
		className: V("border border-[var(--ui-border)] rounded-[var(--ui-radius-lg)] divide-y divide-[var(--ui-border)] bg-[var(--ui-surface)] overflow-hidden", r),
		children: e.map((e) => {
			let t = i.includes(e.id), n = `${s}-acc-${e.id}`;
			return /* @__PURE__ */ (0, M.jsxDEV)("div", { children: [/* @__PURE__ */ (0, M.jsxDEV)("button", {
				type: "button",
				"aria-expanded": t,
				"aria-controls": n,
				onClick: () => c(e.id),
				className: "w-full flex items-center justify-between gap-4 px-5 py-4 text-left text-sm font-medium text-[var(--ui-text)] hover:bg-[var(--ui-surface-subtle)] transition-colors focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[var(--ui-ring)]",
				children: [/* @__PURE__ */ (0, M.jsxDEV)("span", { children: e.title }, void 0, !1, {
					fileName: Z,
					lineNumber: 157,
					columnNumber: 15
				}, this), /* @__PURE__ */ (0, M.jsxDEV)(v, {
					className: V("h-4 w-4 text-[var(--ui-text-muted)] shrink-0 transition-transform duration-150", t && "rotate-180"),
					"aria-hidden": "true"
				}, void 0, !1, {
					fileName: Z,
					lineNumber: 158,
					columnNumber: 15
				}, this)]
			}, void 0, !0, {
				fileName: Z,
				lineNumber: 150,
				columnNumber: 13
			}, this), t && /* @__PURE__ */ (0, M.jsxDEV)("div", {
				id: n,
				className: "px-5 pb-4 pt-1 text-sm text-[var(--ui-text-secondary)] leading-relaxed",
				children: e.content
			}, void 0, !1, {
				fileName: Z,
				lineNumber: 167,
				columnNumber: 15
			}, this)] }, e.id, !0, {
				fileName: Z,
				lineNumber: 149,
				columnNumber: 11
			}, this);
		})
	}, void 0, !1, {
		fileName: Z,
		lineNumber: 139,
		columnNumber: 5
	}, this);
}
function Re({ items: e, className: t }) {
	return /* @__PURE__ */ (0, M.jsxDEV)("nav", {
		"aria-label": "Breadcrumb",
		className: V("flex items-center gap-1.5 text-xs", t),
		children: /* @__PURE__ */ (0, M.jsxDEV)("ol", {
			className: "flex items-center gap-1.5 flex-wrap",
			children: e.map((t, n) => {
				let r = n === e.length - 1;
				return /* @__PURE__ */ (0, M.jsxDEV)("li", {
					className: "inline-flex items-center gap-1.5",
					children: [n > 0 && /* @__PURE__ */ (0, M.jsxDEV)("span", {
						className: "text-[var(--ui-text-muted)]",
						"aria-hidden": "true",
						children: "/"
					}, void 0, !1, {
						fileName: Z,
						lineNumber: 204,
						columnNumber: 17
					}, this), r ? /* @__PURE__ */ (0, M.jsxDEV)("span", {
						"aria-current": "page",
						className: "font-medium text-[var(--ui-text)]",
						children: t.label
					}, void 0, !1, {
						fileName: Z,
						lineNumber: 209,
						columnNumber: 17
					}, this) : t.onClick ? /* @__PURE__ */ (0, M.jsxDEV)("button", {
						type: "button",
						onClick: t.onClick,
						className: "text-[var(--ui-text-muted)] hover:text-[var(--ui-text)] transition-colors",
						children: t.label
					}, void 0, !1, {
						fileName: Z,
						lineNumber: 213,
						columnNumber: 17
					}, this) : /* @__PURE__ */ (0, M.jsxDEV)("a", {
						href: t.href || "#",
						className: "text-[var(--ui-text-muted)] hover:text-[var(--ui-text)] transition-colors",
						children: t.label
					}, void 0, !1, {
						fileName: Z,
						lineNumber: 221,
						columnNumber: 17
					}, this)]
				}, `${t.label}-${n}`, !0, {
					fileName: Z,
					lineNumber: 202,
					columnNumber: 13
				}, this);
			})
		}, void 0, !1, {
			fileName: Z,
			lineNumber: 198,
			columnNumber: 7
		}, this)
	}, void 0, !1, {
		fileName: Z,
		lineNumber: 197,
		columnNumber: 5
	}, this);
}
function ze({ currentPage: e, totalPages: t, onPageChange: n, className: r }) {
	if (t <= 1) return null;
	let i = Array.from({ length: t }, (e, t) => t + 1);
	return /* @__PURE__ */ (0, M.jsxDEV)("nav", {
		"aria-label": "Paginação",
		className: V("inline-flex items-center gap-1", r),
		children: [
			/* @__PURE__ */ (0, M.jsxDEV)("button", {
				type: "button",
				disabled: e <= 1,
				onClick: () => n(e - 1),
				"aria-label": "Página anterior",
				className: "h-8 w-8 inline-flex items-center justify-center rounded-[var(--ui-radius-sm)] border border-[var(--ui-border)] bg-[var(--ui-surface)] text-[var(--ui-text-secondary)] hover:bg-[var(--ui-surface-subtle)] disabled:opacity-40 disabled:pointer-events-none",
				children: /* @__PURE__ */ (0, M.jsxDEV)(y, {
					className: "h-4 w-4",
					"aria-hidden": "true"
				}, void 0, !1, {
					fileName: Z,
					lineNumber: 265,
					columnNumber: 9
				}, this)
			}, void 0, !1, {
				fileName: Z,
				lineNumber: 258,
				columnNumber: 7
			}, this),
			i.map((t) => {
				let r = t === e;
				return /* @__PURE__ */ (0, M.jsxDEV)("button", {
					type: "button",
					"aria-current": r ? "page" : void 0,
					onClick: () => n(t),
					className: V("h-8 min-w-[32px] px-2 inline-flex items-center justify-center text-xs font-mono tabular-nums font-medium rounded-[var(--ui-radius-sm)] border transition-colors", r ? "bg-[var(--ui-primary)] text-[var(--ui-primary-foreground)] border-[var(--ui-primary)]" : "bg-[var(--ui-surface)] text-[var(--ui-text-secondary)] border-[var(--ui-border)] hover:bg-[var(--ui-surface-subtle)]"),
					children: t
				}, t, !1, {
					fileName: Z,
					lineNumber: 270,
					columnNumber: 11
				}, this);
			}),
			/* @__PURE__ */ (0, M.jsxDEV)("button", {
				type: "button",
				disabled: e >= t,
				onClick: () => n(e + 1),
				"aria-label": "Próxima página",
				className: "h-8 w-8 inline-flex items-center justify-center rounded-[var(--ui-radius-sm)] border border-[var(--ui-border)] bg-[var(--ui-surface)] text-[var(--ui-text-secondary)] hover:bg-[var(--ui-surface-subtle)] disabled:opacity-40 disabled:pointer-events-none",
				children: /* @__PURE__ */ (0, M.jsxDEV)(b, {
					className: "h-4 w-4",
					"aria-hidden": "true"
				}, void 0, !1, {
					fileName: Z,
					lineNumber: 293,
					columnNumber: 9
				}, this)
			}, void 0, !1, {
				fileName: Z,
				lineNumber: 286,
				columnNumber: 7
			}, this)
		]
	}, void 0, !0, {
		fileName: Z,
		lineNumber: 257,
		columnNumber: 5
	}, this);
}
// src/lib/components/Table.tsx
var Q = "/app/applet/src/lib/components/Table.tsx";
function Be({ columns: e, data: t, loading: n = !1, searchable: r = !1, searchPlaceholder: i = "Buscar registros...", searchKeys: a, selectable: o = !1, selectedIds: c = [], onSelectionChange: u, onRowClick: f, pageSize: h = 6, emptyTitle: g = "Nenhum registro encontrado", emptyDescription: _ = "Ajuste os filtros ou adicione um novo item para começar.", emptyAction: v, toolbarExtra: y, className: b }) {
	let [x, S] = l(""), [C, w] = l(null), [E, D] = l("asc"), [O, k] = l(1), A = s(() => {
		if (!x.trim()) return t;
		let e = x.toLowerCase();
		return t.filter((t) => (a || Object.keys(t)).some((n) => {
			let r = t[n];
			return r != null && String(r).toLowerCase().includes(e);
		}));
	}, [
		t,
		x,
		a
	]), j = s(() => {
		if (!C) return A;
		let t = e.find((e) => e.key === C);
		return t ? [...A].sort((e, n) => {
			let r = t.sortValue ? t.sortValue(e) : e[C], i = t.sortValue ? t.sortValue(n) : n[C];
			if (r === i) return 0;
			let a = r > i ? 1 : -1;
			return E === "asc" ? a : -a;
		}) : A;
	}, [
		A,
		C,
		E,
		e
	]), N = Math.max(1, Math.ceil(j.length / h)), P = Math.min(O, N), F = j.slice((P - 1) * h, P * h), I = (e) => {
		C === e ? E === "asc" ? D("desc") : (w(null), D("asc")) : (w(e), D("asc")), k(1);
	}, L = F.length > 0 && F.every((e) => c.includes(e.id)), R = F.some((e) => c.includes(e.id)) && !L, z = (e) => {
		if (u) {
			if (e) u(Array.from(/* @__PURE__ */ new Set([...c, ...F.map((e) => e.id)])));
			else {
				let e = new Set(F.map((e) => e.id));
				u(c.filter((t) => !e.has(t)));
			}
		}
	}, B = (e, t) => {
		u && u(t ? [...c, e] : c.filter((t) => t !== e));
	};
	return /* @__PURE__ */ (0, M.jsxDEV)("div", {
		className: V("bg-[var(--ui-surface)] border border-[var(--ui-border)] rounded-[var(--ui-radius-lg)] overflow-hidden", b),
		children: [
			(r || y) && /* @__PURE__ */ (0, M.jsxDEV)("div", {
				className: "px-4 py-3 border-b border-[var(--ui-border)] flex flex-wrap items-center justify-between gap-3",
				children: [r ? /* @__PURE__ */ (0, M.jsxDEV)("div", {
					className: "relative flex-1 min-w-[200px] max-w-xs",
					children: [/* @__PURE__ */ (0, M.jsxDEV)(T, {
						className: "h-4 w-4 text-[var(--ui-text-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none",
						"aria-hidden": "true"
					}, void 0, !1, {
						fileName: Q,
						lineNumber: 143,
						columnNumber: 15
					}, this), /* @__PURE__ */ (0, M.jsxDEV)("input", {
						type: "search",
						value: x,
						onChange: (e) => {
							S(e.target.value), k(1);
						},
						placeholder: i,
						"aria-label": i,
						className: "w-full h-9 pl-9 pr-3 text-sm bg-[var(--ui-bg)] border border-[var(--ui-border)] rounded-[var(--ui-radius-md)] text-[var(--ui-text)] placeholder:text-[var(--ui-text-muted)] focus:outline-none focus:border-[var(--ui-primary)] focus:ring-2 focus:ring-[var(--ui-primary-soft)]"
					}, void 0, !1, {
						fileName: Q,
						lineNumber: 147,
						columnNumber: 15
					}, this)]
				}, void 0, !0, {
					fileName: Q,
					lineNumber: 142,
					columnNumber: 13
				}, this) : /* @__PURE__ */ (0, M.jsxDEV)("div", {}, void 0, !1, {
					fileName: Q,
					lineNumber: 160,
					columnNumber: 13
				}, this), y && /* @__PURE__ */ (0, M.jsxDEV)("div", {
					className: "flex items-center gap-2",
					children: y
				}, void 0, !1, {
					fileName: Q,
					lineNumber: 162,
					columnNumber: 28
				}, this)]
			}, void 0, !0, {
				fileName: Q,
				lineNumber: 140,
				columnNumber: 9
			}, this),
			/* @__PURE__ */ (0, M.jsxDEV)("div", {
				className: "overflow-x-auto",
				children: /* @__PURE__ */ (0, M.jsxDEV)("table", {
					className: "w-full border-collapse text-left",
					children: [/* @__PURE__ */ (0, M.jsxDEV)("thead", { children: /* @__PURE__ */ (0, M.jsxDEV)("tr", {
						className: "bg-[var(--ui-surface-subtle)] border-b border-[var(--ui-border)]",
						children: [o && /* @__PURE__ */ (0, M.jsxDEV)("th", {
							className: "w-10 px-4 py-2.5",
							children: /* @__PURE__ */ (0, M.jsxDEV)(K, {
								checked: L,
								indeterminate: R,
								onChange: z,
								"aria-label": "Selecionar todos desta página"
							}, void 0, !1, {
								fileName: Q,
								lineNumber: 172,
								columnNumber: 19
							}, this)
						}, void 0, !1, {
							fileName: Q,
							lineNumber: 171,
							columnNumber: 17
						}, this), e.map((e) => {
							let t = C === e.key;
							return /* @__PURE__ */ (0, M.jsxDEV)("th", {
								style: e.width ? { width: e.width } : void 0,
								className: V("px-4 py-2.5 text-xs font-semibold text-[var(--ui-text-secondary)] whitespace-nowrap", e.align === "right" && "text-right", e.align === "center" && "text-center"),
								children: e.sortable ? /* @__PURE__ */ (0, M.jsxDEV)("button", {
									type: "button",
									onClick: () => I(e.key),
									className: V("inline-flex items-center gap-1.5 hover:text-[var(--ui-text)] focus-visible:outline-2 focus-visible:outline-[var(--ui-ring)] rounded", e.align === "right" && "flex-row-reverse"),
									children: [/* @__PURE__ */ (0, M.jsxDEV)("span", { children: e.title }, void 0, !1, {
										fileName: Q,
										lineNumber: 201,
										columnNumber: 25
									}, this), t ? E === "asc" ? /* @__PURE__ */ (0, M.jsxDEV)(p, {
										className: "h-3.5 w-3.5 text-[var(--ui-primary)]",
										"aria-hidden": "true"
									}, void 0, !1, {
										fileName: Q,
										lineNumber: 204,
										columnNumber: 29
									}, this) : /* @__PURE__ */ (0, M.jsxDEV)(d, {
										className: "h-3.5 w-3.5 text-[var(--ui-primary)]",
										"aria-hidden": "true"
									}, void 0, !1, {
										fileName: Q,
										lineNumber: 206,
										columnNumber: 29
									}, this) : /* @__PURE__ */ (0, M.jsxDEV)(m, {
										className: "h-3.5 w-3.5 text-[var(--ui-text-muted)] opacity-60",
										"aria-hidden": "true"
									}, void 0, !1, {
										fileName: Q,
										lineNumber: 209,
										columnNumber: 27
									}, this)]
								}, void 0, !0, {
									fileName: Q,
									lineNumber: 193,
									columnNumber: 23
								}, this) : e.title
							}, e.key, !1, {
								fileName: Q,
								lineNumber: 183,
								columnNumber: 19
							}, this);
						})]
					}, void 0, !0, {
						fileName: Q,
						lineNumber: 169,
						columnNumber: 13
					}, this) }, void 0, !1, {
						fileName: Q,
						lineNumber: 168,
						columnNumber: 11
					}, this), /* @__PURE__ */ (0, M.jsxDEV)("tbody", {
						className: "divide-y divide-[var(--ui-border)]",
						children: n ? Array.from({ length: Math.min(h, 5) }).map((t, n) => /* @__PURE__ */ (0, M.jsxDEV)("tr", {
							className: "h-11",
							children: [o && /* @__PURE__ */ (0, M.jsxDEV)("td", {
								className: "px-4 py-2.5",
								children: /* @__PURE__ */ (0, M.jsxDEV)(Oe, { className: "h-4 w-4 rounded" }, void 0, !1, {
									fileName: Q,
									lineNumber: 227,
									columnNumber: 23
								}, this)
							}, void 0, !1, {
								fileName: Q,
								lineNumber: 226,
								columnNumber: 21
							}, this), e.map((e) => /* @__PURE__ */ (0, M.jsxDEV)("td", {
								className: "px-4 py-2.5",
								children: /* @__PURE__ */ (0, M.jsxDEV)(Oe, { className: "h-4 w-24 rounded" }, void 0, !1, {
									fileName: Q,
									lineNumber: 232,
									columnNumber: 23
								}, this)
							}, e.key, !1, {
								fileName: Q,
								lineNumber: 231,
								columnNumber: 21
							}, this))]
						}, n, !0, {
							fileName: Q,
							lineNumber: 224,
							columnNumber: 17
						}, this)) : F.length === 0 ? /* @__PURE__ */ (0, M.jsxDEV)("tr", { children: /* @__PURE__ */ (0, M.jsxDEV)("td", {
							colSpan: e.length + +!!o,
							className: "p-8",
							children: /* @__PURE__ */ (0, M.jsxDEV)(Me, {
								title: g,
								description: _,
								action: v
							}, void 0, !1, {
								fileName: Q,
								lineNumber: 240,
								columnNumber: 19
							}, this)
						}, void 0, !1, {
							fileName: Q,
							lineNumber: 239,
							columnNumber: 17
						}, this) }, void 0, !1, {
							fileName: Q,
							lineNumber: 238,
							columnNumber: 15
						}, this) : F.map((t) => {
							let n = c.includes(t.id);
							return /* @__PURE__ */ (0, M.jsxDEV)("tr", {
								onClick: f ? () => f(t) : void 0,
								className: V("h-11 transition-colors duration-100", n ? "bg-[var(--ui-primary-soft)]" : "hover:bg-[var(--ui-surface-subtle)]", f && "cursor-pointer"),
								children: [o && /* @__PURE__ */ (0, M.jsxDEV)("td", {
									className: "px-4 py-2.5",
									onClick: (e) => e.stopPropagation(),
									children: /* @__PURE__ */ (0, M.jsxDEV)(K, {
										checked: n,
										onChange: (e) => B(t.id, e)
									}, void 0, !1, {
										fileName: Q,
										lineNumber: 267,
										columnNumber: 25
									}, this)
								}, void 0, !1, {
									fileName: Q,
									lineNumber: 263,
									columnNumber: 23
								}, this), e.map((e) => {
									let n = t[e.key];
									return /* @__PURE__ */ (0, M.jsxDEV)("td", {
										className: V("px-4 py-2.5 text-sm text-[var(--ui-text)]", e.align === "right" && "text-right font-mono tabular-nums", e.align === "center" && "text-center"),
										children: e.render ? e.render(t) : String(n ?? "")
									}, e.key, !1, {
										fileName: Q,
										lineNumber: 276,
										columnNumber: 25
									}, this);
								})]
							}, t.id, !0, {
								fileName: Q,
								lineNumber: 251,
								columnNumber: 19
							}, this);
						})
					}, void 0, !1, {
						fileName: Q,
						lineNumber: 221,
						columnNumber: 11
					}, this)]
				}, void 0, !0, {
					fileName: Q,
					lineNumber: 167,
					columnNumber: 9
				}, this)
			}, void 0, !1, {
				fileName: Q,
				lineNumber: 166,
				columnNumber: 7
			}, this),
			!n && j.length > h && /* @__PURE__ */ (0, M.jsxDEV)("div", {
				className: "px-4 py-3 border-t border-[var(--ui-border)] flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, M.jsxDEV)("span", {
					className: "text-xs text-[var(--ui-text-muted)] font-mono tabular-nums",
					children: [
						"Exibindo ",
						(P - 1) * h + 1,
						"–",
						Math.min(P * h, j.length),
						" de",
						" ",
						j.length
					]
				}, void 0, !0, {
					fileName: Q,
					lineNumber: 298,
					columnNumber: 11
				}, this), /* @__PURE__ */ (0, M.jsxDEV)(ze, {
					currentPage: P,
					totalPages: N,
					onPageChange: k
				}, void 0, !1, {
					fileName: Q,
					lineNumber: 302,
					columnNumber: 11
				}, this)]
			}, void 0, !0, {
				fileName: Q,
				lineNumber: 297,
				columnNumber: 9
			}, this)
		]
	}, void 0, !0, {
		fileName: Q,
		lineNumber: 133,
		columnNumber: 5
	}, this);
}
// src/lib/components/Overlay.tsx
var $ = "/app/applet/src/lib/components/Overlay.tsx", Ve = {
	sm: "max-w-sm",
	md: "max-w-lg",
	lg: "max-w-2xl",
	xl: "max-w-4xl"
};
function He({ open: e, onClose: t, title: n, description: r, size: i = "md", children: s, footer: c }) {
	let l = o(), u = o();
	return a(() => {
		if (!e) return;
		let n = (e) => {
			e.key === "Escape" && t();
		};
		return document.addEventListener("keydown", n), () => document.removeEventListener("keydown", n);
	}, [e, t]), e ? /* @__PURE__ */ (0, M.jsxDEV)("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-[2px]",
		onMouseDown: (e) => {
			e.target === e.currentTarget && t();
		},
		children: /* @__PURE__ */ (0, M.jsxDEV)("div", {
			role: "dialog",
			"aria-modal": "true",
			"aria-labelledby": l,
			"aria-describedby": r ? u : void 0,
			className: V("w-full bg-[var(--ui-surface-elevated)] text-[var(--ui-text)] border border-[var(--ui-border)] rounded-[var(--ui-radius-xl)] shadow-[var(--ui-shadow-md)] overflow-hidden", Ve[i]),
			children: [
				/* @__PURE__ */ (0, M.jsxDEV)("div", {
					className: "flex items-start justify-between gap-4 px-6 py-4 border-b border-[var(--ui-border)]",
					children: [/* @__PURE__ */ (0, M.jsxDEV)("div", { children: [/* @__PURE__ */ (0, M.jsxDEV)("h2", {
						id: l,
						className: "text-base font-semibold text-[var(--ui-text)]",
						children: n
					}, void 0, !1, {
						fileName: $,
						lineNumber: 67,
						columnNumber: 13
					}, this), r && /* @__PURE__ */ (0, M.jsxDEV)("p", {
						id: u,
						className: "text-xs text-[var(--ui-text-muted)] mt-0.5",
						children: r
					}, void 0, !1, {
						fileName: $,
						lineNumber: 71,
						columnNumber: 15
					}, this)] }, void 0, !0, {
						fileName: $,
						lineNumber: 66,
						columnNumber: 11
					}, this), /* @__PURE__ */ (0, M.jsxDEV)("button", {
						type: "button",
						onClick: t,
						"aria-label": "Fechar janela",
						className: "p-1.5 rounded-[var(--ui-radius-sm)] text-[var(--ui-text-muted)] hover:text-[var(--ui-text)] hover:bg-[var(--ui-surface-subtle)] focus-visible:outline-2 focus-visible:outline-[var(--ui-ring)]",
						children: /* @__PURE__ */ (0, M.jsxDEV)(D, {
							className: "h-4 w-4",
							"aria-hidden": "true"
						}, void 0, !1, {
							fileName: $,
							lineNumber: 82,
							columnNumber: 13
						}, this)
					}, void 0, !1, {
						fileName: $,
						lineNumber: 76,
						columnNumber: 11
					}, this)]
				}, void 0, !0, {
					fileName: $,
					lineNumber: 65,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, M.jsxDEV)("div", {
					className: "p-6 max-h-[70vh] overflow-y-auto text-sm text-[var(--ui-text-secondary)]",
					children: s
				}, void 0, !1, {
					fileName: $,
					lineNumber: 86,
					columnNumber: 9
				}, this),
				c && /* @__PURE__ */ (0, M.jsxDEV)("div", {
					className: "px-6 py-4 border-t border-[var(--ui-border)] bg-[var(--ui-surface-subtle)] flex items-center justify-end gap-2.5",
					children: c
				}, void 0, !1, {
					fileName: $,
					lineNumber: 91,
					columnNumber: 11
				}, this)
			]
		}, void 0, !0, {
			fileName: $,
			lineNumber: 55,
			columnNumber: 7
		}, this)
	}, void 0, !1, {
		fileName: $,
		lineNumber: 49,
		columnNumber: 5
	}, this) : null;
}
var Ue = {
	sm: "max-w-sm",
	md: "max-w-md",
	lg: "max-w-xl"
};
function We({ open: e, onClose: t, title: n, description: r, side: i = "right", size: s = "md", children: c, footer: l }) {
	let u = o();
	return a(() => {
		if (!e) return;
		let n = (e) => {
			e.key === "Escape" && t();
		};
		return document.addEventListener("keydown", n), () => document.removeEventListener("keydown", n);
	}, [e, t]), e ? /* @__PURE__ */ (0, M.jsxDEV)("div", {
		className: V("fixed inset-0 z-50 flex bg-black/50 backdrop-blur-[2px]", i === "right" ? "justify-end" : "justify-start"),
		onMouseDown: (e) => {
			e.target === e.currentTarget && t();
		},
		children: /* @__PURE__ */ (0, M.jsxDEV)("div", {
			role: "dialog",
			"aria-modal": "true",
			"aria-labelledby": u,
			className: V("w-full h-full bg-[var(--ui-surface-elevated)] text-[var(--ui-text)] border-[var(--ui-border)] shadow-[var(--ui-shadow-md)] flex flex-col", i === "right" ? "border-l" : "border-r", Ue[s]),
			children: [
				/* @__PURE__ */ (0, M.jsxDEV)("div", {
					className: "flex items-start justify-between gap-4 px-6 py-4 border-b border-[var(--ui-border)]",
					children: [/* @__PURE__ */ (0, M.jsxDEV)("div", { children: [/* @__PURE__ */ (0, M.jsxDEV)("h2", {
						id: u,
						className: "text-base font-semibold text-[var(--ui-text)]",
						children: n
					}, void 0, !1, {
						fileName: $,
						lineNumber: 165,
						columnNumber: 13
					}, this), r && /* @__PURE__ */ (0, M.jsxDEV)("p", {
						className: "text-xs text-[var(--ui-text-muted)] mt-0.5",
						children: r
					}, void 0, !1, {
						fileName: $,
						lineNumber: 169,
						columnNumber: 15
					}, this)] }, void 0, !0, {
						fileName: $,
						lineNumber: 164,
						columnNumber: 11
					}, this), /* @__PURE__ */ (0, M.jsxDEV)("button", {
						type: "button",
						onClick: t,
						"aria-label": "Fechar painel",
						className: "p-1.5 rounded-[var(--ui-radius-sm)] text-[var(--ui-text-muted)] hover:text-[var(--ui-text)] hover:bg-[var(--ui-surface-subtle)] focus-visible:outline-2 focus-visible:outline-[var(--ui-ring)]",
						children: /* @__PURE__ */ (0, M.jsxDEV)(D, {
							className: "h-4 w-4",
							"aria-hidden": "true"
						}, void 0, !1, {
							fileName: $,
							lineNumber: 178,
							columnNumber: 13
						}, this)
					}, void 0, !1, {
						fileName: $,
						lineNumber: 172,
						columnNumber: 11
					}, this)]
				}, void 0, !0, {
					fileName: $,
					lineNumber: 163,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, M.jsxDEV)("div", {
					className: "flex-1 p-6 overflow-y-auto text-sm text-[var(--ui-text-secondary)]",
					children: c
				}, void 0, !1, {
					fileName: $,
					lineNumber: 182,
					columnNumber: 9
				}, this),
				l && /* @__PURE__ */ (0, M.jsxDEV)("div", {
					className: "px-6 py-4 border-t border-[var(--ui-border)] bg-[var(--ui-surface-subtle)] flex items-center justify-end gap-2.5",
					children: l
				}, void 0, !1, {
					fileName: $,
					lineNumber: 187,
					columnNumber: 11
				}, this)
			]
		}, void 0, !0, {
			fileName: $,
			lineNumber: 153,
			columnNumber: 7
		}, this)
	}, void 0, !1, {
		fileName: $,
		lineNumber: 144,
		columnNumber: 5
	}, this) : null;
}
function Ge({ content: t, children: n, position: r = "top" }) {
	let [i, a] = l(!1), s = o();
	return /* @__PURE__ */ (0, M.jsxDEV)("span", {
		className: "relative inline-flex",
		onMouseEnter: () => a(!0),
		onMouseLeave: () => a(!1),
		onFocus: () => a(!0),
		onBlur: () => a(!1),
		children: [e.cloneElement(n, { "aria-describedby": i ? s : void 0 }), i && /* @__PURE__ */ (0, M.jsxDEV)("span", {
			id: s,
			role: "tooltip",
			className: V("pointer-events-none absolute left-1/2 -translate-x-1/2 z-50 px-2.5 py-1 text-xs font-medium whitespace-nowrap rounded-[var(--ui-radius-sm)]", "bg-[var(--ui-text)] text-[var(--ui-bg)] shadow-[var(--ui-shadow-md)]", r === "top" ? "bottom-full mb-2" : "top-full mt-2"),
			children: t
		}, void 0, !1, {
			fileName: $,
			lineNumber: 221,
			columnNumber: 9
		}, this)]
	}, void 0, !0, {
		fileName: $,
		lineNumber: 210,
		columnNumber: 5
	}, this);
}
function Ke({ trigger: e, items: t, align: n = "right" }) {
	let [r, i] = l(!1), o = c(null);
	return a(() => {
		let e = (e) => {
			o.current && !o.current.contains(e.target) && i(!1);
		}, t = (e) => {
			e.key === "Escape" && i(!1);
		};
		return document.addEventListener("mousedown", e), document.addEventListener("keydown", t), () => {
			document.removeEventListener("mousedown", e), document.removeEventListener("keydown", t);
		};
	}, []), /* @__PURE__ */ (0, M.jsxDEV)("div", {
		ref: o,
		className: "relative inline-block",
		children: [/* @__PURE__ */ (0, M.jsxDEV)("div", {
			onClick: () => i((e) => !e),
			className: "inline-flex",
			children: e
		}, void 0, !1, {
			fileName: $,
			lineNumber: 277,
			columnNumber: 7
		}, this), r && /* @__PURE__ */ (0, M.jsxDEV)("div", {
			role: "menu",
			className: V("absolute z-50 mt-1.5 min-w-[200px] p-1 bg-[var(--ui-surface-elevated)] border border-[var(--ui-border)] rounded-[var(--ui-radius-md)] shadow-[var(--ui-shadow-md)]", n === "right" ? "right-0" : "left-0"),
			children: t.map((e) => /* @__PURE__ */ (0, M.jsxDEV)("button", {
				type: "button",
				role: "menuitem",
				disabled: e.disabled,
				onClick: () => {
					e.disabled || (e.onSelect(), i(!1));
				},
				className: V("w-full flex items-center justify-between gap-3 px-2.5 py-2 text-xs font-medium rounded-[var(--ui-radius-sm)] text-left transition-colors", "focus-visible:outline-2 focus-visible:outline-[var(--ui-ring)] disabled:opacity-45 disabled:pointer-events-none", e.danger ? "text-[var(--ui-danger-text)] hover:bg-[var(--ui-danger-soft)]" : "text-[var(--ui-text)] hover:bg-[var(--ui-surface-subtle)]"),
				children: [/* @__PURE__ */ (0, M.jsxDEV)("span", {
					className: "flex items-center gap-2 truncate",
					children: [e.icon && /* @__PURE__ */ (0, M.jsxDEV)("span", {
						className: "shrink-0",
						children: e.icon
					}, void 0, !1, {
						fileName: $,
						lineNumber: 308,
						columnNumber: 31
					}, this), /* @__PURE__ */ (0, M.jsxDEV)("span", {
						className: "truncate",
						children: e.label
					}, void 0, !1, {
						fileName: $,
						lineNumber: 309,
						columnNumber: 17
					}, this)]
				}, void 0, !0, {
					fileName: $,
					lineNumber: 307,
					columnNumber: 15
				}, this), e.shortcut && /* @__PURE__ */ (0, M.jsxDEV)("span", {
					className: "text-[11px] font-mono text-[var(--ui-text-muted)] shrink-0",
					children: e.shortcut
				}, void 0, !1, {
					fileName: $,
					lineNumber: 312,
					columnNumber: 17
				}, this)]
			}, e.id, !0, {
				fileName: $,
				lineNumber: 289,
				columnNumber: 13
			}, this))
		}, void 0, !1, {
			fileName: $,
			lineNumber: 281,
			columnNumber: 9
		}, this)]
	}, void 0, !0, {
		fileName: $,
		lineNumber: 276,
		columnNumber: 5
	}, this);
}
export { Le as Accordion, Ee as Alert, Ae as Avatar, je as AvatarGroup, Se as Badge, Re as Breadcrumb, ie as Button, ae as ButtonGroup, he as Card, ye as CardContent, ve as CardDescription, be as CardFooter, ge as CardHeader, _e as CardTitle, K as Checkbox, Be as DataTable, We as Drawer, Ke as DropdownMenu, Me as EmptyState, se as Input, He as Modal, ze as Pagination, De as Progress, fe as RadioGroup, pe as SegmentedControl, ue as Select, Oe as Skeleton, xe as StatCard, we as StatusIndicator, de as Switch, P as THEME_PRESETS, Ie as Tabs, ce as Textarea, ee as ThemeProvider, Pe as ToastProvider, Ge as Tooltip, V as cn, te as useTheme, Fe as useToast };
