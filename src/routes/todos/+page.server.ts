import { fail } from '@sveltejs/kit';
import { db } from '#lib/server/db.ts';
import type { Category, Todo } from '#lib/todos.ts';
import type { Actions, PageServerLoad } from './$types';

const todos = db.collection<Todo & { createdAt: Date }>('todos');
const categories = db.collection<Category>('categories');

export const load: PageServerLoad = async ({ locals }) => {
	const items = await todos.find({ userId: locals.user!.id, done: false }).sort({ createdAt: -1, _id: -1 }).toArray();
	const userCategories = await categories.find({ userId: locals.user!.id }).toArray();
	return {
		todos: items.map(({ id, text, done }) => ({ id, text, done })),
		categories: userCategories.map(({ id, name }) => ({ id, name }))
	};
};

export const actions = {
	deleteCategory: async ({ request, locals }) => {
		const form = await request.formData();
		const id = form.get('id');
		if (typeof id === 'string') {
			const userId = locals.user!.id;
			await categories.deleteOne({ id, userId });
			await todos.updateMany({ userId, categoryId: id }, { $unset: { categoryId: '' } });
		}
	},
	createCategory: async ({ request, locals }) => {
		const form = await request.formData();
		const name = form.get('name');
		if (typeof name !== 'string' || !name.trim()) {
			return fail(400, { message: 'Enter a category name.' });
		}
		await categories.insertOne({
			id: crypto.randomUUID(),
			name: name.trim(),
			userId: locals.user!.id
		});
	},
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
