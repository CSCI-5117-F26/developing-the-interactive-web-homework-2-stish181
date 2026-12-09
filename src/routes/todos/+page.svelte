<script lang="ts">
	import { getContext } from 'svelte';
	import type { Todo } from '#lib/todos.ts';

	let text = $state('');
	const todos = getContext<Todo[]>('todos');

	function addTodo(event: SubmitEvent) {
		event.preventDefault();
		const trimmedText = text.trim();
		if (!trimmedText) return;
		todos.unshift({ id: crypto.randomUUID(), text: trimmedText, done: false });
		text = '';
	}
</script>

<h1>To-do items</h1>
<form onsubmit={addTodo}>
	<label for="todo">New todo</label>
	<input id="todo" name="todo" type="text" bind:value={text} required />
	<button type="submit">Add todo</button>
</form>
<ul>
	{#each todos.filter(todo => !todo.done) as todo (todo.id)}
		<li>
			<a href="/todo/{todo.id}">{todo.text}</a>
			<label><input type="checkbox" onchange={() => todo.done = true} /> Done</label>
		</li>
	{/each}
</ul>
<a href="/done">View done items</a>
