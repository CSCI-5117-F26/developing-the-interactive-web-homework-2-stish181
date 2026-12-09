import { redirect } from '@sveltejs/kit';
import type { Handle } from '@sveltejs/kit/hooks';
import { building } from '$app/env';
import { svelteKitHandler } from 'better-auth/svelte-kit';
import { auth } from '#lib/auth.server.ts';

export const handle: Handle = async ({ event, resolve }) => {
	if (!building) {
		const session = await auth.api.getSession({ headers: event.request.headers });
		event.locals.session = session?.session ?? null;
		event.locals.user = session?.user ?? null;
		const route = event.route.id;
		if (['/todos', '/todos/[category]', '/done', '/done/[category]', '/todo/[id]'].includes(route ?? '') && !event.locals.user) {
			redirect(303, '/');
		}
		if (route === '/' && event.locals.user) redirect(303, '/todos');
	}
	return svelteKitHandler({ event, resolve, auth, building });
};
