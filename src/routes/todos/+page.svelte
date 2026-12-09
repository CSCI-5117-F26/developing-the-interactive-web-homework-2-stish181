<script lang="ts">
	let text = $state('');
	let todos = $state([{ id: '1', text: 'todo 1' }]);

	function addTodo(event: SubmitEvent) {
		event.preventDefault();
		const trimmedText = text.trim();
		if (!trimmedText) return;
		todos.unshift({ id: crypto.randomUUID(), text: trimmedText });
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
	{#each todos as todo (todo.id)}
		<li>
			<a href="/todo/{todo.id}">{todo.text}</a>
			<label><input type="checkbox" onchange={() => todos = todos.filter(item => item.id !== todo.id)} /> Done</label>
		</li>
	{/each}
</ul>
<a href="/done">View done items</a>

