import { Link } from "../_libs/@tanstack/react-router+[3...].mjs";
import { require_lucide_react } from "../_libs/lucide-react.mjs";
import { AppShell, Button, CharacterImage, ProgressBar, SpeechBubble, calculateLevel, useProgress } from "./button-Cm9tHGzI.mjs";
import { VOCAB_LESSONS } from "./lessons-CsN-n4jP.mjs";
import { TOPICS } from "./router-D1LYHUD3.mjs";
import { require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/routes-DlGEaM--.js
var import_lucide_react = require_lucide_react();
var import_jsx_runtime = require_jsx_runtime();
function HomePage() {
	const progress = useProgress();
	const level = calculateLevel(progress.xp);
	const completedLessons = progress.lessonsCompleted.length;
	const totalLessons = VOCAB_LESSONS ? Object.keys(VOCAB_LESSONS).length : TOPICS.length;
	const quizCount = progress.quizzes.length;
	const firstTopic = TOPICS[0];
	const firstLessonProgress = firstTopic ? progress.lessonsCompleted.includes(firstTopic.id) ? 100 : 0 : 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "overflow-hidden rounded-3xl bg-navy text-white",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-[1.15fr_0.85fr] lg:p-14",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-display text-sm font-bold uppercase tracking-wide text-xp",
								children: "Study4Fun"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
								className: "max-w-2xl font-display text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl",
								children: [
									"Learn English.",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xp",
										children: "Have Fun."
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "max-w-xl text-lg leading-relaxed text-blue-100/85",
								children: "Learn new words, practice grammar and test your English skills."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/aprender",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										variant: "xp",
										size: "lg",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.BookOpen, {
											className: "h-5 w-5",
											"aria-hidden": "true"
										}), "Start Learning"]
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/progresso",
									className: "inline-flex h-14 items-center justify-center gap-2 rounded-xl border-2 border-white/20 px-6 font-display font-semibold text-white transition-colors hover:bg-white/10",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.TrendingUp, {
										className: "h-5 w-5",
										"aria-hidden": "true"
									}), "Meu progresso"]
								})]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative hidden min-h-[300px] items-end justify-center sm:flex",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "absolute left-1/2 top-4 -translate-x-1/2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpeechBubble, {
								tail: "bottom",
								children: "Let's learn English!"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-end justify-center gap-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CharacterImage, {
									id: "duke",
									className: "h-36 lg:h-44",
									animated: true,
									eager: true,
									decorative: true
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CharacterImage, {
									id: "flick",
									className: "h-40 lg:h-48",
									animated: true,
									eager: true,
									decorative: true
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CharacterImage, {
									id: "bunny",
									className: "h-44 lg:h-52",
									animated: true,
									eager: true,
									decorative: true
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CharacterImage, {
									id: "nina",
									className: "h-40 lg:h-48",
									animated: true,
									eager: true,
									decorative: true
								})
							]
						})]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "flex flex-col gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-end justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-semibold text-primary",
						children: "Continue Learning"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-2xl font-bold text-navy",
						children: "Continue de onde parou"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/aprender",
						className: "hidden items-center gap-1.5 font-display text-sm font-semibold text-primary hover:underline sm:flex",
						children: ["Ver tudo", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.ArrowRight, {
							className: "h-4 w-4",
							"aria-hidden": "true"
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/aprender",
					className: "group grid gap-5 rounded-3xl border-2 border-border bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-primary/40 sm:grid-cols-[auto_1fr_auto] sm:items-center sm:p-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.BookOpen, {
								className: "h-8 w-8 text-primary",
								"aria-hidden": "true"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-semibold text-slate-500",
									children: "Próximo conteúdo"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-display text-xl font-bold text-navy",
									children: "Verb to Be"
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-display text-sm font-bold text-primary",
									children: [firstLessonProgress, "%"]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgressBar, {
								value: firstLessonProgress,
								label: "Progresso em Verb to Be"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-primary px-4 font-display text-sm font-semibold text-white transition-colors group-hover:bg-[#1d4ed8]",
							children: ["Continuar", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.ArrowRight, {
								className: "h-4 w-4",
								"aria-hidden": "true"
							})]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "flex flex-col gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-semibold text-primary",
					children: "Choose Your Activity"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-2xl font-bold text-navy",
					children: "Escolha uma atividade"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActivityCard, {
							to: "/aprender",
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.BookOpen, { className: "h-6 w-6" }),
							title: "Learn",
							description: "Aprenda gramática e vocabulário."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActivityCard, {
							to: "/flashcards",
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Layers, { className: "h-6 w-6" }),
							title: "Flashcards",
							description: "Revise palavras de forma rápida."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActivityCard, {
							to: "/exercicios",
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.PenLine, { className: "h-6 w-6" }),
							title: "Exercises",
							description: "Pratique com diferentes desafios."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActivityCard, {
							to: "/quiz",
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Trophy, { className: "h-6 w-6" }),
							title: "Quiz",
							description: "Teste seus conhecimentos."
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "flex flex-col gap-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-end justify-between gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-semibold text-primary",
							children: "Your Progress"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-2xl font-bold text-navy",
							children: "Seu progresso"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/progresso",
							className: "flex items-center gap-1.5 font-display text-sm font-semibold text-primary hover:underline",
							children: ["Ver detalhes", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.ArrowRight, {
								className: "h-4 w-4",
								"aria-hidden": "true"
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-4 sm:grid-cols-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgressStat, {
								icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Star, { className: "h-5 w-5 fill-xp text-[#ca8a04]" }),
								label: "XP",
								value: `${progress.xp}`
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgressStat, {
								icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.BookOpen, { className: "h-5 w-5 text-primary" }),
								label: "Conteúdos",
								value: `${completedLessons}/${totalLessons}`
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgressStat, {
								icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Trophy, { className: "h-5 w-5 text-primary" }),
								label: "Quizzes",
								value: `${quizCount}`
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-3xl border border-border bg-white p-5 sm:p-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-3 flex items-center justify-between gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-slate-500",
								children: "Seu nível atual"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "font-display text-xl font-bold text-navy",
								children: ["Level ", level.level]
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-display font-bold text-primary",
								children: [level.percent, "%"]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgressBar, {
							value: level.percent,
							label: "Progresso para o próximo nível"
						})]
					})
				]
			})
		]
	}) });
}
function ActivityCard({ to, icon, title, description }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to,
		className: "group flex min-h-40 flex-col justify-between rounded-3xl border-2 border-border bg-white p-5 transition-all hover:-translate-y-1 hover:border-primary/40",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-primary",
				children: icon
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-display text-lg font-bold text-navy",
					children: title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm leading-relaxed text-slate-500",
					children: description
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.ArrowRight, { className: "mt-4 h-5 w-5 text-primary transition-transform group-hover:translate-x-1" })
		]
	});
}
function ProgressStat({ icon, label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center gap-4 rounded-2xl border border-border bg-white p-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "flex h-11 w-11 items-center justify-center rounded-xl bg-muted",
			"aria-hidden": "true",
			children: icon
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-slate-500",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "font-display text-2xl font-bold text-navy",
			children: value
		})] })]
	});
}
export { HomePage as component };
