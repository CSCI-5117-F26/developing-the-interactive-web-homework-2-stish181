<script lang="ts">
	import { enhance } from '$app/forms';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
</script>

<h1>To-do items: {data.category.name}</h1>
<form method="POST" action="?/create" use:enhance>
	<label for="todo">New todo</label>
	<input id="todo" name="todo" type="text" required />
	<button type="submit">Add todo</button>
</form>
{#if form?.message}
	<p>{form.message}</p>
{/if}
<ul>
	{#each data.todos as todo (todo.id)}
		<li>
			<a href="/todo/{todo.id}">{todo.text}</a>
			<form method="POST" action="?/complete" use:enhance>
				<input type="hidden" name="id" value={todo.id} />
				<button type="submit">Done</button>
			</form>
		</li>
	{/each}
</ul>
<a href="/todos">Back to all todos</a>
<a href="/done/{data.category.id}">View done items in this category</a>

<style>
	li > form {
		display: inline;
	}

	li > a {
		display: inline-block;
		max-width: 60vw;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		vertical-align: middle;
	}
</style>
