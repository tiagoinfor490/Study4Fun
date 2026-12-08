import { require_lucide_react } from "../_libs/lucide-react.mjs";
import { require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/TopicIcon-vTqdWVfC.js
var import_lucide_react = require_lucide_react();
var import_jsx_runtime = require_jsx_runtime();
var ICONS = {
	school: import_lucide_react.GraduationCap,
	technology: import_lucide_react.Cpu,
	family: import_lucide_react.Users,
	food: import_lucide_react.Apple,
	colors: import_lucide_react.Palette,
	numbers: import_lucide_react.Hash,
	"daily-life": import_lucide_react.Sun
};
function TopicIcon({ topicId, className = "" }) {
	const Icon = ICONS[topicId] ?? import_lucide_react.GraduationCap;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
		className,
		"aria-hidden": "true"
	});
}
export { TopicIcon };
