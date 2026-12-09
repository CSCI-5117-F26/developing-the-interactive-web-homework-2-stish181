<script lang="ts">
	import { authClient } from '#lib/auth.client.ts';

	let message = $state('');

	async function signIn() {
		const { error } = await authClient.signIn.social({
			provider: 'google',
			callbackURL: '/todos'
		});
		if (error) message = error.message ?? 'Sign-in failed.';
	}
</script>

<h1>Srish’s to-do app</h1>
<button onclick={signIn}>Sign in with Google</button>
{#if message}
	<p>{message}</p>
{/if}
