// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
	namespace App {
		// interface Error {}
		interface Locals {
			session: typeof import('#lib/auth.server.ts').auth.$Infer.Session.session | null;
			user: typeof import('#lib/auth.server.ts').auth.$Infer.Session.user | null;
		}
		// interface PageData {}
		// interface PageState {}
		// interface Platform {}
	}
}

export {};
