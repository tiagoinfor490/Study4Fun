import { CharacterImage, SpeechBubble } from "./button-Cm9tHGzI.mjs";
import { require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/PageHeader-DhydvFcY.js
var import_jsx_runtime = require_jsx_runtime();
function PageHeader({ eyebrow, title, description, character, phrase, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
		"data-ev-id": "ev_eb9375533b",
		className: "relative mb-8 overflow-hidden rounded-3xl border border-border bg-white",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			"data-ev-id": "ev_0e20148394",
			className: "flex items-end gap-4 px-6 pt-6 sm:px-8 sm:pt-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-ev-id": "ev_707beaf596",
				className: "flex flex-1 flex-col gap-3 pb-6 sm:pb-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						"data-ev-id": "ev_52d7b70801",
						className: "text-sm font-semibold text-primary",
						children: eyebrow
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						"data-ev-id": "ev_aec20e9a66",
						className: "font-display text-3xl font-bold tracking-tight text-navy text-balance sm:text-4xl",
						children: title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						"data-ev-id": "ev_00ce8740ec",
						className: "max-w-xl text-base text-slate-600 text-pretty",
						children: description
					}),
					children
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-ev-id": "ev_d9f719b533",
				className: "hidden shrink-0 items-end gap-3 sm:flex",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpeechBubble, {
					className: "mb-24 max-w-[170px]",
					children: phrase
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CharacterImage, {
					id: character,
					className: "h-44 lg:h-52",
					animated: true,
					eager: true
				})]
			})]
		})
	});
}
export { PageHeader };
