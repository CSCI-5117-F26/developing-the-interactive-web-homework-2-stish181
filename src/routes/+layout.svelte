<script lang="ts">
	import { setContext } from 'svelte';
	import type { Todo } from '#lib/todos.ts';
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
	let todos = $state<Todo[]>([]);
	setContext('todos', todos);
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

{@render children()}
