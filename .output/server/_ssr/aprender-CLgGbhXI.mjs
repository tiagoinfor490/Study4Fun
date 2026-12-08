import { Link } from "../_libs/@tanstack/react-router+[3...].mjs";
import { require_lucide_react } from "../_libs/lucide-react.mjs";
import { AppShell, CharacterImage, ProgressBar, SpeechBubble, buttonClasses, useProgress } from "./button-Cm9tHGzI.mjs";
import { PageHeader } from "./PageHeader-DhydvFcY.mjs";
import { TopicIcon } from "./TopicIcon-vTqdWVfC.mjs";
import { VOCAB_LESSONS } from "./lessons-CsN-n4jP.mjs";
import { GRAMMAR_TOPICS, VOCAB_TOPICS } from "./router-D1LYHUD3.mjs";
import { getTopicProgress } from "./stats-21MT4_aE.mjs";
import { require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/aprender-CLgGbhXI.js
var import_lucide_react = require_lucide_react();
var import_jsx_runtime = require_jsx_runtime();
function ctaLabel(pct) {
	if (pct === 0) return "Começar";
	if (pct === 100) return "Revisar";
	return "Continuar";
}
function LearnPage() {
	const progress = useProgress();
	const [featured, ...otherVocab] = [...VOCAB_TOPICS].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			eyebrow: "Aprender",
			title: "O que vamos estudar hoje?",
			description: "Escolha um conteúdo de gramática com o Duke ou explore novas palavras com o Flick. Cada lição tem explicação, exemplos e exercícios.",
			character: "duke",
			phrase: "Vamos aprender!"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			"data-ev-id": "ev_1b8a269e57",
			"aria-labelledby": "gramatica",
			className: "mb-12 flex flex-col gap-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
				id: "gramatica",
				title: "Gramática",
				subtitle: "Com o Duke · regras explicadas passo a passo",
				character: "duke",
				phrase: "Remember the rule!"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"data-ev-id": "ev_ea7afb7d20",
				className: "grid gap-4 sm:grid-cols-2 xl:grid-cols-4",
				children: GRAMMAR_TOPICS.map((topic) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GrammarCard, {
					topic,
					progress
				}, topic.id))
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			"data-ev-id": "ev_de37ceb132",
			"aria-labelledby": "vocabulario",
			className: "flex flex-col gap-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
				id: "vocabulario",
				title: "Vocabulário",
				subtitle: "Com o Flick · palavras novas com exemplos e flashcards",
				character: "flick",
				phrase: "Let's discover!"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-ev-id": "ev_b5f2e3fb84",
				className: "grid gap-4 sm:grid-cols-2 xl:grid-cols-3",
				children: [featured && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeaturedVocabCard, {
					topic: featured,
					progress
				}), otherVocab.map((topic) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabCard, {
					topic,
					progress
				}, topic.id))]
			})]
		})
	] });
}
function SectionTitle({ id, title, subtitle, character, phrase }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-ev-id": "ev_281f116614",
		className: "flex items-center gap-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CharacterImage, {
				id: character,
				className: "h-20 shrink-0"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-ev-id": "ev_45fcb0b974",
				className: "flex flex-1 flex-col gap-0.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					"data-ev-id": "ev_98929c0b31",
					id,
					className: "font-display text-2xl font-bold text-navy sm:text-3xl",
					children: title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					"data-ev-id": "ev_376b1e9de0",
					className: "text-sm text-slate-600",
					children: subtitle
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpeechBubble, {
				className: "hidden md:block",
				children: phrase
			})
		]
	});
}
function LevelTag({ level, dark = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		"data-ev-id": "ev_402e394f23",
		className: `rounded-md px-2 py-1 text-xs font-semibold ${dark ? "bg-white/10 text-white" : "bg-[#eff6ff] text-primary"}`,
		children: level
	});
}
function GrammarCard({ topic, progress }) {
	const pct = getTopicProgress(progress, topic);
	const done = progress.lessonsCompleted.includes(topic.id);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		"data-ev-id": "ev_565a4a13f9",
		className: "flex flex-col rounded-3xl border border-border bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-ev-id": "ev_515e324118",
				className: "flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LevelTag, { level: topic.level }), done && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					"data-ev-id": "ev_4786f2e7c1",
					className: "flex items-center gap-1 text-xs font-semibold text-success",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.CircleCheck, {
						className: "h-4 w-4",
						"aria-hidden": "true"
					}), "Lição concluída"]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				"data-ev-id": "ev_a0d67da4aa",
				lang: "en",
				className: "mt-4 font-display text-xl font-bold text-navy",
				children: topic.title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				"data-ev-id": "ev_043c68010f",
				className: "mt-1 text-sm text-slate-600",
				children: topic.description
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-ev-id": "ev_3c837bf2fb",
				className: "mt-auto flex flex-col gap-2 pt-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"data-ev-id": "ev_10ec71fd4b",
					className: "flex justify-between text-xs font-medium text-slate-500",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						"data-ev-id": "ev_6862f39f15",
						children: "Progresso"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						"data-ev-id": "ev_71bc394108",
						className: "font-display font-semibold text-navy",
						children: [pct, "%"]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgressBar, {
					value: pct,
					size: "sm",
					label: `Progresso em ${topic.title}`
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				"data-ev-id": "ev_978c5a1507",
				to: "/aprender/$slug",
				params: { slug: topic.id },
				className: buttonClasses("primary", "sm", "mt-4 w-full"),
				children: ctaLabel(pct)
			})
		]
	});
}
function VocabCard({ topic, progress }) {
	const pct = getTopicProgress(progress, topic);
	const wordCount = VOCAB_LESSONS[topic.id]?.words.length ?? 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		"data-ev-id": "ev_d8c0c91fde",
		className: "flex flex-col rounded-3xl border border-border bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-ev-id": "ev_9ecbdd3397",
				className: "flex items-start gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						"data-ev-id": "ev_8f97ae6117",
						className: "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-muted text-navy",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TopicIcon, {
							topicId: topic.id,
							className: "h-5 w-5"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						"data-ev-id": "ev_2e58d3da27",
						className: "flex flex-1 flex-col",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							"data-ev-id": "ev_8dc8a0e32a",
							lang: "en",
							className: "font-display text-xl font-bold text-navy",
							children: topic.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							"data-ev-id": "ev_0b4dfdcb9e",
							className: "text-sm text-slate-500",
							children: [
								topic.subtitle,
								" · ",
								wordCount,
								" palavras"
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LevelTag, { level: topic.level })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				"data-ev-id": "ev_f1a1c0ed75",
				className: "mt-3 text-sm text-slate-600",
				children: topic.description
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-ev-id": "ev_14d5378bc1",
				className: "mt-auto flex flex-col gap-2 pt-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"data-ev-id": "ev_6c8082a119",
					className: "flex justify-between text-xs font-medium text-slate-500",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						"data-ev-id": "ev_b6f0a50183",
						children: "Progresso"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						"data-ev-id": "ev_f40cd5bef8",
						className: "font-display font-semibold text-navy",
						children: [pct, "%"]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgressBar, {
					value: pct,
					size: "sm",
					label: `Progresso em ${topic.title}`
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-ev-id": "ev_a5455f451f",
				className: "mt-4 grid grid-cols-2 gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					"data-ev-id": "ev_397d1679bc",
					to: "/aprender/$slug",
					params: { slug: topic.id },
					className: buttonClasses("primary", "sm"),
					children: ctaLabel(pct)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					"data-ev-id": "ev_91756454df",
					to: "/flashcards",
					search: { topic: topic.id },
					className: buttonClasses("secondary", "sm"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Layers, {
						className: "h-4 w-4",
						"aria-hidden": "true"
					}), "Flashcards"]
				})]
			})
		]
	});
}
function FeaturedVocabCard({ topic, progress }) {
	const pct = getTopicProgress(progress, topic);
	const words = VOCAB_LESSONS[topic.id]?.words ?? [];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		"data-ev-id": "ev_a3ab6ed2ef",
		className: "relative flex flex-col overflow-hidden rounded-3xl bg-navy p-6 text-white sm:col-span-2 sm:p-8",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			"data-ev-id": "ev_b2a7fed2f1",
			className: "relative z-10 flex flex-col gap-4 md:pr-40",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"data-ev-id": "ev_b0ada3786d",
					className: "flex flex-wrap items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						"data-ev-id": "ev_893bae6981",
						className: "inline-flex items-center gap-1.5 rounded-md bg-xp px-2 py-1 text-xs font-bold text-navy",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Cpu, {
							className: "h-3.5 w-3.5",
							"aria-hidden": "true"
						}), "Destaque · Curso Técnico de Informática"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LevelTag, {
						level: topic.level,
						dark: true
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"data-ev-id": "ev_7b65b6378c",
					className: "flex flex-col gap-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						"data-ev-id": "ev_b1cde32efd",
						lang: "en",
						className: "font-display text-3xl font-bold",
						children: topic.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						"data-ev-id": "ev_a9879a282f",
						className: "text-blue-100/80",
						children: topic.description
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					"data-ev-id": "ev_dc57589d6a",
					lang: "en",
					className: "flex flex-wrap gap-2",
					"aria-label": "Algumas palavras desta lição",
					children: words.slice(0, 6).map((word) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
						"data-ev-id": "ev_2b5cbd21c6",
						className: "rounded-lg border border-white/15 px-2.5 py-1 text-sm font-medium text-blue-50",
						children: word.en
					}, word.en))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"data-ev-id": "ev_29a02dbe5f",
					className: "flex flex-col gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						"data-ev-id": "ev_a5940b42ff",
						className: "flex justify-between text-xs font-medium text-blue-100/80",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"data-ev-id": "ev_6bbe409c1d",
							children: "Progresso"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							"data-ev-id": "ev_d65ea45eae",
							className: "font-display font-semibold text-white",
							children: [pct, "%"]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgressBar, {
						value: pct,
						size: "sm",
						tone: "yellow",
						track: "dark",
						label: `Progresso em ${topic.title}`
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"data-ev-id": "ev_8f8867fa47",
					className: "flex flex-wrap gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						"data-ev-id": "ev_3b42314f9b",
						to: "/aprender/$slug",
						params: { slug: topic.id },
						className: buttonClasses("xp", "md"),
						children: [ctaLabel(pct), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.ArrowRight, {
							className: "h-4 w-4",
							"aria-hidden": "true"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						"data-ev-id": "ev_19129e0297",
						to: "/flashcards",
						search: { topic: topic.id },
						className: "inline-flex h-12 items-center gap-2 rounded-xl border-2 border-white/25 px-5 font-display text-[15px] font-semibold text-white transition-colors hover:bg-white/10",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Layers, {
							className: "h-4 w-4",
							"aria-hidden": "true"
						}), "Flashcards"]
					})]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CharacterImage, {
			id: "flick",
			className: "pointer-events-none absolute -bottom-4 right-6 hidden h-60 md:block",
			decorative: true,
			animated: true
		})]
	});
}
export { LearnPage as component };
