<script lang="ts">
	import { enhance } from '$app/forms';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
</script>

<h1>To-do item</h1>
<form method="POST" action="?/save" use:enhance={() => async ({ update }) => { await update({ reset: false }); }}>
	<label for="todo">To-do text</label>
	<textarea id="todo" name="todo" value={data.todo.text} required></textarea>
	<label for="category">Category</label>
	<select id="category" name="categoryId">
		<option value="" selected={!data.todo.categoryId}>No category</option>
		{#each data.categories as category (category.id)}
			<option value={category.id} selected={category.id === data.todo.categoryId}>{category.name}</option>
		{/each}
	</select>
	<button type="submit">Save</button>
</form>
{#if form?.message}
	<p>{form.message}</p>
{/if}
<form method="POST" action="?/complete" use:enhance>
	<button type="submit" disabled={data.todo.done}>Done</button>
</form>
<a href="/todos">Back to todos</a>
