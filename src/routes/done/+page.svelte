<script lang="ts">
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<h1>Done items</h1>
<ul>
	{#each data.todos as todo (todo.id)}
		<li><a href="/todo/{todo.id}"><s>{todo.text}</s></a></li>
	{/each}
</ul>
<a href="/todos">Back to todos</a>

<style>
	li > a {
		display: inline-block;
		max-width: 60vw;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		vertical-align: middle;
	}
</style>
