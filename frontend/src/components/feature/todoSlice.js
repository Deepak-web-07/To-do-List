import { createSlice, nanoid } from "@reduxjs/toolkit";

export const todoSlice = createSlice({
    name: 'todo',
    initialState: {
        todos: []
    },
    reducers: {
        setTodos: (state, action) => {
            state.todos = action.payload
        },
        addTodo: (state, action) => {
            // content from backend
            state.todos.unshift(action.payload)
        },
        removeTodo: (state, action) => {
            state.todos = state.todos.filter((todo) => todo._id !== action.payload)
        },
        updateTodo: (state, action) => {
            const { _id, title, body } = action.payload; // Backend uses title/body
            const todo = state.todos.find((todo) => todo._id === _id);
            if (todo) {
                todo.title = title;
                todo.body = body;
            }
        },
        toggleTodo: (state, action) => { // Backend doesn't seem to have toggle route visible in snippet? 
            // The route snippet showed add, update, delete, get.
            // I'll leave toggle for now but it might not persist unless I add a route.
            // For now, let's just keep it local or remove it if not supported by backend.
            // The user didn't ask to implement new backend features, just connect.
            const todo = state.todos.find((todo) => todo._id === action.payload)
            if (todo) {
                todo.isCompleted = !todo.isCompleted
            }
        }
    }
})

export const { setTodos, addTodo, removeTodo, updateTodo, toggleTodo } = todoSlice.actions

export default todoSlice.reducer