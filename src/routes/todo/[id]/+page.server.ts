import { error, fail } from '@sveltejs/kit';
import { db } from '#lib/server/db.ts';
import type { Todo } from '#lib/todos.ts';
import type { Actions, PageServerLoad } from './$types';

const todos = db.collection<Todo>('todos');

export const load: PageServerLoad = async ({ params, locals }) => {
	const todo = await todos.findOne({ id: params.id, userId: locals.user!.id });
	if (!todo) error(404, 'Page not found');
	return { todo: { id: todo.id, text: todo.text, done: todo.done } };
};

export const actions = {
	save: async ({ params, request, locals }) => {
		const form = await request.formData();
		const text = form.get('todo');
		if (typeof text !== 'string' || !text.trim()) {
			return fail(400, { message: 'Enter a todo.' });
		}
		await todos.updateOne({ id: params.id, userId: locals.user!.id }, { $set: { text: text.trim() } });
	},
	complete: async ({ params, locals }) => {
		await todos.updateOne({ id: params.id, userId: locals.user!.id }, { $set: { done: true } });
	}
} satisfies Actions;
