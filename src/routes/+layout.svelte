<script lang="ts">
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';
	import { authClient } from '#lib/auth.client.ts';

	let { data, children }: LayoutProps = $props();
	let message = $state('');

	async function logout(event: MouseEvent) {
		event.preventDefault();
		const { error } = await authClient.signOut();
		if (error) {
			message = error.message ?? 'Logout failed.';
		} else {
			window.location.href = '/';
		}
	}
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

{@render children()}
{#if data.loggedIn}
	<a href="/" onclick={logout}>Log out</a>
{/if}
{#if message}
	<p>{message}</p>
{/if}
