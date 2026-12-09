import { fail } from '@sveltejs/kit';
import { db } from '#lib/server/db.ts';
import type { Todo } from '#lib/todos.ts';
import type { Actions, PageServerLoad } from './$types';

const todos = db.collection<Todo & { createdAt: Date }>('todos');

export const load: PageServerLoad = async () => {
	const items = await todos.find({ done: false }).sort({ createdAt: -1, _id: -1 }).toArray();
	return { todos: items.map(({ id, text, done }) => ({ id, text, done })) };
};

export const actions = {
	default: async ({ request }) => {
		const form = await request.formData();
		const text = form.get('todo');
		if (typeof text !== 'string' || !text.trim()) {
			return fail(400, { message: 'Enter a todo.' });
		}
		await todos.insertOne({
			id: crypto.randomUUID(),
			text: text.trim(),
			done: false,
			createdAt: new Date()
		});
	}
} satisfies Actions;
