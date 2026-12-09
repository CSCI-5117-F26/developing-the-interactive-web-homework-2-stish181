import { fail } from '@sveltejs/kit';
import { db } from '#lib/server/db.ts';
import type { Todo } from '#lib/todos.ts';
import type { Actions, PageServerLoad } from './$types';

const todos = db.collection<Todo & { createdAt: Date }>('todos');

export const load: PageServerLoad = async ({ locals }) => {
	const items = await todos.find({ userId: locals.user!.id, done: false }).sort({ createdAt: -1, _id: -1 }).toArray();
	return { todos: items.map(({ id, text, done }) => ({ id, text, done })) };
};

export const actions = {
	create: async ({ request, locals }) => {
		const form = await request.formData();
		const text = form.get('todo');
		if (typeof text !== 'string' || !text.trim()) {
			return fail(400, { message: 'Enter a todo.' });
		}
		await todos.insertOne({
			id: crypto.randomUUID(),
			userId: locals.user!.id,
			text: text.trim(),
			done: false,
			createdAt: new Date()
		});
	},
	complete: async ({ request, locals }) => {
		const form = await request.formData();
		const id = form.get('id');
		if (typeof id === 'string') {
			await todos.updateOne({ id, userId: locals.user!.id }, { $set: { done: true } });
		}
	}
} satisfies Actions;
