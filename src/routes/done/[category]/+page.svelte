<script lang="ts">
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<h1>Done items: {data.category.name}</h1>
<ul>
	{#each data.todos as todo (todo.id)}
		<li><a href="/todo/{todo.id}"><s>{todo.text}</s></a></li>
	{/each}
</ul>
<a href="/todos/{data.category.id}">View active items in this category</a>
<a href="/todos">Back to all todos</a>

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
