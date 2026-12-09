import { db } from '#lib/server/db.ts';
import type { Todo } from '#lib/todos.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	const items = await db.collection<Todo & { createdAt: Date }>('todos')
		.find({ userId: locals.user!.id, done: true }).sort({ createdAt: -1, _id: -1 }).toArray();
	return { todos: items.map(({ id, text, done }) => ({ id, text, done })) };
};
