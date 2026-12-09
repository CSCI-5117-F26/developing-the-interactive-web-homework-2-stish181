import { error, fail } from '@sveltejs/kit';
import { db } from '#lib/server/db.ts';
import type { Category, Todo } from '#lib/todos.ts';
import type { Actions, PageServerLoad } from './$types';

const todos = db.collection<Todo>('todos');
const categories = db.collection<Category>('categories');

export const load: PageServerLoad = async ({ params, locals }) => {
	const todo = await todos.findOne({ id: params.id, userId: locals.user!.id });
	if (!todo) error(404, 'Page not found');
	const userCategories = await categories.find({ userId: locals.user!.id }).toArray();
	return {
		todo: { id: todo.id, text: todo.text, done: todo.done, categoryId: todo.categoryId ?? '' },
		categories: userCategories.map(({ id, name }) => ({ id, name }))
	};
};

export const actions = {
	save: async ({ params, request, locals }) => {
		const form = await request.formData();
		const text = form.get('todo');
		if (typeof text !== 'string' || !text.trim()) {
			return fail(400, { message: 'Enter a todo.' });
		}
		const categoryId = form.get('categoryId');
		if (typeof categoryId !== 'string' || (categoryId && !await categories.findOne({ id: categoryId, userId: locals.user!.id }))) {
			return fail(400, { message: 'Choose a valid category.' });
		}
		await todos.updateOne(
			{ id: params.id, userId: locals.user!.id },
			categoryId
				? { $set: { text: text.trim(), categoryId } }
				: { $set: { text: text.trim() }, $unset: { categoryId: '' } }
		);
	},
	complete: async ({ params, locals }) => {
		await todos.updateOne({ id: params.id, userId: locals.user!.id }, { $set: { done: true } });
	}
} satisfies Actions;
