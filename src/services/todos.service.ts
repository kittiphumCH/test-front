import { Todo } from "@/interfaces/todo.interface";
import axios from "axios";

const API_URL = 'http://localhost:4004';

const getTodos = async () => {
    try {
        const response = await axios.get(API_URL + '/todos/get-all');
        return response.data;
    } catch (error) {
        console.error('Error fetching todos:', error);
        throw error;
    }
}

const createTodo = async (todo: Todo) => {
    try {
        const response = await axios.post(API_URL + '/todos/create', {
            todoName: todo.todoName,
            todoDescription: todo.todoDescription,
            ...(todo.dueDate ? { dueDate: todo.dueDate } : {}),
        });
        return response.data;
    } catch (error) {
        console.error('Error creating todo:', error);
        throw error;
    }
}

const updateTodo = async (id: string, todo: Partial<Todo>) => {
    try {
        const response = await axios.patch(API_URL + `/todos/update/${id}`, todo);
        return response.data;
    } catch (error) {
        console.error('Error updating todo:', error);
        throw error;
    }
}

const deleteTodo = async (id: string) => {
    try {
        const response = await axios.delete(API_URL + `/todos/delete/${id}`);
        return response.data;
    } catch (error) {
        console.error('Error deleting todo:', error);
        throw error;
    }
}

export {
    getTodos,
    createTodo,
    updateTodo,
    deleteTodo
};
