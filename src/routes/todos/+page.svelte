<script lang="ts">
	import { getContext, untrack } from 'svelte';
	import { enhance } from '$app/forms';
	import type { Todo } from '#lib/todos.ts';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
	const todos = getContext<Todo[]>('todos');
	untrack(() => todos.splice(0, todos.length, ...data.todos));

	$effect(() => {
		const items = data.todos;
		untrack(() => todos.splice(0, todos.length, ...items));
	});
</script>

<h1>To-do items</h1>
<form method="POST" use:enhance>
	<label for="todo">New todo</label>
	<input id="todo" name="todo" type="text" required />
	<button type="submit">Add todo</button>
</form>
{#if form?.message}
	<p>{form.message}</p>
{/if}
<ul>
	{#each todos.filter(todo => !todo.done) as todo (todo.id)}
		<li>
			<a href="/todo/{todo.id}">{todo.text}</a>
			<label><input type="checkbox" onchange={() => todo.done = true} /> Done</label>
		</li>
	{/each}
</ul>
<a href="/done">View done items</a>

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
