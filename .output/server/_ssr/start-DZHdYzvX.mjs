import { isNotFound, isPromise, isRedirect } from "../_libs/@tanstack/react-router+[...].mjs";
import { createCsrfMiddleware, createMiddleware } from "./ssr.mjs";
// node_modules/.nitro/vite/services/ssr/assets/start-DZHdYzvX.js
function dedupeSerializationAdapters(deduped, serializationAdapters) {
	for (let i = 0, len = serializationAdapters.length; i < len; i++) {
		const current = serializationAdapters[i];
		if (!deduped.has(current)) {
			deduped.add(current);
			if (current.extends) dedupeSerializationAdapters(deduped, current.extends);
		}
	}
}
function dedupeOptions(options) {
	if (options.serializationAdapters) {
		const deduped = /* @__PURE__ */ new Set();
		dedupeSerializationAdapters(deduped, options.serializationAdapters);
		options.serializationAdapters = Array.from(deduped);
	}
	return options;
}
var createStart = (getOptions) => {
	return {
		getOptions: () => {
			const options = getOptions();
			return isPromise(options) ? Promise.resolve(options).then(dedupeOptions) : dedupeOptions(options);
		},
		createMiddleware
	};
};
function reportServerError(error) {
	if (isRedirect(error) || isNotFound(error)) return;
	console.error(error);
}
var csrfMiddleware = createCsrfMiddleware({ filter: (context) => context.handlerType === "serverFn" });
var logServerFunctionErrors = createMiddleware({ type: "function" }).server(async ({ next }) => {
	try {
		return await next();
	} catch (error) {
		reportServerError(error);
		throw error;
	}
});
var startInstance = createStart(() => ({
	functionMiddleware: [logServerFunctionErrors],
	requestMiddleware: [csrfMiddleware]
}));
export { startInstance };
