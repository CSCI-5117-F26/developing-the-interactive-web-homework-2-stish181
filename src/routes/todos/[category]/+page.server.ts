import { error, fail } from '@sveltejs/kit';
import { db } from '#lib/server/db.ts';
import type { Category, Todo } from '#lib/todos.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params, locals }) => {
	const userId = locals.user!.id;
	const category = await db.collection<Category>('categories').findOne({ id: params.category, userId });
	if (!category) error(404, 'Page not found');
	const items = await db.collection<Todo & { createdAt: Date }>('todos')
		.find({ userId, categoryId: category.id, done: false })
		.sort({ createdAt: -1, _id: -1 }).toArray();
	return {
		category: { id: category.id, name: category.name },
		todos: items.map(({ id, text, done }) => ({ id, text, done }))
	};
};

export const actions = {
	create: async ({ params, request, locals }) => {
		const userId = locals.user!.id;
		const category = await db.collection<Category>('categories').findOne({ id: params.category, userId });
		if (!category) error(404, 'Page not found');
		const form = await request.formData();
		const text = form.get('todo');
		if (typeof text !== 'string' || !text.trim()) {
			return fail(400, { message: 'Enter a todo.' });
		}
		await db.collection<Todo & { createdAt: Date }>('todos').insertOne({
			id: crypto.randomUUID(),
			userId,
			text: text.trim(),
			done: false,
			categoryId: category.id,
			createdAt: new Date()
		});
	},
	complete: async ({ params, request, locals }) => {
		const form = await request.formData();
		const id = form.get('id');
		if (typeof id === 'string') {
			await db.collection<Todo>('todos').updateOne(
				{ id, userId: locals.user!.id, categoryId: params.category },
				{ $set: { done: true } }
			);
		}
	}
} satisfies Actions;
