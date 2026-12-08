import { require_lucide_react } from "../_libs/lucide-react.mjs";
import { require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/SpeakButton-DdC-_6Oh.js
var import_lucide_react = require_lucide_react();
var import_jsx_runtime = require_jsx_runtime();
/** Pronúncia em inglês usando a síntese de voz do navegador (quando disponível). */
function SpeakButton({ text, className = "" }) {
	function speak() {
		if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
		const utterance = new SpeechSynthesisUtterance(text);
		utterance.lang = "en-US";
		utterance.rate = .9;
		window.speechSynthesis.cancel();
		window.speechSynthesis.speak(utterance);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		"data-ev-id": "ev_889375a82a",
		type: "button",
		onClick: (event) => {
			event.stopPropagation();
			speak();
		},
		"aria-label": `Ouvir pronúncia: ${text}`,
		title: "Ouvir pronúncia",
		className: `inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-primary transition-colors hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${className}`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Volume2, {
			className: "h-5 w-5",
			"aria-hidden": "true"
		})
	});
}
export { SpeakButton };
