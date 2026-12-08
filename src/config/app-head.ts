import type { AnyRouteMatch } from '@tanstack/react-router';

// Rendered by `__root.tsx` as the lang and dir attributes of <html>.
export const HTML_LANG = 'pt-BR';
export const HTML_DIR: 'ltr' | 'rtl' = 'ltr';

// Typed with the router's head entries so literals such as `crossOrigin: 'anonymous'` are not widened to `string`.
interface AppHead {
	meta: NonNullable<AnyRouteMatch['meta']>;
	links: NonNullable<AnyRouteMatch['links']>;
}

const TITLE = 'Study4Fun — Aprenda inglês jogando';
const DESCRIPTION =
	'Aprenda inglês com lições, flashcards, exercícios e quizzes. Ganhe XP, suba de nível e acompanhe seu progresso com a Study4Fun Crew.';

export function getAppHead(): AppHead {
	return {
		meta: [
			{ charSet: 'utf-8' },
			{ name: 'viewport', content: 'width=device-width, initial-scale=1' },
			{ title: TITLE },
			{ name: 'description', content: DESCRIPTION },
			{ name: 'author', content: 'Study4Fun' },
			{ name: 'theme-color', content: '#172554' },
			{ property: 'og:title', content: TITLE },
			{ property: 'og:description', content: DESCRIPTION },
			{ property: 'og:image', content: '/og-image.jpeg' },
			{ property: 'og:type', content: 'website' },
			{ name: 'twitter:card', content: 'summary_large_image' },
			{ name: 'twitter:title', content: TITLE },
			{ name: 'twitter:description', content: DESCRIPTION },
			{ name: 'twitter:image', content: '/og-image.jpeg' },
		],
		links: [
			{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
			{ rel: 'preconnect', href: 'https://fonts.googleapis.com' },
			{ rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' },
			{
				rel: 'stylesheet',
				href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@500;600;700;800&display=swap',
			},
		],
	};
}
