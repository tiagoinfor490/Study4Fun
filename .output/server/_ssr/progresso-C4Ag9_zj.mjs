import { Link } from "../_libs/@tanstack/react-router+[3...].mjs";
import { require_lucide_react } from "../_libs/lucide-react.mjs";
import { AppShell, Button, ProgressBar, buttonClasses, calculateLevel, resetProgress, useProgress } from "./button-Cm9tHGzI.mjs";
import { PageHeader } from "./PageHeader-DhydvFcY.mjs";
import { VOCAB_LESSONS } from "./lessons-CsN-n4jP.mjs";
import { TOPICS } from "./router-D1LYHUD3.mjs";
import { getAreaStats, getTopicProgress } from "./stats-21MT4_aE.mjs";
import { require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/progresso-C4Ag9_zj.js
var import_lucide_react = require_lucide_react();
var import_jsx_runtime = require_jsx_runtime();
function ProgressPage() {
	const progress = useProgress();
	const level = calculateLevel(progress.xp);
	const stats = getAreaStats(progress);
	const recentQuizzes = [...progress.quizzes].reverse().slice(0, 5);
	function handleReset() {
		if (window.confirm("Tem certeza? Todo o seu XP, nível e progresso serão apagados.")) resetProgress();
	}
	const areas = [
		{
			title: "Grammar",
			subtitle: "Gramática",
			value: stats.grammar
		},
		{
			title: "Vocabulary",
			subtitle: "Vocabulário",
			value: stats.vocabulary
		},
		{
			title: "Exercises",
			subtitle: "Exercícios",
			value: stats.exercises
		},
		{
			title: "Quizzes",
			subtitle: "Média dos últimos quizzes",
			value: stats.quizzes
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		eyebrow: "Progresso",
		title: "Seu progresso",
		description: "A Nina acompanha cada passo: XP, nível, conteúdos estudados e o seu desempenho em exercícios e quizzes.",
		character: "nina",
		phrase: progress.xp > 0 ? "Level up!" : "Let's see what you know."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-ev-id": "ev_36d4e60b54",
		className: "flex flex-col gap-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				"data-ev-id": "ev_fa909d1903",
				className: "grid gap-5 lg:grid-cols-[1.1fr_1fr]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					"data-ev-id": "ev_a4e773ecfd",
					className: "flex flex-col gap-5 rounded-3xl bg-navy p-6 text-white sm:p-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							"data-ev-id": "ev_5800f06332",
							className: "flex items-center gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"data-ev-id": "ev_87d579a7a9",
								className: "flex h-16 w-16 items-center justify-center rounded-2xl bg-xp",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Star, {
									className: "h-8 w-8 fill-navy text-navy",
									"aria-hidden": "true"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								"data-ev-id": "ev_6d1c266754",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									"data-ev-id": "ev_4886d9d9cc",
									className: "font-display text-4xl font-extrabold",
									children: ["Level ", level.level]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									"data-ev-id": "ev_93fd13217c",
									className: "font-display text-lg font-semibold text-xp",
									children: [progress.xp, " XP"]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							"data-ev-id": "ev_a0435dca3d",
							className: "flex flex-col gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgressBar, {
								value: level.percent,
								tone: "yellow",
								track: "dark",
								size: "lg",
								label: "Progresso para o próximo nível"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								"data-ev-id": "ev_18949f0d85",
								className: "flex justify-between text-sm text-blue-100/80",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									"data-ev-id": "ev_146ec4e1ea",
									children: [
										level.current,
										"/",
										level.needed,
										" XP neste nível"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									"data-ev-id": "ev_009efd95c4",
									children: [
										"Faltam ",
										level.remaining,
										" XP"
									]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
							"data-ev-id": "ev_21fe2d5600",
							className: "grid grid-cols-2 gap-2 text-sm text-blue-100/85 sm:grid-cols-4",
							"aria-label": "Como ganhar XP",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									"data-ev-id": "ev_03db14d005",
									className: "rounded-xl bg-white/[0.06] p-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										"data-ev-id": "ev_ff955fc65c",
										className: "block font-display text-white",
										children: "+20"
									}), "Lição"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									"data-ev-id": "ev_819f5e8b52",
									className: "rounded-xl bg-white/[0.06] p-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										"data-ev-id": "ev_de438950b2",
										className: "block font-display text-white",
										children: "+10"
									}), "Acerto"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									"data-ev-id": "ev_775d74a9e1",
									className: "rounded-xl bg-white/[0.06] p-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										"data-ev-id": "ev_01b85c4119",
										className: "block font-display text-white",
										children: "+15"
									}), "Flashcards"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									"data-ev-id": "ev_64432708ba",
									className: "rounded-xl bg-white/[0.06] p-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										"data-ev-id": "ev_98c1fd7247",
										className: "block font-display text-white",
										children: "+30"
									}), "Quiz"]
								})
							]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					"data-ev-id": "ev_2f5ff6594c",
					className: "flex flex-col gap-5 rounded-3xl border border-border bg-white p-6 sm:p-8",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						"data-ev-id": "ev_0d705a9043",
						className: "font-display text-xl font-bold text-navy",
						children: "Desempenho por área"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						"data-ev-id": "ev_e166d13a26",
						className: "flex flex-col gap-5",
						children: areas.map((area) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							"data-ev-id": "ev_d61b32cf03",
							className: "flex flex-col gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								"data-ev-id": "ev_93cf7d7478",
								className: "flex items-baseline justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									"data-ev-id": "ev_1d01b0de3c",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										"data-ev-id": "ev_0f45bbcf0b",
										lang: "en",
										className: "font-display font-bold text-navy",
										children: area.title
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										"data-ev-id": "ev_d9ab0789bc",
										className: "ml-2 text-sm text-slate-500",
										children: area.subtitle
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									"data-ev-id": "ev_21238f1739",
									className: "font-display font-bold text-navy",
									children: [area.value, "%"]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgressBar, {
								value: area.value,
								size: "lg",
								label: `${area.subtitle}: ${area.value}%`
							})]
						}, area.title))
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
				"data-ev-id": "ev_f87ce9c542",
				className: "grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Star, { className: "h-5 w-5 fill-xp text-[#ca8a04]" }),
						label: "XP total",
						value: `${progress.xp}`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Trophy, { className: "h-5 w-5 text-primary" }),
						label: "Nível",
						value: `${level.level}`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.ClipboardCheck, { className: "h-5 w-5 text-primary" }),
						label: "Exercícios realizados",
						value: `${stats.exerciseSessions}`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Layers, { className: "h-5 w-5 text-primary" }),
						label: "Quizzes concluídos",
						value: `${stats.quizzesDone}`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.BookOpenCheck, { className: "h-5 w-5 text-primary" }),
						label: "Conteúdos estudados",
						value: `${stats.lessonsCompleted}/${stats.totalLessons}`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Target, { className: "h-5 w-5 text-primary" }),
						label: "Taxa de acerto",
						value: `${stats.accuracy}%`
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				"data-ev-id": "ev_232e5fdb51",
				className: "grid gap-5 lg:grid-cols-[1.4fr_1fr]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					"data-ev-id": "ev_69a0d26ed6",
					className: "rounded-3xl border border-border bg-white p-6 sm:p-8",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						"data-ev-id": "ev_c80d3aa195",
						className: "mb-4 font-display text-xl font-bold text-navy",
						children: "Progresso por conteúdo"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						"data-ev-id": "ev_d4df5c6267",
						className: "flex flex-col divide-y divide-border",
						children: TOPICS.map((topic) => {
							const pct = getTopicProgress(progress, topic);
							const exercise = progress.exercises[topic.id];
							const flash = progress.flashcards[topic.id];
							const words = VOCAB_LESSONS[topic.id]?.words.length ?? 0;
							const lessonDone = progress.lessonsCompleted.includes(topic.id);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								"data-ev-id": "ev_ef6316613a",
								className: "flex flex-col gap-2 py-3.5 sm:flex-row sm:items-center sm:gap-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
										"data-ev-id": "ev_770b01113a",
										to: "/aprender/$slug",
										params: { slug: topic.id },
										lang: "en",
										className: "flex w-40 shrink-0 items-center gap-1.5 font-display font-semibold text-navy hover:text-primary",
										children: [lessonDone && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.CircleCheck, {
											className: "h-4 w-4 text-success",
											"aria-label": "Lição concluída"
										}), topic.title]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										"data-ev-id": "ev_09365ab7cf",
										className: "flex flex-1 items-center gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgressBar, {
											value: pct,
											size: "sm",
											label: `Progresso em ${topic.title}`
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											"data-ev-id": "ev_25c667fd31",
											className: "w-10 text-right font-display text-sm font-bold text-navy",
											children: [pct, "%"]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										"data-ev-id": "ev_89b95dc5b2",
										className: "text-xs text-slate-500 sm:w-44 sm:text-right",
										children: [exercise ? `Exerc.: ${exercise.best}/${exercise.total}` : "Exerc.: —", topic.kind === "vocabulary" && ` · Cards: ${flash?.known.length ?? 0}/${words}`]
									})
								]
							}, topic.id);
						})
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"data-ev-id": "ev_448ca81eba",
					className: "flex flex-col gap-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						"data-ev-id": "ev_517c15ca7a",
						className: "rounded-3xl border border-border bg-white p-6 sm:p-8",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							"data-ev-id": "ev_bed7c02358",
							className: "mb-4 font-display text-xl font-bold text-navy",
							children: "Últimos quizzes"
						}), recentQuizzes.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							"data-ev-id": "ev_c8ddad8f24",
							className: "flex flex-col items-start gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								"data-ev-id": "ev_c0b57a57ce",
								className: "text-sm text-slate-600",
								children: "Você ainda não fez nenhum quiz."
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								"data-ev-id": "ev_d22305f9a7",
								to: "/quiz",
								className: buttonClasses("primary", "sm"),
								children: "Fazer o primeiro quiz"
							})]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							"data-ev-id": "ev_1c834a262c",
							className: "flex flex-col gap-2",
							children: recentQuizzes.map((quiz) => {
								const pct = Math.round(quiz.score / quiz.total * 100);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									"data-ev-id": "ev_8213cbd696",
									className: "flex items-center justify-between rounded-xl bg-muted px-4 py-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										"data-ev-id": "ev_cb4cecb8b8",
										className: "text-sm text-slate-600",
										children: new Date(quiz.date).toLocaleDateString("pt-BR")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										"data-ev-id": "ev_7fc07c7a32",
										className: "font-display font-bold text-navy",
										children: [
											quiz.score,
											"/",
											quiz.total,
											" · ",
											pct,
											"%"
										]
									})]
								}, quiz.date);
							})
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						"data-ev-id": "ev_f890f3a368",
						className: "flex flex-col items-start gap-3 rounded-3xl border border-border bg-white p-6 sm:p-8",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								"data-ev-id": "ev_40c42ee84a",
								className: "font-display text-xl font-bold text-navy",
								children: "Recomeçar do zero"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								"data-ev-id": "ev_88cd19e95d",
								className: "text-sm text-slate-600",
								children: "O progresso fica salvo neste navegador. Você pode apagá-lo para começar uma nova jornada."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "secondary",
								size: "sm",
								onClick: handleReset,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.RotateCcw, {
									className: "h-4 w-4",
									"aria-hidden": "true"
								}), "Resetar progresso"]
							})
						]
					})]
				})]
			})
		]
	})] });
}
function Stat({ icon, label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-ev-id": "ev_5a905471f7",
		className: "flex flex-col gap-3 rounded-2xl border border-border bg-white p-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			"data-ev-id": "ev_577b2a49f9",
			"aria-hidden": "true",
			children: icon
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			"data-ev-id": "ev_126b7ba48c",
			className: "flex flex-col",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
				"data-ev-id": "ev_975c67b418",
				className: "font-display text-2xl font-bold text-navy sm:text-3xl",
				children: value
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
				"data-ev-id": "ev_1c8c2befb4",
				className: "order-first text-sm text-slate-500",
				children: label
			})]
		})]
	});
}
export { ProgressPage as component };
