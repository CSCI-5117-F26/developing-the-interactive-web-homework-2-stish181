<script lang="ts">
	import { getContext } from 'svelte';
	import type { Todo } from '#lib/todos.ts';

	const todos = getContext<Todo[]>('todos');
</script>

<h1>Done items</h1>
<ul>
	{#each todos.filter(todo => todo.done) as todo (todo.id)}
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
