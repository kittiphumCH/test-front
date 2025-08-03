type Todo = {
    id: string;
    todoName: string;
    todoDescription: string;
    dueDate: string;
    todoStatus: string;
    createdAt: string;
    updatedAt: string;
}

type TodoResponse = Todo;

type TodoRequest = Todo;

export type { Todo, TodoResponse, TodoRequest }