export type Todo = {
	id: string;
	userId: string;
	text: string;
	done: boolean;
	categoryId?: string;
};

export type Category = {
	id: string;
	name: string;
	userId: string;
};
