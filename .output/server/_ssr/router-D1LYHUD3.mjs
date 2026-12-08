import { HeadContent, Link, Scripts, createFileRoute, createRootRoute, createRouter, lazyRouteComponent } from "../_libs/@tanstack/react-router+[3...].mjs";
import { Outlet, notFound, require_jsx_runtime, useRouter } from "../_libs/@tanstack/react-router+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/router-D1LYHUD3.js
var import_jsx_runtime = require_jsx_runtime();
var __defProp = Object.defineProperty;
var __exportAll = (all, flags) => {
	let target = Object.setPrototypeOf({}, null);
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!(flags & 1)) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return flags & 2 ? target : Object.preventExtensions(target);
};
/**
* Default fallback for route failures that do not provide their own error component.
* Keep visitor-facing content generic and never render raw internal error details.
*/
function DefaultErrorPage() {
	const router = useRouter();
	const recoverPage = () => {
		router.invalidate();
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-screen flex-col items-center justify-center gap-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-4xl font-bold",
				children: "This page is temporarily unavailable"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-muted-foreground",
				children: "Try loading the page again or return to the homepage."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "underline",
					type: "button",
					onClick: recoverPage,
					children: "Try again"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/",
					className: "underline",
					children: "Return home"
				})]
			})
		]
	});
}
/**
* Default fallback for URLs that do not match a route or provide their own not-found component.
* The agent can restyle this page to match the generated site's design.
*/
function DefaultNotFoundPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-screen flex-col items-center justify-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-4xl font-bold",
				children: "Page not found"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-muted-foreground",
				children: "This route does not exist."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/",
				className: "mt-6 inline-block underline",
				children: "Go home"
			})
		]
	});
}
var HTML_LANG = "pt-BR";
var TITLE = "Study4Fun — Aprenda inglês jogando";
var DESCRIPTION = "Aprenda inglês com lições, flashcards, exercícios e quizzes. Ganhe XP, suba de nível e acompanhe seu progresso com a Study4Fun Crew.";
function getAppHead() {
	return {
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: TITLE },
			{
				name: "description",
				content: DESCRIPTION
			},
			{
				name: "author",
				content: "Study4Fun"
			},
			{
				name: "theme-color",
				content: "#172554"
			},
			{
				property: "og:title",
				content: TITLE
			},
			{
				property: "og:description",
				content: DESCRIPTION
			},
			{
				property: "og:image",
				content: "/og-image.jpeg"
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			},
			{
				name: "twitter:title",
				content: TITLE
			},
			{
				name: "twitter:description",
				content: DESCRIPTION
			},
			{
				name: "twitter:image",
				content: "/og-image.jpeg"
			}
		],
		links: [
			{
				rel: "icon",
				type: "image/svg+xml",
				href: "/favicon.svg"
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@500;600;700;800&display=swap"
			}
		]
	};
}
var src_default = "/assets/index-Dupng9Lf.css";
function AppProviders({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
var Route$7 = createRootRoute({
	head: () => {
		const appHead = getAppHead();
		return {
			...appHead,
			links: [...appHead.links, {
				rel: "stylesheet",
				href: src_default
			}]
		};
	},
	shellComponent: RootDocument,
	component: RootComponent
});
function RootDocument({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: HTML_LANG,
		dir: "ltr",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppProviders, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) });
}
function pageHead(title, description, path) {
	return {
		meta: [
			{ title },
			{
				name: "description",
				content: description
			},
			{
				property: "og:title",
				content: title
			},
			{
				property: "og:description",
				content: description
			},
			{
				name: "twitter:title",
				content: title
			},
			{
				name: "twitter:description",
				content: description
			}
		],
		links: [{
			rel: "canonical",
			href: path
		}]
	};
}
var $$splitComponentImporter$6 = () => import("./routes-DlGEaM--.mjs");
var Route$6 = createFileRoute("/")({
	head: () => pageHead("Study4Fun — Learn English. Have Fun.", "Aprenda inglês de forma divertida com exercícios, flashcards, quizzes e atividades interativas.", "/"),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./exercicios-C3Gntixs.mjs");
var Route$5 = createFileRoute("/exercicios")({
	validateSearch: (search) => ({ topic: typeof search.topic === "string" ? search.topic : void 0 }),
	head: () => pageHead("Exercícios de inglês | Study4Fun", "Pratique inglês com múltipla escolha, complete a frase, ordem das palavras, relacionar colunas e questões com imagem.", "/exercicios"),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("./flashcards-DaXoLB-b.mjs");
var Route$4 = createFileRoute("/flashcards")({
	validateSearch: (search) => ({ topic: typeof search.topic === "string" ? search.topic : void 0 }),
	head: () => pageHead("Flashcards de vocabulário | Study4Fun", "Revise palavras em inglês com flashcards: vire o card, marque o que você sabe e o que precisa revisar.", "/flashcards"),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("./progresso-C4Ag9_zj.mjs");
var Route$3 = createFileRoute("/progresso")({
	head: () => pageHead("Seu progresso | Study4Fun", "Acompanhe seu XP, nível, taxa de acerto e evolução em gramática, vocabulário, exercícios e quizzes.", "/progresso"),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./quiz-CSix_c78.mjs");
var Route$2 = createFileRoute("/quiz")({
	head: () => pageHead("Quiz de Inglês | Study4Fun", "Teste seus conhecimentos com 10 perguntas aleatórias de gramática e vocabulário. Ganhe XP e veja sua classificação.", "/quiz"),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
/** Sorteia perguntas evitando repetir as do último quiz. */
var $$splitComponentImporter$1 = () => import("./aprender-CLgGbhXI.mjs");
var Route$1 = createFileRoute("/aprender/")({
	head: () => pageHead("Aprender — Gramática e Vocabulário | Study4Fun", "Estude Verb to Be, comparatives, superlatives e vocabulário de tecnologia, escola, família, comida e mais.", "/aprender"),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var TOPICS = [
	{
		id: "verb-to-be",
		kind: "grammar",
		title: "Verb to Be",
		subtitle: "Gramática",
		description: "Aprenda como utilizar am, is e are.",
		level: "Iniciante",
		character: "duke"
	},
	{
		id: "comparatives",
		kind: "grammar",
		title: "Comparatives",
		subtitle: "Gramática",
		description: "Compare pessoas, coisas e lugares com -er e more.",
		level: "Iniciante",
		character: "duke"
	},
	{
		id: "superlatives",
		kind: "grammar",
		title: "Superlatives",
		subtitle: "Gramática",
		description: "Diga quem é o maior, o melhor e o mais interessante.",
		level: "Básico",
		character: "duke"
	},
	{
		id: "basic-grammar",
		kind: "grammar",
		title: "Basic Grammar",
		subtitle: "Gramática",
		description: "Artigos, plural, there is/are e simple present.",
		level: "Iniciante",
		character: "duke"
	},
	{
		id: "technology",
		kind: "vocabulary",
		title: "Technology",
		subtitle: "Tecnologia",
		description: "Termos essenciais para quem estuda Informática: hardware, arquivos, redes e mais.",
		level: "Iniciante",
		character: "flick",
		featured: true
	},
	{
		id: "school",
		kind: "vocabulary",
		title: "School",
		subtitle: "Escola",
		description: "Objetos e pessoas da sala de aula.",
		level: "Iniciante",
		character: "flick"
	},
	{
		id: "family",
		kind: "vocabulary",
		title: "Family",
		subtitle: "Família",
		description: "Os membros da sua família.",
		level: "Iniciante",
		character: "flick"
	},
	{
		id: "food",
		kind: "vocabulary",
		title: "Food",
		subtitle: "Comida",
		description: "Alimentos e bebidas do dia a dia.",
		level: "Iniciante",
		character: "flick"
	},
	{
		id: "colors",
		kind: "vocabulary",
		title: "Colors",
		subtitle: "Cores",
		description: "As cores mais usadas em inglês.",
		level: "Iniciante",
		character: "flick"
	},
	{
		id: "numbers",
		kind: "vocabulary",
		title: "Numbers",
		subtitle: "Números",
		description: "Os números de one a ten.",
		level: "Iniciante",
		character: "flick"
	},
	{
		id: "daily-life",
		kind: "vocabulary",
		title: "Daily Life",
		subtitle: "Dia a dia",
		description: "Rotina, refeições e atividades diárias.",
		level: "Iniciante",
		character: "flick"
	}
];
var GRAMMAR_TOPICS = TOPICS.filter((topic) => topic.kind === "grammar");
var VOCAB_TOPICS = TOPICS.filter((topic) => topic.kind === "vocabulary");
function getTopic(id) {
	if (!id) return void 0;
	return TOPICS.find((topic) => topic.id === id);
}
var $$splitComponentImporter = () => import("../_slug-C2hEu5YR.mjs");
var Route = createFileRoute("/aprender/$slug")({
	loader: ({ params }) => {
		const topic = getTopic(params.slug);
		if (!topic) throw notFound();
		return { topicId: topic.id };
	},
	head: ({ loaderData }) => {
		const topic = getTopic(loaderData?.topicId);
		if (!topic) return pageHead("Lição | Study4Fun", "Lições de inglês da Study4Fun.", "/aprender");
		return pageHead(`${topic.title} — ${topic.subtitle} | Study4Fun`, `${topic.description} Explicação em português, exemplos em inglês e exercícios para praticar.`, `/aprender/${topic.id}`);
	},
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var IndexRoute = Route$6.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$7
});
var ExerciciosRoute = Route$5.update({
	id: "/exercicios",
	path: "/exercicios",
	getParentRoute: () => Route$7
});
var FlashcardsRoute = Route$4.update({
	id: "/flashcards",
	path: "/flashcards",
	getParentRoute: () => Route$7
});
var ProgressoRoute = Route$3.update({
	id: "/progresso",
	path: "/progresso",
	getParentRoute: () => Route$7
});
var QuizRoute = Route$2.update({
	id: "/quiz",
	path: "/quiz",
	getParentRoute: () => Route$7
});
var AprenderIndexRoute = Route$1.update({
	id: "/aprender/",
	path: "/aprender/",
	getParentRoute: () => Route$7
});
var rootRouteChildren = {
	IndexRoute,
	ExerciciosRoute,
	FlashcardsRoute,
	ProgressoRoute,
	QuizRoute,
	AprenderSlugRoute: Route.update({
		id: "/aprender/$slug",
		path: "/aprender/$slug",
		getParentRoute: () => Route$7
	}),
	AprenderIndexRoute
};
var routeTree = Route$7._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
function getRouter() {
	return createRouter({
		routeTree,
		scrollRestoration: true,
		defaultPreloadStaleTime: 0,
		defaultErrorComponent: DefaultErrorPage,
		defaultNotFoundComponent: DefaultNotFoundPage
	});
}
export { GRAMMAR_TOPICS, Route, Route$4, Route$5, TOPICS, VOCAB_TOPICS, getTopic, router_exports };
