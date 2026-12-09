<script lang="ts">
	import { getContext } from 'svelte';
	import { page } from '$app/state';
	import type { Todo } from '#lib/todos.ts';

	const todos = getContext<Todo[]>('todos');
	const todo = $derived(todos.find(todo => todo.id === page.params.id));
	let text = $derived(todo?.text ?? '');

	function saveTodo(event: SubmitEvent) {
		event.preventDefault();
		if (!todo || !text.trim()) return;
		todo.text = text.trim();
	}
</script>

{#if todo}
	<h1>To-do item</h1>
	<form onsubmit={saveTodo}>
		<label for="todo">To-do text</label>
		<textarea id="todo" name="todo" bind:value={text} required></textarea>
		<button type="submit">Save</button>
	</form>
	<label><input type="checkbox" checked={todo.done} disabled={todo.done} onchange={() => todo.done = true} /> Done</label>
{:else}
	<h1>Page not found</h1>
{/if}
<a href="/todos">Back to todos</a>
