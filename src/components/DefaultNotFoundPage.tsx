import { Link } from '@tanstack/react-router';

/**
 * Default fallback for URLs that do not match a route or provide their own not-found component.
 * The agent can restyle this page to match the generated site's design.
 */
export function DefaultNotFoundPage() {
	return (
		<div className="flex min-h-screen flex-col items-center justify-center">
			<h1 className="text-4xl font-bold">Page not found</h1>
			<p className="mt-4 text-muted-foreground">This route does not exist.</p>
			<Link to="/" className="mt-6 inline-block underline">
				Go home
			</Link>
		</div>
	);
}
