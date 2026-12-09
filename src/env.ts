import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	MONGODB_URI: {},
	MONGODB_DB: {},
	GOOGLE_CLIENT_ID: {},
	GOOGLE_CLIENT_SECRET: {},
	BETTER_AUTH_URL: {},
	BETTER_AUTH_SECRET: {}
});
