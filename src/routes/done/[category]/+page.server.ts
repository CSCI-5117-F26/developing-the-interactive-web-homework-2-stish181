import { error } from '@sveltejs/kit';
import { db } from '#lib/server/db.ts';
import type { Category, Todo } from '#lib/todos.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params, locals }) => {
	const userId = locals.user!.id;
	const category = await db.collection<Category>('categories').findOne({ id: params.category, userId });
	if (!category) error(404, 'Page not found');
	const items = await db.collection<Todo & { createdAt: Date }>('todos')
		.find({ userId, categoryId: category.id, done: true })
		.sort({ createdAt: -1, _id: -1 }).toArray();
	return {
		category: { id: category.id, name: category.name },
		todos: items.map(({ id, text, done }) => ({ id, text, done }))
	};
};
