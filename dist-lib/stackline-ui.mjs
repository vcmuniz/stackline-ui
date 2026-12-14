import e, { createContext as t, forwardRef as n, useCallback as r, useContext as i, useEffect as a, useId as o, useMemo as s, useRef as c, useState as l } from "react";
import { jsx as u, jsxs as d } from "react/jsx-runtime";
import { AlertCircle as f, ArrowDown as p, ArrowDownRight as m, ArrowUp as h, ArrowUpDown as g, ArrowUpRight as _, Check as v, CheckCircle2 as y, ChevronDown as b, ChevronLeft as x, ChevronRight as S, FolderOpen as C, Info as w, Loader2 as T, Minus as E, Search as D, TriangleAlert as O, X as k } from "lucide-react";
// src/lib/theme/ThemeProvider.tsx
var A = [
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
], j = {
	mode: "light",
	primaryColor: "#1d4ed8",
	radiusBase: 8,
	density: "comfortable",
	presetId: "cobalt"
}, M = "vertice-ui-theme-v1", N = t(null);
function P(e, t) {
	let n = e.replace("#", "");
	if (n.length !== 6 && n.length !== 3) return `rgba(29, 78, 216, ${t})`;
	let r = n.length === 3 ? n.split("").map((e) => e + e).join("") : n, i = parseInt(r.slice(0, 2), 16), a = parseInt(r.slice(2, 4), 16), o = parseInt(r.slice(4, 6), 16);
	return Number.isNaN(i) || Number.isNaN(a) || Number.isNaN(o) ? `rgba(29, 78, 216, ${t})` : `rgba(${i}, ${a}, ${o}, ${t})`;
}
function F(e) {
	let t = e.replace("#", "");
	if (t.length !== 6) return "#ffffff";
	let n = parseInt(t.slice(0, 2), 16), r = parseInt(t.slice(2, 4), 16), i = parseInt(t.slice(4, 6), 16);
	return (.299 * n + .587 * r + .114 * i) / 255 > .62 ? "#0f172a" : "#ffffff";
}
function I(e, t) {
	let n = e.replace("#", "");
	if (n.length !== 6) return e;
	let r = (e) => Math.max(0, Math.min(255, e));
	return `#${[
		r(parseInt(n.slice(0, 2), 16) + t),
		r(parseInt(n.slice(2, 4), 16) + t),
		r(parseInt(n.slice(4, 6), 16) + t)
	].map((e) => e.toString(16).padStart(2, "0")).join("")}`;
}
function L({ children: e, defaultTheme: t, persist: n = !0 }) {
	let [r, i] = l(() => {
		if (n && typeof window < "u") try {
			let e = window.localStorage.getItem(M);
			if (e) return {
				...j,
				...t,
				...JSON.parse(e)
			};
		} catch {}
		return {
			...j,
			...t
		};
	});
	a(() => {
		let e = document.documentElement;
		r.mode === "dark" ? e.classList.add("dark") : e.classList.remove("dark");
		let t = A.find((e) => e.id === r.presetId), i = t ? r.mode === "dark" ? t.primaryDark : t.primaryLight : r.primaryColor, a = t ? r.mode === "dark" ? t.primaryHoverDark : t.primaryHoverLight : I(r.primaryColor, r.mode === "dark" ? 18 : -18), o = F(i);
		if (e.style.setProperty("--ui-primary", i), e.style.setProperty("--ui-primary-hover", a), e.style.setProperty("--ui-primary-soft", P(i, r.mode === "dark" ? .16 : .1)), e.style.setProperty("--ui-primary-foreground", o), e.style.setProperty("--ui-ring", i), e.style.setProperty("--ui-radius-base", `${r.radiusBase}px`), n) try {
			window.localStorage.setItem(M, JSON.stringify(r));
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
			if (e.key === M && e.newValue) try {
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
			let t = A.find((t) => t.id === e);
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
		resetTheme: () => i(j),
		exportCssTokens: () => {
			let e = A.find((e) => e.id === r.presetId), t = e ? e.primaryLight : r.primaryColor, n = e ? e.primaryHoverLight : I(r.primaryColor, -18), i = e ? e.primaryDark : I(r.primaryColor, 24), a = e ? e.primaryHoverDark : I(r.primaryColor, 42);
			return `:root {
  --ui-primary: ${t};
  --ui-primary-hover: ${n};
  --ui-primary-soft: ${P(t, .1)};
  --ui-primary-foreground: ${F(t)};
  --ui-radius-base: ${r.radiusBase}px;
  --ui-bg: #f8fafc;
  --ui-surface: #ffffff;
  --ui-text: #0f172a;
  --ui-border: #e2e8f0;
}

.dark {
  --ui-primary: ${i};
  --ui-primary-hover: ${a};
  --ui-primary-soft: ${P(i, .16)};
  --ui-primary-foreground: ${F(i)};
  --ui-bg: #0b0f17;
  --ui-surface: #111827;
  --ui-text: #f8fafc;
  --ui-border: #1e293b;
}`;
		}
	}), [r]);
	return /* @__PURE__ */ u(N.Provider, {
		value: o,
		children: e
	});
}
function R() {
	let e = i(N);
	if (!e) throw Error("useTheme deve ser usado dentro de um ThemeProvider");
	return e;
}
// src/lib/utils/cn.ts
function z(...e) {
	let t = [];
	for (let n of e) if (n) {
		if (typeof n == "string" || typeof n == "number") t.push(String(n));
		else if (typeof n == "object") for (let [e, r] of Object.entries(n)) r && t.push(e);
	}
	return t.join(" ");
}
// src/lib/components/Button.tsx
var B = {
	sm: "h-8 px-3 text-xs gap-1.5",
	md: "h-10 px-4 text-sm gap-2",
	lg: "h-11 px-5 text-sm gap-2"
};
function V(e) {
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
var H = n(({ variant: e = "solid", color: t = "primary", size: n = "md", loading: r = !1, disabled: i, leftIcon: a, rightIcon: o, fullWidth: s = !1, className: c, children: l, style: f, type: p = "button", ...m }, h) => {
	let g = i || r, { isCustom: _, token: v, style: y } = V(t), b = "";
	if (_) b = e === "solid" ? "bg-[var(--btn-custom)] text-white hover:opacity-90 border border-transparent shadow-[var(--ui-shadow-sm)]" : e === "outline" ? "bg-transparent border border-[var(--btn-custom)] text-[var(--btn-custom)] hover:bg-[color-mix(in_srgb,var(--btn-custom)_10%,transparent)]" : e === "soft" ? "bg-[color-mix(in_srgb,var(--btn-custom)_12%,transparent)] text-[var(--btn-custom)] border border-transparent hover:bg-[color-mix(in_srgb,var(--btn-custom)_20%,transparent)]" : e === "ghost" ? "bg-transparent text-[var(--btn-custom)] border border-transparent hover:bg-[color-mix(in_srgb,var(--btn-custom)_10%,transparent)]" : "bg-transparent text-[var(--btn-custom)] underline-offset-4 hover:underline border border-transparent px-1";
	else if (v === "neutral") b = e === "solid" ? "bg-[var(--ui-text)] text-[var(--ui-bg)] hover:opacity-90 border border-transparent shadow-[var(--ui-shadow-sm)]" : e === "outline" ? "bg-[var(--ui-surface)] text-[var(--ui-text)] border border-[var(--ui-border-strong)] hover:bg-[var(--ui-surface-subtle)]" : e === "soft" ? "bg-[var(--ui-surface-subtle)] text-[var(--ui-text)] border border-transparent hover:bg-[var(--ui-border)]" : e === "ghost" ? "bg-transparent text-[var(--ui-text-secondary)] border border-transparent hover:bg-[var(--ui-surface-subtle)] hover:text-[var(--ui-text)]" : "bg-transparent text-[var(--ui-text)] underline-offset-4 hover:underline border border-transparent px-1";
	else if (v === "primary") b = e === "solid" ? "bg-[var(--ui-primary)] text-[var(--ui-primary-foreground)] hover:bg-[var(--ui-primary-hover)] border border-transparent shadow-[var(--ui-shadow-sm)]" : e === "outline" ? "bg-transparent text-[var(--ui-primary)] border border-[var(--ui-primary)] hover:bg-[var(--ui-primary-soft)]" : e === "soft" ? "bg-[var(--ui-primary-soft)] text-[var(--ui-primary)] border border-transparent hover:opacity-85" : e === "ghost" ? "bg-transparent text-[var(--ui-primary)] border border-transparent hover:bg-[var(--ui-primary-soft)]" : "bg-transparent text-[var(--ui-primary)] underline-offset-4 hover:underline border border-transparent px-1";
	else {
		let t = `var(--ui-${v})`, n = `var(--ui-${v}-soft)`, r = `var(--ui-${v}-text)`;
		b = e === "solid" ? `bg-[${t}] text-white hover:opacity-90 border border-transparent shadow-[var(--ui-shadow-sm)]` : e === "outline" ? `bg-transparent text-[${r}] border border-[${t}] hover:bg-[${n}]` : e === "soft" ? `bg-[${n}] text-[${r}] border border-transparent hover:opacity-85` : e === "ghost" ? `bg-transparent text-[${r}] border border-transparent hover:bg-[${n}]` : `bg-transparent text-[${r}] underline-offset-4 hover:underline border border-transparent px-1`;
	}
	let x = !_ && v !== "neutral" && v !== "primary" ? {
		"--btn-sem": `var(--ui-${v})`,
		"--btn-sem-soft": `var(--ui-${v}-soft)`,
		"--btn-sem-text": `var(--ui-${v}-text)`
	} : void 0;
	return !_ && v !== "neutral" && v !== "primary" && (b = e === "solid" ? "bg-[var(--btn-sem)] text-white hover:opacity-90 border border-transparent shadow-[var(--ui-shadow-sm)]" : e === "outline" ? "bg-transparent text-[var(--btn-sem-text)] border border-[var(--btn-sem)] hover:bg-[var(--btn-sem-soft)]" : e === "soft" ? "bg-[var(--btn-sem-soft)] text-[var(--btn-sem-text)] border border-transparent hover:opacity-85" : e === "ghost" ? "bg-transparent text-[var(--btn-sem-text)] border border-transparent hover:bg-[var(--btn-sem-soft)]" : "bg-transparent text-[var(--btn-sem-text)] underline-offset-4 hover:underline border border-transparent px-1"), /* @__PURE__ */ d("button", {
		ref: h,
		type: p,
		disabled: g,
		"aria-busy": r || void 0,
		style: {
			...y,
			...x,
			...f
		},
		className: z("inline-flex items-center justify-center font-medium whitespace-nowrap shrink-0 select-none", "rounded-[var(--ui-radius-md)] transition-all duration-150 ease-[cubic-bezier(0.16,1,0.3,1)]", "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ui-ring)]", "disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98]", B[n], b, s && "w-full", c),
		...m,
		children: [
			r ? /* @__PURE__ */ u(T, {
				className: "h-4 w-4 animate-spin shrink-0",
				"aria-hidden": "true"
			}) : a && /* @__PURE__ */ u("span", {
				className: "shrink-0 inline-flex items-center",
				children: a
			}),
			l && /* @__PURE__ */ u("span", {
				className: "truncate",
				children: l
			}),
			!r && o && /* @__PURE__ */ u("span", {
				className: "shrink-0 inline-flex items-center",
				children: o
			})
		]
	});
});
H.displayName = "Button";
function ee({ children: e, className: t }) {
	return /* @__PURE__ */ u("div", {
		role: "group",
		className: z("inline-flex items-center [&>*:not(:first-child)]:rounded-l-none [&>*:not(:last-child)]:rounded-r-none [&>*:not(:first-child)]:-ml-px", t),
		children: e
	});
}
// src/lib/components/Input.tsx
var U = {
	sm: "h-8 text-xs px-2.5",
	md: "h-10 text-sm px-3",
	lg: "h-11 text-sm px-3.5"
}, W = n(({ label: e, helperText: t, errorText: n, status: r = "default", size: i = "md", leftAddon: a, rightAddon: s, clearable: c = !1, onClear: l, containerClassName: f, className: p, id: m, value: h, required: g, disabled: _, ...v }, y) => {
	let b = o(), x = m || b, S = `${x}-msg`, C = n ? "error" : r, w = h != null && String(h).length > 0, T = C === "error" ? "border-[var(--ui-danger)] focus-within:ring-2 focus-within:ring-[var(--ui-danger-soft)]" : C === "success" ? "border-[var(--ui-success)] focus-within:ring-2 focus-within:ring-[var(--ui-success-soft)]" : "border-[var(--ui-border-strong)] hover:border-[var(--ui-text-muted)] focus-within:border-[var(--ui-primary)] focus-within:ring-2 focus-within:ring-[var(--ui-primary-soft)]";
	return /* @__PURE__ */ d("div", {
		className: z("flex flex-col gap-1.5 w-full", f),
		children: [
			e && /* @__PURE__ */ d("label", {
				htmlFor: x,
				className: "text-xs font-medium text-[var(--ui-text-secondary)] flex items-center gap-1",
				children: [/* @__PURE__ */ u("span", { children: e }), g && /* @__PURE__ */ u("span", {
					className: "text-[var(--ui-danger)]",
					"aria-hidden": "true",
					children: "*"
				})]
			}),
			/* @__PURE__ */ d("div", {
				className: z("flex items-center w-full bg-[var(--ui-surface)] border rounded-[var(--ui-radius-md)] transition-all duration-150", T, _ && "opacity-55 bg-[var(--ui-surface-subtle)] cursor-not-allowed"),
				children: [
					a && /* @__PURE__ */ u("span", {
						className: "pl-3 text-[var(--ui-text-muted)] shrink-0 inline-flex items-center",
						children: a
					}),
					/* @__PURE__ */ u("input", {
						ref: y,
						id: x,
						value: h,
						disabled: _,
						required: g,
						"aria-invalid": C === "error" || void 0,
						"aria-describedby": n || t ? S : void 0,
						className: z("w-full bg-transparent text-[var(--ui-text)] placeholder:text-[var(--ui-text-muted)] focus:outline-none disabled:cursor-not-allowed", U[i], !!a && "pl-2", !!(s || c && w) && "pr-2", p),
						...v
					}),
					c && w && !_ && /* @__PURE__ */ u("button", {
						type: "button",
						onClick: l,
						"aria-label": "Limpar campo",
						className: "p-1 mr-1.5 rounded text-[var(--ui-text-muted)] hover:text-[var(--ui-text)] hover:bg-[var(--ui-surface-subtle)] focus-visible:outline-2 focus-visible:outline-[var(--ui-ring)]",
						children: /* @__PURE__ */ u(k, {
							className: "h-3.5 w-3.5",
							"aria-hidden": "true"
						})
					}),
					s && /* @__PURE__ */ u("span", {
						className: "pr-3 text-[var(--ui-text-muted)] shrink-0 inline-flex items-center",
						children: s
					})
				]
			}),
			(n || t) && /* @__PURE__ */ u("p", {
				id: S,
				className: z("text-xs", C === "error" ? "text-[var(--ui-danger-text)]" : C === "success" ? "text-[var(--ui-success-text)]" : "text-[var(--ui-text-muted)]"),
				children: n || t
			})
		]
	});
});
W.displayName = "Input";
var G = n(({ label: e, helperText: t, errorText: n, status: r = "default", containerClassName: i, className: a, id: s, required: c, disabled: l, rows: f = 4, ...p }, m) => {
	let h = o(), g = s || h, _ = `${g}-msg`, v = n ? "error" : r, y = v === "error" ? "border-[var(--ui-danger)] focus:ring-2 focus:ring-[var(--ui-danger-soft)]" : v === "success" ? "border-[var(--ui-success)] focus:ring-2 focus:ring-[var(--ui-success-soft)]" : "border-[var(--ui-border-strong)] hover:border-[var(--ui-text-muted)] focus:border-[var(--ui-primary)] focus:ring-2 focus:ring-[var(--ui-primary-soft)]";
	return /* @__PURE__ */ d("div", {
		className: z("flex flex-col gap-1.5 w-full", i),
		children: [
			e && /* @__PURE__ */ d("label", {
				htmlFor: g,
				className: "text-xs font-medium text-[var(--ui-text-secondary)] flex items-center gap-1",
				children: [/* @__PURE__ */ u("span", { children: e }), c && /* @__PURE__ */ u("span", {
					className: "text-[var(--ui-danger)]",
					"aria-hidden": "true",
					children: "*"
				})]
			}),
			/* @__PURE__ */ u("textarea", {
				ref: m,
				id: g,
				rows: f,
				disabled: l,
				required: c,
				"aria-invalid": v === "error" || void 0,
				"aria-describedby": n || t ? _ : void 0,
				className: z("w-full px-3 py-2.5 text-sm bg-[var(--ui-surface)] text-[var(--ui-text)] placeholder:text-[var(--ui-text-muted)]", "border rounded-[var(--ui-radius-md)] transition-all duration-150 focus:outline-none disabled:opacity-55 disabled:cursor-not-allowed", y, a),
				...p
			}),
			(n || t) && /* @__PURE__ */ u("p", {
				id: _,
				className: z("text-xs", v === "error" ? "text-[var(--ui-danger-text)]" : "text-[var(--ui-text-muted)]"),
				children: n || t
			})
		]
	});
});
G.displayName = "Textarea";
// src/lib/components/Select.tsx
var te = {
	sm: "h-8 px-2.5 text-xs",
	md: "h-10 px-3 text-sm",
	lg: "h-11 px-3.5 text-sm"
};
function ne({ options: e, value: t, onChange: n, placeholder: r = "Selecionar opção...", label: i, helperText: s, errorText: f, searchable: p = !1, clearable: m = !1, disabled: h = !1, size: g = "md", className: _ }) {
	let [y, x] = l(!1), [S, C] = l(""), [w, T] = l(-1), E = c(null), O = c(null), A = o(), j = o(), M = e.find((e) => e.value === t), N = p && S.trim() ? e.filter((e) => e.label.toLowerCase().includes(S.toLowerCase()) || e.description?.toLowerCase().includes(S.toLowerCase())) : e;
	a(() => {
		let e = (e) => {
			E.current && !E.current.contains(e.target) && x(!1);
		};
		return document.addEventListener("mousedown", e), () => document.removeEventListener("mousedown", e);
	}, []), a(() => {
		y ? (T(Math.max(0, N.findIndex((e) => e.value === t))), p && setTimeout(() => O.current?.focus(), 10)) : C("");
	}, [y, p]);
	let P = (e) => {
		e.disabled || (n?.(e.value), x(!1));
	};
	return /* @__PURE__ */ d("div", {
		ref: E,
		className: z("relative flex flex-col gap-1.5 w-full", _),
		onKeyDown: (e) => {
			h || (y ? e.key === "Escape" ? (e.preventDefault(), x(!1)) : e.key === "ArrowDown" ? (e.preventDefault(), T((e) => e + 1 < N.length ? e + 1 : 0)) : e.key === "ArrowUp" ? (e.preventDefault(), T((e) => e - 1 >= 0 ? e - 1 : N.length - 1)) : e.key === "Enter" && w >= 0 && N[w] && (e.preventDefault(), P(N[w])) : (e.key === "Enter" || e.key === " " || e.key === "ArrowDown") && (e.preventDefault(), x(!0)));
		},
		children: [
			i && /* @__PURE__ */ u("label", {
				htmlFor: A,
				className: "text-xs font-medium text-[var(--ui-text-secondary)]",
				children: i
			}),
			/* @__PURE__ */ d("div", {
				className: "relative",
				children: [/* @__PURE__ */ d("button", {
					id: A,
					type: "button",
					role: "combobox",
					"aria-expanded": y,
					"aria-controls": j,
					"aria-haspopup": "listbox",
					disabled: h,
					onClick: () => x((e) => !e),
					className: z("w-full flex items-center justify-between gap-2 bg-[var(--ui-surface)] border rounded-[var(--ui-radius-md)] text-left transition-all duration-150", "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ui-ring)]", f ? "border-[var(--ui-danger)]" : y ? "border-[var(--ui-primary)] ring-2 ring-[var(--ui-primary-soft)]" : "border-[var(--ui-border-strong)] hover:border-[var(--ui-text-muted)]", h && "opacity-55 cursor-not-allowed bg-[var(--ui-surface-subtle)]", te[g]),
					children: [/* @__PURE__ */ u("span", {
						className: z("truncate", M ? "text-[var(--ui-text)]" : "text-[var(--ui-text-muted)]"),
						children: M ? M.label : r
					}), /* @__PURE__ */ d("span", {
						className: "flex items-center gap-1 shrink-0 text-[var(--ui-text-muted)]",
						children: [m && M && !h && /* @__PURE__ */ u("span", {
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
							children: /* @__PURE__ */ u(k, {
								className: "h-3.5 w-3.5",
								"aria-hidden": "true"
							})
						}), /* @__PURE__ */ u(b, {
							className: z("h-4 w-4 transition-transform duration-150", y && "rotate-180"),
							"aria-hidden": "true"
						})]
					})]
				}), y && /* @__PURE__ */ d("div", {
					className: "absolute z-50 mt-1.5 w-full bg-[var(--ui-surface-elevated)] border border-[var(--ui-border)] rounded-[var(--ui-radius-md)] shadow-[var(--ui-shadow-md)] overflow-hidden",
					children: [p && /* @__PURE__ */ d("div", {
						className: "p-2 border-b border-[var(--ui-border)] flex items-center gap-2",
						children: [/* @__PURE__ */ u(D, {
							className: "h-3.5 w-3.5 text-[var(--ui-text-muted)] shrink-0",
							"aria-hidden": "true"
						}), /* @__PURE__ */ u("input", {
							ref: O,
							type: "text",
							value: S,
							onChange: (e) => {
								C(e.target.value), T(0);
							},
							placeholder: "Filtrar opções...",
							"aria-label": "Filtrar opções",
							className: "w-full text-xs bg-transparent text-[var(--ui-text)] placeholder:text-[var(--ui-text-muted)] focus:outline-none"
						})]
					}), /* @__PURE__ */ u("ul", {
						id: j,
						role: "listbox",
						className: "max-h-60 overflow-y-auto py-1",
						children: N.length === 0 ? /* @__PURE__ */ u("li", {
							className: "px-3 py-4 text-xs text-center text-[var(--ui-text-muted)]",
							children: "Nenhuma opção encontrada"
						}) : N.map((e, n) => {
							let r = e.value === t, i = n === w;
							return /* @__PURE__ */ d("li", {
								role: "option",
								"aria-selected": r,
								"aria-disabled": e.disabled,
								onMouseEnter: () => T(n),
								onClick: () => P(e),
								className: z("px-3 py-2 text-sm flex items-center justify-between gap-2 cursor-pointer transition-colors", e.disabled && "opacity-45 cursor-not-allowed", i && !e.disabled && "bg-[var(--ui-surface-subtle)]", r && "text-[var(--ui-primary)] font-medium"),
								children: [/* @__PURE__ */ d("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ u("div", {
										className: "truncate",
										children: e.label
									}), e.description && /* @__PURE__ */ u("div", {
										className: "text-xs text-[var(--ui-text-muted)] truncate",
										children: e.description
									})]
								}), r && /* @__PURE__ */ u(v, {
									className: "h-4 w-4 shrink-0 text-[var(--ui-primary)]",
									"aria-hidden": "true"
								})]
							}, e.value);
						})
					})]
				})]
			}),
			(f || s) && /* @__PURE__ */ u("p", {
				className: z("text-xs", f ? "text-[var(--ui-danger-text)]" : "text-[var(--ui-text-muted)]"),
				children: f || s
			})
		]
	});
}
// src/lib/components/Controls.tsx
function K({ checked: e = !1, indeterminate: t = !1, onChange: n, label: r, description: i, disabled: a = !1, color: s = "primary", className: c }) {
	let l = o(), f = s === "primary" ? "var(--ui-primary)" : [
		"success",
		"warning",
		"danger",
		"info"
	].includes(s) ? `var(--ui-${s})` : s === "neutral" ? "var(--ui-text)" : s, p = e || t;
	return /* @__PURE__ */ d("label", {
		htmlFor: l,
		className: z("inline-flex items-start gap-2.5 select-none", a ? "opacity-50 cursor-not-allowed" : "cursor-pointer", c),
		children: [/* @__PURE__ */ d("span", {
			className: "relative flex items-center justify-center mt-0.5 shrink-0",
			children: [/* @__PURE__ */ u("input", {
				id: l,
				type: "checkbox",
				checked: e,
				disabled: a,
				onChange: (e) => n?.(e.target.checked),
				className: "peer sr-only"
			}), /* @__PURE__ */ u("span", {
				"aria-hidden": "true",
				style: p ? {
					backgroundColor: f,
					borderColor: f
				} : void 0,
				className: z("h-4 w-4 rounded-[var(--ui-radius-sm)] border flex items-center justify-center transition-all duration-150", "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[var(--ui-ring)]", !p && "bg-[var(--ui-surface)] border-[var(--ui-border-strong)]"),
				children: t ? /* @__PURE__ */ u(E, { className: "h-3 w-3 text-white stroke-[3]" }) : e ? /* @__PURE__ */ u(v, { className: "h-3 w-3 text-white stroke-[3]" }) : null
			})]
		}), (r || i) && /* @__PURE__ */ d("span", {
			className: "flex flex-col",
			children: [r && /* @__PURE__ */ u("span", {
				className: "text-sm font-medium text-[var(--ui-text)] leading-tight",
				children: r
			}), i && /* @__PURE__ */ u("span", {
				className: "text-xs text-[var(--ui-text-muted)] mt-0.5",
				children: i
			})]
		})]
	});
}
function re({ checked: e, onChange: t, label: n, description: r, disabled: i = !1, size: a = "md", color: s = "primary", className: c }) {
	let l = o(), f = s === "primary" ? "var(--ui-primary)" : [
		"success",
		"warning",
		"danger",
		"info"
	].includes(s) ? `var(--ui-${s})` : s === "neutral" ? "var(--ui-text)" : s, p = a === "sm" ? "w-8 h-4.5" : "w-10 h-5.5", m = a === "sm" ? "h-3.5 w-3.5" : "h-4 w-4", h = a === "sm" ? "translate-x-3.5" : "translate-x-4.5";
	return /* @__PURE__ */ d("div", {
		className: z("inline-flex items-center justify-between gap-3", c),
		children: [(n || r) && /* @__PURE__ */ d("label", {
			htmlFor: l,
			className: z("flex flex-col select-none", i ? "opacity-50 cursor-not-allowed" : "cursor-pointer"),
			children: [n && /* @__PURE__ */ u("span", {
				className: "text-sm font-medium text-[var(--ui-text)]",
				children: n
			}), r && /* @__PURE__ */ u("span", {
				className: "text-xs text-[var(--ui-text-muted)]",
				children: r
			})]
		}), /* @__PURE__ */ u("button", {
			id: l,
			type: "button",
			role: "switch",
			"aria-checked": e,
			disabled: i,
			onClick: () => t(!e),
			style: e ? { backgroundColor: f } : void 0,
			className: z("relative inline-flex shrink-0 items-center rounded-full p-0.5 transition-colors duration-150", "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ui-ring)]", !e && "bg-[var(--ui-border-strong)]", i && "opacity-50 cursor-not-allowed", p),
			children: /* @__PURE__ */ u("span", {
				"aria-hidden": "true",
				className: z("pointer-events-none inline-block rounded-full bg-white shadow-sm transition-transform duration-150", m, e ? h : "translate-x-0.5")
			})
		})]
	});
}
function ie({ options: e, value: t, onChange: n, name: r, label: i, orientation: a = "vertical", className: s }) {
	let c = o(), l = r || c;
	return /* @__PURE__ */ d("fieldset", {
		className: z("flex flex-col gap-2", s),
		children: [i && /* @__PURE__ */ u("legend", {
			className: "text-xs font-medium text-[var(--ui-text-secondary)] mb-1",
			children: i
		}), /* @__PURE__ */ u("div", {
			className: z("flex gap-3", a === "vertical" ? "flex-col" : "flex-row flex-wrap"),
			children: e.map((e) => {
				let r = e.value === t;
				return /* @__PURE__ */ d("label", {
					className: z("inline-flex items-start gap-2.5 select-none", e.disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"),
					children: [
						/* @__PURE__ */ u("input", {
							type: "radio",
							name: l,
							value: e.value,
							checked: r,
							disabled: e.disabled,
							onChange: () => n(e.value),
							className: "peer sr-only"
						}),
						/* @__PURE__ */ u("span", {
							"aria-hidden": "true",
							className: z("mt-0.5 h-4 w-4 rounded-full border flex items-center justify-center shrink-0 transition-all", "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[var(--ui-ring)]", r ? "border-[var(--ui-primary)] border-[5px] bg-white" : "border-[var(--ui-border-strong)] bg-[var(--ui-surface)]")
						}),
						/* @__PURE__ */ d("span", {
							className: "flex flex-col",
							children: [/* @__PURE__ */ u("span", {
								className: "text-sm font-medium text-[var(--ui-text)] leading-tight",
								children: e.label
							}), e.description && /* @__PURE__ */ u("span", {
								className: "text-xs text-[var(--ui-text-muted)] mt-0.5",
								children: e.description
							})]
						})
					]
				}, e.value);
			})
		})]
	});
}
function ae({ options: e, value: t, onChange: n, size: r = "md", className: i }) {
	return /* @__PURE__ */ u("div", {
		role: "tablist",
		className: z("inline-flex items-center p-1 bg-[var(--ui-surface-subtle)] border border-[var(--ui-border)] rounded-[var(--ui-radius-md)] gap-1", i),
		children: e.map((e) => {
			let i = e.value === t;
			return /* @__PURE__ */ d("button", {
				type: "button",
				role: "tab",
				"aria-selected": i,
				onClick: () => n(e.value),
				className: z("inline-flex items-center justify-center gap-1.5 font-medium whitespace-nowrap shrink-0 rounded-[var(--ui-radius-sm)] transition-all duration-150", "focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--ui-ring)]", r === "sm" ? "px-2.5 py-1 text-xs" : "px-3 py-1.5 text-xs", i ? "bg-[var(--ui-surface)] text-[var(--ui-text)] shadow-[var(--ui-shadow-sm)]" : "text-[var(--ui-text-muted)] hover:text-[var(--ui-text)]"),
				children: [e.icon && /* @__PURE__ */ u("span", {
					className: "shrink-0",
					children: e.icon
				}), /* @__PURE__ */ u("span", { children: e.label })]
			}, e.value);
		})
	});
}
// src/lib/components/Card.tsx
var q = {
	none: "",
	sm: "p-4",
	md: "p-5",
	lg: "p-6"
};
function J({ padding: e = "md", interactive: t = !1, className: n, children: r, ...i }) {
	return /* @__PURE__ */ u("div", {
		className: z("bg-[var(--ui-surface)] text-[var(--ui-text)] border border-[var(--ui-border)] rounded-[var(--ui-radius-lg)]", t && "transition-colors duration-150 hover:border-[var(--ui-border-strong)] cursor-pointer", q[e], n),
		...i,
		children: r
	});
}
function oe({ className: e, children: t, ...n }) {
	return /* @__PURE__ */ u("div", {
		className: z("flex items-start justify-between gap-4 pb-4", e),
		...n,
		children: t
	});
}
function se({ className: e, children: t, ...n }) {
	return /* @__PURE__ */ u("h3", {
		className: z("text-base font-semibold text-[var(--ui-text)] tracking-tight", e),
		...n,
		children: t
	});
}
function ce({ className: e, children: t, ...n }) {
	return /* @__PURE__ */ u("p", {
		className: z("text-xs text-[var(--ui-text-muted)] mt-0.5", e),
		...n,
		children: t
	});
}
function le({ className: e, children: t, ...n }) {
	return /* @__PURE__ */ u("div", {
		className: z("text-sm text-[var(--ui-text-secondary)]", e),
		...n,
		children: t
	});
}
function ue({ className: e, children: t, ...n }) {
	return /* @__PURE__ */ u("div", {
		className: z("flex items-center justify-between gap-3 pt-4 mt-4 border-t border-[var(--ui-border)]", e),
		...n,
		children: t
	});
}
function de({ label: e, value: t, delta: n, deltaTrend: r = "neutral", context: i, className: a }) {
	let o = r === "up" ? _ : r === "down" ? m : E, s = r === "up" ? "text-[var(--ui-success-text)]" : r === "down" ? "text-[var(--ui-danger-text)]" : "text-[var(--ui-text-muted)]";
	return /* @__PURE__ */ d(J, {
		padding: "md",
		className: z("flex flex-col justify-between gap-2", a),
		children: [
			/* @__PURE__ */ u("span", {
				className: "text-xs font-medium text-[var(--ui-text-muted)]",
				children: e
			}),
			/* @__PURE__ */ d("div", {
				className: "flex items-baseline justify-between gap-3",
				children: [/* @__PURE__ */ u("span", {
					className: "text-2xl font-semibold text-[var(--ui-text)] font-mono tabular-nums tracking-tight",
					children: t
				}), n && /* @__PURE__ */ d("span", {
					className: z("inline-flex items-center gap-0.5 text-xs font-medium font-mono tabular-nums shrink-0", s),
					children: [/* @__PURE__ */ u(o, {
						className: "h-3.5 w-3.5",
						"aria-hidden": "true"
					}), /* @__PURE__ */ u("span", { children: n })]
				})]
			}),
			i && /* @__PURE__ */ u("span", {
				className: "text-xs text-[var(--ui-text-muted)]",
				children: i
			})
		]
	});
}
// src/lib/components/Badge.tsx
function fe({ children: e, color: t = "neutral", variant: n = "soft", icon: r, onRemove: i, className: a }) {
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
	}, l = n === "solid" ? "bg-[var(--badge-base)] text-white border-transparent" : n === "outline" ? "bg-transparent text-[var(--badge-text)] border-[var(--badge-base)]" : "bg-[var(--badge-soft)] text-[var(--badge-text)] border-transparent") : (c = { "--badge-custom": t }, l = n === "solid" ? "bg-[var(--badge-custom)] text-white border-transparent" : n === "outline" ? "bg-transparent text-[var(--badge-custom)] border-[var(--badge-custom)]" : "bg-[color-mix(in_srgb,var(--badge-custom)_14%,transparent)] text-[var(--badge-custom)] border-transparent"), /* @__PURE__ */ d("span", {
		style: c,
		className: z("inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium border rounded-[var(--ui-radius-sm)] whitespace-nowrap shrink-0", l, a),
		children: [
			r && /* @__PURE__ */ u("span", {
				className: "shrink-0 inline-flex items-center",
				children: r
			}),
			/* @__PURE__ */ u("span", { children: e }),
			i && /* @__PURE__ */ u("button", {
				type: "button",
				onClick: i,
				"aria-label": "Remover item",
				className: "ml-0.5 p-0.5 rounded hover:bg-black/10 dark:hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-[var(--ui-ring)]",
				children: /* @__PURE__ */ u(k, {
					className: "h-3 w-3",
					"aria-hidden": "true"
				})
			})
		]
	});
}
var pe = {
	success: {
		Icon: y,
		cls: "text-[var(--ui-success-text)]"
	},
	warning: {
		Icon: O,
		cls: "text-[var(--ui-warning-text)]"
	},
	danger: {
		Icon: f,
		cls: "text-[var(--ui-danger-text)]"
	},
	info: {
		Icon: w,
		cls: "text-[var(--ui-info-text)]"
	},
	neutral: {
		Icon: w,
		cls: "text-[var(--ui-text-muted)]"
	}
};
function me({ status: e, label: t, className: n }) {
	let { Icon: r, cls: i } = pe[e];
	return /* @__PURE__ */ d("span", {
		className: z("inline-flex items-center gap-1.5 text-xs font-medium whitespace-nowrap", i, n),
		children: [/* @__PURE__ */ u(r, {
			className: "h-3.5 w-3.5 shrink-0",
			"aria-hidden": "true"
		}), /* @__PURE__ */ u("span", { children: t })]
	});
}
// src/lib/components/Alert.tsx
var he = {
	info: {
		Icon: w,
		bg: "bg-[var(--ui-info-soft)]",
		border: "border-[color-mix(in_srgb,var(--ui-info)_35%,transparent)]",
		iconColor: "text-[var(--ui-info-text)]"
	},
	success: {
		Icon: y,
		bg: "bg-[var(--ui-success-soft)]",
		border: "border-[color-mix(in_srgb,var(--ui-success)_35%,transparent)]",
		iconColor: "text-[var(--ui-success-text)]"
	},
	warning: {
		Icon: O,
		bg: "bg-[var(--ui-warning-soft)]",
		border: "border-[color-mix(in_srgb,var(--ui-warning)_35%,transparent)]",
		iconColor: "text-[var(--ui-warning-text)]"
	},
	danger: {
		Icon: f,
		bg: "bg-[var(--ui-danger-soft)]",
		border: "border-[color-mix(in_srgb,var(--ui-danger)_35%,transparent)]",
		iconColor: "text-[var(--ui-danger-text)]"
	}
};
function ge({ type: e = "info", title: t, description: n, action: r, closable: i = !1, onClose: a, className: o }) {
	let { Icon: s, bg: c, border: l, iconColor: f } = he[e];
	return /* @__PURE__ */ d("div", {
		role: e === "danger" || e === "warning" ? "alert" : "status",
		className: z("flex items-start gap-3 p-4 border rounded-[var(--ui-radius-md)]", c, l, o),
		children: [
			/* @__PURE__ */ u(s, {
				className: z("h-4 w-4 shrink-0 mt-0.5", f),
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ d("div", {
				className: "flex-1 min-w-0",
				children: [
					t && /* @__PURE__ */ u("div", {
						className: "text-sm font-semibold text-[var(--ui-text)]",
						children: t
					}),
					n && /* @__PURE__ */ u("div", {
						className: z("text-xs text-[var(--ui-text-secondary)]", t && "mt-1"),
						children: n
					}),
					r && /* @__PURE__ */ u("div", {
						className: "mt-3",
						children: r
					})
				]
			}),
			i && a && /* @__PURE__ */ u("button", {
				type: "button",
				onClick: a,
				"aria-label": "Fechar alerta",
				className: "p-1 rounded text-[var(--ui-text-muted)] hover:text-[var(--ui-text)] hover:bg-black/5 dark:hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-[var(--ui-ring)]",
				children: /* @__PURE__ */ u(k, {
					className: "h-4 w-4",
					"aria-hidden": "true"
				})
			})
		]
	});
}
// src/lib/components/Feedback.tsx
function _e({ value: e, max: t = 100, label: n, showValue: r = !1, color: i = "primary", size: a = "md", className: o }) {
	let s = Math.max(0, Math.min(100, e / t * 100)), c = i === "primary" ? "var(--ui-primary)" : [
		"success",
		"warning",
		"danger",
		"info"
	].includes(i) ? `var(--ui-${i})` : i === "neutral" ? "var(--ui-text)" : i;
	return /* @__PURE__ */ d("div", {
		className: z("w-full flex flex-col gap-1.5", o),
		children: [(n || r) && /* @__PURE__ */ d("div", {
			className: "flex items-center justify-between text-xs",
			children: [n && /* @__PURE__ */ u("span", {
				className: "font-medium text-[var(--ui-text-secondary)]",
				children: n
			}), r && /* @__PURE__ */ d("span", {
				className: "font-mono tabular-nums text-[var(--ui-text-muted)]",
				children: [Math.round(s), "%"]
			})]
		}), /* @__PURE__ */ u("div", {
			role: "progressbar",
			"aria-valuenow": Math.round(s),
			"aria-valuemin": 0,
			"aria-valuemax": 100,
			className: z("w-full bg-[var(--ui-surface-subtle)] rounded-full overflow-hidden", a === "sm" ? "h-1.5" : "h-2.5"),
			children: /* @__PURE__ */ u("div", {
				style: {
					width: `${s}%`,
					backgroundColor: c
				},
				className: "h-full rounded-full transition-all duration-300 ease-out"
			})
		})]
	});
}
function Y({ className: e }) {
	return /* @__PURE__ */ u("div", {
		"aria-hidden": "true",
		className: z("animate-pulse bg-[var(--ui-surface-subtle)] rounded-[var(--ui-radius-sm)]", e)
	});
}
var ve = {
	sm: "h-8 w-8 text-xs",
	md: "h-10 w-10 text-sm",
	lg: "h-12 w-12 text-base"
};
function ye({ src: e, alt: t, initials: n, size: r = "md", className: i }) {
	let [a, o] = l(!1), s = n || t.split(" ").slice(0, 2).map((e) => e[0]).join("").toUpperCase();
	return /* @__PURE__ */ u("span", {
		className: z("inline-flex items-center justify-center rounded-full overflow-hidden shrink-0 bg-[var(--ui-primary-soft)] text-[var(--ui-primary)] font-semibold border border-[var(--ui-border)]", ve[r], i),
		children: e && !a ? /* @__PURE__ */ u("img", {
			src: e,
			alt: t,
			referrerPolicy: "no-referrer",
			onError: () => o(!0),
			className: "h-full w-full object-cover"
		}) : /* @__PURE__ */ u("span", {
			"aria-label": t,
			children: s
		})
	});
}
function be({ children: e, className: t }) {
	return /* @__PURE__ */ u("div", {
		className: z("flex items-center -space-x-2 [&>*]:ring-2 [&>*]:ring-[var(--ui-surface)]", t),
		children: e
	});
}
function X({ icon: e, title: t, description: n, action: r, className: i }) {
	return /* @__PURE__ */ d("div", {
		className: z("flex flex-col items-center justify-center text-center py-8 px-4 max-w-md mx-auto", i),
		children: [
			/* @__PURE__ */ u("div", {
				className: "h-11 w-11 rounded-[var(--ui-radius-lg)] bg-[var(--ui-surface-subtle)] border border-[var(--ui-border)] flex items-center justify-center text-[var(--ui-text-muted)] mb-3",
				children: e || /* @__PURE__ */ u(C, {
					className: "h-5 w-5",
					"aria-hidden": "true"
				})
			}),
			/* @__PURE__ */ u("h4", {
				className: "text-sm font-semibold text-[var(--ui-text)]",
				children: t
			}),
			n && /* @__PURE__ */ u("p", {
				className: "text-xs text-[var(--ui-text-muted)] mt-1 leading-relaxed",
				children: n
			}),
			r && /* @__PURE__ */ u("div", {
				className: "mt-4",
				children: r
			})
		]
	});
}
var Z = t(null);
function xe({ children: e }) {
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
	return /* @__PURE__ */ d(Z.Provider, {
		value: { toast: a },
		children: [e, /* @__PURE__ */ u("div", {
			"aria-live": "polite",
			"aria-atomic": "true",
			className: "fixed bottom-4 right-4 z-[60] flex flex-col gap-2 w-full max-w-sm pointer-events-none px-4 sm:px-0",
			children: t.map((e) => {
				let t = e.type === "success" ? y : e.type === "warning" ? O : e.type === "danger" ? f : w, n = e.type === "success" ? "text-[var(--ui-success-text)]" : e.type === "warning" ? "text-[var(--ui-warning-text)]" : e.type === "danger" ? "text-[var(--ui-danger-text)]" : "text-[var(--ui-info-text)]";
				return /* @__PURE__ */ d("div", {
					role: "status",
					className: "pointer-events-auto flex items-start gap-3 p-3.5 bg-[var(--ui-surface-elevated)] border border-[var(--ui-border)] rounded-[var(--ui-radius-lg)] shadow-[var(--ui-shadow-md)]",
					children: [
						/* @__PURE__ */ u(t, {
							className: z("h-4 w-4 shrink-0 mt-0.5", n),
							"aria-hidden": "true"
						}),
						/* @__PURE__ */ d("div", {
							className: "flex-1 min-w-0",
							children: [/* @__PURE__ */ u("div", {
								className: "text-sm font-medium text-[var(--ui-text)]",
								children: e.title
							}), e.description && /* @__PURE__ */ u("div", {
								className: "text-xs text-[var(--ui-text-muted)] mt-0.5",
								children: e.description
							})]
						}),
						/* @__PURE__ */ u("button", {
							type: "button",
							onClick: () => i(e.id),
							"aria-label": "Fechar notificação",
							className: "p-1 rounded text-[var(--ui-text-muted)] hover:text-[var(--ui-text)]",
							children: /* @__PURE__ */ u(k, {
								className: "h-3.5 w-3.5",
								"aria-hidden": "true"
							})
						})
					]
				}, e.id);
			})
		})]
	});
}
function Q() {
	let e = i(Z);
	if (!e) throw Error("useToast deve ser usado dentro de um ToastProvider");
	return e;
}
// src/lib/components/Navigation.tsx
function Se({ items: e, defaultTab: t, activeTab: n, onChange: r, variant: i = "line", className: a }) {
	let [s, c] = l(t || e[0]?.id || ""), f = n === void 0 ? s : n, p = o(), m = (e) => {
		n === void 0 && c(e), r?.(e);
	}, h = e.find((e) => e.id === f) || e[0];
	return /* @__PURE__ */ d("div", {
		className: z("w-full", a),
		children: [/* @__PURE__ */ u("div", {
			role: "tablist",
			className: z("flex items-center overflow-x-auto", i === "line" ? "border-b border-[var(--ui-border)] gap-6" : "p-1 bg-[var(--ui-surface-subtle)] border border-[var(--ui-border)] rounded-[var(--ui-radius-md)] gap-1 w-fit"),
			children: e.map((e) => {
				let t = e.id === h?.id;
				return /* @__PURE__ */ d("button", {
					id: `${p}-tab-${e.id}`,
					type: "button",
					role: "tab",
					"aria-selected": t,
					"aria-controls": `${p}-panel-${e.id}`,
					disabled: e.disabled,
					onClick: () => m(e.id),
					className: z("inline-flex items-center gap-2 text-sm font-medium whitespace-nowrap shrink-0 transition-all duration-150", "focus-visible:outline-2 focus-visible:outline-[var(--ui-ring)] disabled:opacity-45 disabled:pointer-events-none", i === "line" ? z("py-2.5 border-b-2 -mb-px", t ? "border-[var(--ui-primary)] text-[var(--ui-text)]" : "border-transparent text-[var(--ui-text-muted)] hover:text-[var(--ui-text)]") : z("px-3 py-1.5 text-xs rounded-[var(--ui-radius-sm)]", t ? "bg-[var(--ui-surface)] text-[var(--ui-text)] shadow-[var(--ui-shadow-sm)]" : "text-[var(--ui-text-muted)] hover:text-[var(--ui-text)]")),
					children: [e.icon && /* @__PURE__ */ u("span", {
						className: "shrink-0",
						children: e.icon
					}), /* @__PURE__ */ u("span", { children: e.label })]
				}, e.id);
			})
		}), h && /* @__PURE__ */ u("div", {
			id: `${p}-panel-${h.id}`,
			role: "tabpanel",
			"aria-labelledby": `${p}-tab-${h.id}`,
			className: "pt-4",
			children: h.content
		})]
	});
}
function Ce({ items: e, allowMultiple: t = !1, defaultOpenIds: n = [], className: r }) {
	let [i, a] = l(n), s = o(), c = (e) => {
		a((n) => n.includes(e) ? n.filter((t) => t !== e) : t ? [...n, e] : [e]);
	};
	return /* @__PURE__ */ u("div", {
		className: z("border border-[var(--ui-border)] rounded-[var(--ui-radius-lg)] divide-y divide-[var(--ui-border)] bg-[var(--ui-surface)] overflow-hidden", r),
		children: e.map((e) => {
			let t = i.includes(e.id), n = `${s}-acc-${e.id}`;
			return /* @__PURE__ */ d("div", { children: [/* @__PURE__ */ d("button", {
				type: "button",
				"aria-expanded": t,
				"aria-controls": n,
				onClick: () => c(e.id),
				className: "w-full flex items-center justify-between gap-4 px-5 py-4 text-left text-sm font-medium text-[var(--ui-text)] hover:bg-[var(--ui-surface-subtle)] transition-colors focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[var(--ui-ring)]",
				children: [/* @__PURE__ */ u("span", { children: e.title }), /* @__PURE__ */ u(b, {
					className: z("h-4 w-4 text-[var(--ui-text-muted)] shrink-0 transition-transform duration-150", t && "rotate-180"),
					"aria-hidden": "true"
				})]
			}), t && /* @__PURE__ */ u("div", {
				id: n,
				className: "px-5 pb-4 pt-1 text-sm text-[var(--ui-text-secondary)] leading-relaxed",
				children: e.content
			})] }, e.id);
		})
	});
}
function we({ items: e, className: t }) {
	return /* @__PURE__ */ u("nav", {
		"aria-label": "Breadcrumb",
		className: z("flex items-center gap-1.5 text-xs", t),
		children: /* @__PURE__ */ u("ol", {
			className: "flex items-center gap-1.5 flex-wrap",
			children: e.map((t, n) => {
				let r = n === e.length - 1;
				return /* @__PURE__ */ d("li", {
					className: "inline-flex items-center gap-1.5",
					children: [n > 0 && /* @__PURE__ */ u("span", {
						className: "text-[var(--ui-text-muted)]",
						"aria-hidden": "true",
						children: "/"
					}), r ? /* @__PURE__ */ u("span", {
						"aria-current": "page",
						className: "font-medium text-[var(--ui-text)]",
						children: t.label
					}) : t.onClick ? /* @__PURE__ */ u("button", {
						type: "button",
						onClick: t.onClick,
						className: "text-[var(--ui-text-muted)] hover:text-[var(--ui-text)] transition-colors",
						children: t.label
					}) : /* @__PURE__ */ u("a", {
						href: t.href || "#",
						className: "text-[var(--ui-text-muted)] hover:text-[var(--ui-text)] transition-colors",
						children: t.label
					})]
				}, `${t.label}-${n}`);
			})
		})
	});
}
function $({ currentPage: e, totalPages: t, onPageChange: n, className: r }) {
	if (t <= 1) return null;
	let i = Array.from({ length: t }, (e, t) => t + 1);
	return /* @__PURE__ */ d("nav", {
		"aria-label": "Paginação",
		className: z("inline-flex items-center gap-1", r),
		children: [
			/* @__PURE__ */ u("button", {
				type: "button",
				disabled: e <= 1,
				onClick: () => n(e - 1),
				"aria-label": "Página anterior",
				className: "h-8 w-8 inline-flex items-center justify-center rounded-[var(--ui-radius-sm)] border border-[var(--ui-border)] bg-[var(--ui-surface)] text-[var(--ui-text-secondary)] hover:bg-[var(--ui-surface-subtle)] disabled:opacity-40 disabled:pointer-events-none",
				children: /* @__PURE__ */ u(x, {
					className: "h-4 w-4",
					"aria-hidden": "true"
				})
			}),
			i.map((t) => {
				let r = t === e;
				return /* @__PURE__ */ u("button", {
					type: "button",
					"aria-current": r ? "page" : void 0,
					onClick: () => n(t),
					className: z("h-8 min-w-[32px] px-2 inline-flex items-center justify-center text-xs font-mono tabular-nums font-medium rounded-[var(--ui-radius-sm)] border transition-colors", r ? "bg-[var(--ui-primary)] text-[var(--ui-primary-foreground)] border-[var(--ui-primary)]" : "bg-[var(--ui-surface)] text-[var(--ui-text-secondary)] border-[var(--ui-border)] hover:bg-[var(--ui-surface-subtle)]"),
					children: t
				}, t);
			}),
			/* @__PURE__ */ u("button", {
				type: "button",
				disabled: e >= t,
				onClick: () => n(e + 1),
				"aria-label": "Próxima página",
				className: "h-8 w-8 inline-flex items-center justify-center rounded-[var(--ui-radius-sm)] border border-[var(--ui-border)] bg-[var(--ui-surface)] text-[var(--ui-text-secondary)] hover:bg-[var(--ui-surface-subtle)] disabled:opacity-40 disabled:pointer-events-none",
				children: /* @__PURE__ */ u(S, {
					className: "h-4 w-4",
					"aria-hidden": "true"
				})
			})
		]
	});
}
// src/lib/components/Table.tsx
function Te({ columns: e, data: t, loading: n = !1, searchable: r = !1, searchPlaceholder: i = "Buscar registros...", searchKeys: a, selectable: o = !1, selectedIds: c = [], onSelectionChange: f, onRowClick: m, pageSize: _ = 6, emptyTitle: v = "Nenhum registro encontrado", emptyDescription: y = "Ajuste os filtros ou adicione um novo item para começar.", emptyAction: b, toolbarExtra: x, className: S }) {
	let [C, w] = l(""), [T, E] = l(null), [O, k] = l("asc"), [A, j] = l(1), M = s(() => {
		if (!C.trim()) return t;
		let e = C.toLowerCase();
		return t.filter((t) => (a || Object.keys(t)).some((n) => {
			let r = t[n];
			return r != null && String(r).toLowerCase().includes(e);
		}));
	}, [
		t,
		C,
		a
	]), N = s(() => {
		if (!T) return M;
		let t = e.find((e) => e.key === T);
		return t ? [...M].sort((e, n) => {
			let r = t.sortValue ? t.sortValue(e) : e[T], i = t.sortValue ? t.sortValue(n) : n[T];
			if (r === i) return 0;
			let a = r > i ? 1 : -1;
			return O === "asc" ? a : -a;
		}) : M;
	}, [
		M,
		T,
		O,
		e
	]), P = Math.max(1, Math.ceil(N.length / _)), F = Math.min(A, P), I = N.slice((F - 1) * _, F * _), L = (e) => {
		T === e ? O === "asc" ? k("desc") : (E(null), k("asc")) : (E(e), k("asc")), j(1);
	}, R = I.length > 0 && I.every((e) => c.includes(e.id)), B = I.some((e) => c.includes(e.id)) && !R, V = (e) => {
		if (f) {
			if (e) f(Array.from(/* @__PURE__ */ new Set([...c, ...I.map((e) => e.id)])));
			else {
				let e = new Set(I.map((e) => e.id));
				f(c.filter((t) => !e.has(t)));
			}
		}
	}, H = (e, t) => {
		f && f(t ? [...c, e] : c.filter((t) => t !== e));
	};
	return /* @__PURE__ */ d("div", {
		className: z("bg-[var(--ui-surface)] border border-[var(--ui-border)] rounded-[var(--ui-radius-lg)] overflow-hidden", S),
		children: [
			(r || x) && /* @__PURE__ */ d("div", {
				className: "px-4 py-3 border-b border-[var(--ui-border)] flex flex-wrap items-center justify-between gap-3",
				children: [r ? /* @__PURE__ */ d("div", {
					className: "relative flex-1 min-w-[200px] max-w-xs",
					children: [/* @__PURE__ */ u(D, {
						className: "h-4 w-4 text-[var(--ui-text-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none",
						"aria-hidden": "true"
					}), /* @__PURE__ */ u("input", {
						type: "search",
						value: C,
						onChange: (e) => {
							w(e.target.value), j(1);
						},
						placeholder: i,
						"aria-label": i,
						className: "w-full h-9 pl-9 pr-3 text-sm bg-[var(--ui-bg)] border border-[var(--ui-border)] rounded-[var(--ui-radius-md)] text-[var(--ui-text)] placeholder:text-[var(--ui-text-muted)] focus:outline-none focus:border-[var(--ui-primary)] focus:ring-2 focus:ring-[var(--ui-primary-soft)]"
					})]
				}) : /* @__PURE__ */ u("div", {}), x && /* @__PURE__ */ u("div", {
					className: "flex items-center gap-2",
					children: x
				})]
			}),
			/* @__PURE__ */ u("div", {
				className: "overflow-x-auto",
				children: /* @__PURE__ */ d("table", {
					className: "w-full border-collapse text-left",
					children: [/* @__PURE__ */ u("thead", { children: /* @__PURE__ */ d("tr", {
						className: "bg-[var(--ui-surface-subtle)] border-b border-[var(--ui-border)]",
						children: [o && /* @__PURE__ */ u("th", {
							className: "w-10 px-4 py-2.5",
							children: /* @__PURE__ */ u(K, {
								checked: R,
								indeterminate: B,
								onChange: V,
								"aria-label": "Selecionar todos desta página"
							})
						}), e.map((e) => {
							let t = T === e.key;
							return /* @__PURE__ */ u("th", {
								style: e.width ? { width: e.width } : void 0,
								className: z("px-4 py-2.5 text-xs font-semibold text-[var(--ui-text-secondary)] whitespace-nowrap", e.align === "right" && "text-right", e.align === "center" && "text-center"),
								children: e.sortable ? /* @__PURE__ */ d("button", {
									type: "button",
									onClick: () => L(e.key),
									className: z("inline-flex items-center gap-1.5 hover:text-[var(--ui-text)] focus-visible:outline-2 focus-visible:outline-[var(--ui-ring)] rounded", e.align === "right" && "flex-row-reverse"),
									children: [/* @__PURE__ */ u("span", { children: e.title }), t ? u(O === "asc" ? h : p, {
										className: "h-3.5 w-3.5 text-[var(--ui-primary)]",
										"aria-hidden": "true"
									}) : /* @__PURE__ */ u(g, {
										className: "h-3.5 w-3.5 text-[var(--ui-text-muted)] opacity-60",
										"aria-hidden": "true"
									})]
								}) : e.title
							}, e.key);
						})]
					}) }), /* @__PURE__ */ u("tbody", {
						className: "divide-y divide-[var(--ui-border)]",
						children: n ? Array.from({ length: Math.min(_, 5) }).map((t, n) => /* @__PURE__ */ d("tr", {
							className: "h-11",
							children: [o && /* @__PURE__ */ u("td", {
								className: "px-4 py-2.5",
								children: /* @__PURE__ */ u(Y, { className: "h-4 w-4 rounded" })
							}), e.map((e) => /* @__PURE__ */ u("td", {
								className: "px-4 py-2.5",
								children: /* @__PURE__ */ u(Y, { className: "h-4 w-24 rounded" })
							}, e.key))]
						}, n)) : I.length === 0 ? /* @__PURE__ */ u("tr", { children: /* @__PURE__ */ u("td", {
							colSpan: e.length + +!!o,
							className: "p-8",
							children: /* @__PURE__ */ u(X, {
								title: v,
								description: y,
								action: b
							})
						}) }) : I.map((t) => {
							let n = c.includes(t.id);
							return /* @__PURE__ */ d("tr", {
								onClick: m ? () => m(t) : void 0,
								className: z("h-11 transition-colors duration-100", n ? "bg-[var(--ui-primary-soft)]" : "hover:bg-[var(--ui-surface-subtle)]", m && "cursor-pointer"),
								children: [o && /* @__PURE__ */ u("td", {
									className: "px-4 py-2.5",
									onClick: (e) => e.stopPropagation(),
									children: /* @__PURE__ */ u(K, {
										checked: n,
										onChange: (e) => H(t.id, e)
									})
								}), e.map((e) => {
									let n = t[e.key];
									return /* @__PURE__ */ u("td", {
										className: z("px-4 py-2.5 text-sm text-[var(--ui-text)]", e.align === "right" && "text-right font-mono tabular-nums", e.align === "center" && "text-center"),
										children: e.render ? e.render(t) : String(n ?? "")
									}, e.key);
								})]
							}, t.id);
						})
					})]
				})
			}),
			!n && N.length > _ && /* @__PURE__ */ d("div", {
				className: "px-4 py-3 border-t border-[var(--ui-border)] flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ d("span", {
					className: "text-xs text-[var(--ui-text-muted)] font-mono tabular-nums",
					children: [
						"Exibindo ",
						(F - 1) * _ + 1,
						"–",
						Math.min(F * _, N.length),
						" de",
						" ",
						N.length
					]
				}), /* @__PURE__ */ u($, {
					currentPage: F,
					totalPages: P,
					onPageChange: j
				})]
			})
		]
	});
}
// src/lib/components/Overlay.tsx
var Ee = {
	sm: "max-w-sm",
	md: "max-w-lg",
	lg: "max-w-2xl",
	xl: "max-w-4xl"
};
function De({ open: e, onClose: t, title: n, description: r, size: i = "md", children: s, footer: c }) {
	let l = o(), f = o();
	return a(() => {
		if (!e) return;
		let n = (e) => {
			e.key === "Escape" && t();
		};
		return document.addEventListener("keydown", n), () => document.removeEventListener("keydown", n);
	}, [e, t]), e ? /* @__PURE__ */ u("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-[2px]",
		onMouseDown: (e) => {
			e.target === e.currentTarget && t();
		},
		children: /* @__PURE__ */ d("div", {
			role: "dialog",
			"aria-modal": "true",
			"aria-labelledby": l,
			"aria-describedby": r ? f : void 0,
			className: z("w-full bg-[var(--ui-surface-elevated)] text-[var(--ui-text)] border border-[var(--ui-border)] rounded-[var(--ui-radius-xl)] shadow-[var(--ui-shadow-md)] overflow-hidden", Ee[i]),
			children: [
				/* @__PURE__ */ d("div", {
					className: "flex items-start justify-between gap-4 px-6 py-4 border-b border-[var(--ui-border)]",
					children: [/* @__PURE__ */ d("div", { children: [/* @__PURE__ */ u("h2", {
						id: l,
						className: "text-base font-semibold text-[var(--ui-text)]",
						children: n
					}), r && /* @__PURE__ */ u("p", {
						id: f,
						className: "text-xs text-[var(--ui-text-muted)] mt-0.5",
						children: r
					})] }), /* @__PURE__ */ u("button", {
						type: "button",
						onClick: t,
						"aria-label": "Fechar janela",
						className: "p-1.5 rounded-[var(--ui-radius-sm)] text-[var(--ui-text-muted)] hover:text-[var(--ui-text)] hover:bg-[var(--ui-surface-subtle)] focus-visible:outline-2 focus-visible:outline-[var(--ui-ring)]",
						children: /* @__PURE__ */ u(k, {
							className: "h-4 w-4",
							"aria-hidden": "true"
						})
					})]
				}),
				/* @__PURE__ */ u("div", {
					className: "p-6 max-h-[70vh] overflow-y-auto text-sm text-[var(--ui-text-secondary)]",
					children: s
				}),
				c && /* @__PURE__ */ u("div", {
					className: "px-6 py-4 border-t border-[var(--ui-border)] bg-[var(--ui-surface-subtle)] flex items-center justify-end gap-2.5",
					children: c
				})
			]
		})
	}) : null;
}
var Oe = {
	sm: "max-w-sm",
	md: "max-w-md",
	lg: "max-w-xl"
};
function ke({ open: e, onClose: t, title: n, description: r, side: i = "right", size: s = "md", children: c, footer: l }) {
	let f = o();
	return a(() => {
		if (!e) return;
		let n = (e) => {
			e.key === "Escape" && t();
		};
		return document.addEventListener("keydown", n), () => document.removeEventListener("keydown", n);
	}, [e, t]), e ? /* @__PURE__ */ u("div", {
		className: z("fixed inset-0 z-50 flex bg-black/50 backdrop-blur-[2px]", i === "right" ? "justify-end" : "justify-start"),
		onMouseDown: (e) => {
			e.target === e.currentTarget && t();
		},
		children: /* @__PURE__ */ d("div", {
			role: "dialog",
			"aria-modal": "true",
			"aria-labelledby": f,
			className: z("w-full h-full bg-[var(--ui-surface-elevated)] text-[var(--ui-text)] border-[var(--ui-border)] shadow-[var(--ui-shadow-md)] flex flex-col", i === "right" ? "border-l" : "border-r", Oe[s]),
			children: [
				/* @__PURE__ */ d("div", {
					className: "flex items-start justify-between gap-4 px-6 py-4 border-b border-[var(--ui-border)]",
					children: [/* @__PURE__ */ d("div", { children: [/* @__PURE__ */ u("h2", {
						id: f,
						className: "text-base font-semibold text-[var(--ui-text)]",
						children: n
					}), r && /* @__PURE__ */ u("p", {
						className: "text-xs text-[var(--ui-text-muted)] mt-0.5",
						children: r
					})] }), /* @__PURE__ */ u("button", {
						type: "button",
						onClick: t,
						"aria-label": "Fechar painel",
						className: "p-1.5 rounded-[var(--ui-radius-sm)] text-[var(--ui-text-muted)] hover:text-[var(--ui-text)] hover:bg-[var(--ui-surface-subtle)] focus-visible:outline-2 focus-visible:outline-[var(--ui-ring)]",
						children: /* @__PURE__ */ u(k, {
							className: "h-4 w-4",
							"aria-hidden": "true"
						})
					})]
				}),
				/* @__PURE__ */ u("div", {
					className: "flex-1 p-6 overflow-y-auto text-sm text-[var(--ui-text-secondary)]",
					children: c
				}),
				l && /* @__PURE__ */ u("div", {
					className: "px-6 py-4 border-t border-[var(--ui-border)] bg-[var(--ui-surface-subtle)] flex items-center justify-end gap-2.5",
					children: l
				})
			]
		})
	}) : null;
}
function Ae({ content: t, children: n, position: r = "top" }) {
	let [i, a] = l(!1), s = o();
	return /* @__PURE__ */ d("span", {
		className: "relative inline-flex",
		onMouseEnter: () => a(!0),
		onMouseLeave: () => a(!1),
		onFocus: () => a(!0),
		onBlur: () => a(!1),
		children: [e.cloneElement(n, { "aria-describedby": i ? s : void 0 }), i && /* @__PURE__ */ u("span", {
			id: s,
			role: "tooltip",
			className: z("pointer-events-none absolute left-1/2 -translate-x-1/2 z-50 px-2.5 py-1 text-xs font-medium whitespace-nowrap rounded-[var(--ui-radius-sm)]", "bg-[var(--ui-text)] text-[var(--ui-bg)] shadow-[var(--ui-shadow-md)]", r === "top" ? "bottom-full mb-2" : "top-full mt-2"),
			children: t
		})]
	});
}
function je({ trigger: e, items: t, align: n = "right" }) {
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
	}, []), /* @__PURE__ */ d("div", {
		ref: o,
		className: "relative inline-block",
		children: [/* @__PURE__ */ u("div", {
			onClick: () => i((e) => !e),
			className: "inline-flex",
			children: e
		}), r && /* @__PURE__ */ u("div", {
			role: "menu",
			className: z("absolute z-50 mt-1.5 min-w-[200px] p-1 bg-[var(--ui-surface-elevated)] border border-[var(--ui-border)] rounded-[var(--ui-radius-md)] shadow-[var(--ui-shadow-md)]", n === "right" ? "right-0" : "left-0"),
			children: t.map((e) => /* @__PURE__ */ d("button", {
				type: "button",
				role: "menuitem",
				disabled: e.disabled,
				onClick: () => {
					e.disabled || (e.onSelect(), i(!1));
				},
				className: z("w-full flex items-center justify-between gap-3 px-2.5 py-2 text-xs font-medium rounded-[var(--ui-radius-sm)] text-left transition-colors", "focus-visible:outline-2 focus-visible:outline-[var(--ui-ring)] disabled:opacity-45 disabled:pointer-events-none", e.danger ? "text-[var(--ui-danger-text)] hover:bg-[var(--ui-danger-soft)]" : "text-[var(--ui-text)] hover:bg-[var(--ui-surface-subtle)]"),
				children: [/* @__PURE__ */ d("span", {
					className: "flex items-center gap-2 truncate",
					children: [e.icon && /* @__PURE__ */ u("span", {
						className: "shrink-0",
						children: e.icon
					}), /* @__PURE__ */ u("span", {
						className: "truncate",
						children: e.label
					})]
				}), e.shortcut && /* @__PURE__ */ u("span", {
					className: "text-[11px] font-mono text-[var(--ui-text-muted)] shrink-0",
					children: e.shortcut
				})]
			}, e.id))
		})]
	});
}
export { Ce as Accordion, ge as Alert, ye as Avatar, be as AvatarGroup, fe as Badge, we as Breadcrumb, H as Button, ee as ButtonGroup, J as Card, le as CardContent, ce as CardDescription, ue as CardFooter, oe as CardHeader, se as CardTitle, K as Checkbox, Te as DataTable, ke as Drawer, je as DropdownMenu, X as EmptyState, W as Input, De as Modal, $ as Pagination, _e as Progress, ie as RadioGroup, ae as SegmentedControl, ne as Select, Y as Skeleton, de as StatCard, me as StatusIndicator, re as Switch, A as THEME_PRESETS, Se as Tabs, G as Textarea, L as ThemeProvider, xe as ToastProvider, Ae as Tooltip, z as cn, R as useTheme, Q as useToast };
