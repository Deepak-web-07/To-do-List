import React, { useState, useEffect } from "react";
import { FaEdit, FaTrash, FaCheck } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { addTodo, removeTodo, toggleTodo, updateTodo, setTodos } from "../feature/todoSlice";
import apiClient from "../../api/axiosClient";
import { useNavigate } from "react-router-dom";
import { IoMdArrowDropright } from "react-icons/io";

const Todo = () => {

    const [input, setInput] = useState('')
    const [body, setBody] = useState('')
    const [editId, setEditId] = useState(null)
    const [expandedTodoId, setExpandedTodoId] = useState(null)
    const dispatch = useDispatch();
    const todos = useSelector(state => state.todos)
    const navigate = useNavigate();

    // Get user from local storage
    const user = JSON.parse(localStorage.getItem('user'));

    useEffect(() => {
        if (!user) {
            navigate('/signin');
            return;
        }
        const fetchTodos = async () => {
            try {
                const res = await apiClient.get(`/todo/getTodos/${user._id}`);
                dispatch(setTodos(res.data.todos));
            } catch (error) {
                console.error("Error fetching todos", error);
            }
        }
        fetchTodos();
    }, [dispatch, navigate, user?._id]); // Add dependencies carefully

    const handleAddTodo = async (e) => {
        e.preventDefault();
        if (!input.trim() || !body.trim()) {
            alert("Title and Body are required");
            return;
        }

        if (!user) {
            alert("Please login first");
            navigate('/signin');
            return;
        }

        try {
            if (editId) {
                // Update
                await apiClient.put(`/todo/updateTodo/${editId}`, {
                    title: input,
                    body: body,
                    email: user.email
                });
                dispatch(updateTodo({ _id: editId, title: input, body: body }));
                setEditId(null);
            } else {
                // Add
                const res = await apiClient.post('/todo/addTodo', {
                    title: input,
                    body: body,
                    email: user.email
                });
                dispatch(addTodo(res.data.todo));
            }
            setInput('');
            setBody('');
        } catch (error) {
            console.error("Error saving todo full object:", error);
            let errMsg;
            if (error.response) {
                errMsg = error.response.data.message || error.response.data.error || JSON.stringify(error.response.data);
            } else if (error.request) {
                errMsg = "No response from server. Check if backend is running.";
            } else {
                errMsg = error.message;
            }
            alert(`Debug Error: ${errMsg}`);
            if (errMsg === "User Not Found") {
                localStorage.removeItem('user');
                localStorage.removeItem('token');
                navigate('/signin');
            }
        }
    }

    const deleteTodo = async (id) => {
        if (!user) return;
        try {
            await apiClient.delete(`/todo/deleteTodo/${id}`, {
                data: { email: user.email }
            });
            dispatch(removeTodo(id));
        } catch (error) {
            console.error("Error deleting todo", error);
            alert("Failed to delete todo");
        }
    }

    const toggleStatus = async (id, currentStatus) => {
        if (!user) return;
        try {
            await apiClient.put(`/todo/updateTodo/${id}`, {
                isCompleted: !currentStatus,
                email: user.email
            });
            dispatch(toggleTodo(id));
        } catch (error) {
            console.error("Error toggling todo status", error);
            alert("Failed to update status");
        }
    }

    const handleEdit = (todo) => {
        setInput(todo.title);
        setBody(todo.body);
        setEditId(todo._id);
    }

    const toggleBody = (id) => {
        setExpandedTodoId(expandedTodoId === id ? null : id);
    }

    const handleBodyKeyDown = (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            const cursorPosition = e.target.selectionStart;
            const currentBody = body;
            const newBody = currentBody.substring(0, cursorPosition) + "\n► " + currentBody.substring(e.target.selectionEnd);
            setBody(newBody);
            // Need to set cursor position after render, simplified here by just setting state
            setTimeout(() => {
                e.target.selectionStart = e.target.selectionEnd = cursorPosition + 3;
            }, 0);
        }
    }

    return (
        <div className="flex items-center justify-center min-h-[90vh] py-10">
            <div className="w-full max-w-2xl p-8 bg-gray-800 rounded-lg shadow-xl">
                <h2 className="text-3xl font-bold text-center text-white mb-8">
                    My <span className="text-orange-500">Tasks</span>
                </h2>

                <form className="flex flex-col gap-4 mb-8" onSubmit={handleAddTodo} >
                    <input
                        type="text"
                        placeholder="Title"
                        className="px-4 py-3 text-white bg-gray-700 border border-gray-600 rounded-md focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                    />
                    <textarea
                        placeholder="Body"
                        className="px-4 py-3 text-white bg-gray-700 border border-gray-600 rounded-md focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500 min-h-[100px]"
                        value={body}
                        onChange={(e) => {
                            const val = e.target.value;
                            if (body === '' && val.length > 0 && !val.startsWith('►')) {
                                setBody('► ' + val);
                            } else {
                                setBody(val);
                            }
                        }}
                        onKeyDown={handleBodyKeyDown}
                    />
                    <button type="submit" className={`px-6 py-3 font-bold text-white rounded-md transition duration-300 ${editId ? 'bg-green-500 hover:bg-green-600' : 'bg-orange-500 hover:bg-orange-600'}`}>
                        {editId ? 'Update' : 'Add Task'}
                    </button>
                </form>

                <div className="space-y-4">
                    {todos.map((todo) => (
                        <div key={todo._id} className={`flex flex-col p-4 bg-gray-700/50 rounded-md border-l-4 ${todo.isCompleted ? 'border-green-500 opacity-60' : 'border-orange-500'}`}>
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <p className={`text-white text-lg ${todo.isCompleted ? 'line-through text-gray-400' : ''}`}>{todo.title}</p>
                                </div>
                                <div className="flex items-center gap-3">
                                    <button
                                        onClick={() => toggleBody(todo._id)}
                                        className="text-cyan-400 hover:text-cyan-300 transition text-sm border border-cyan-400 px-2 py-1 rounded"
                                    >
                                        {expandedTodoId === todo._id ? 'Hide Body' : 'Show Body'}
                                    </button>
                                    <button
                                        onClick={() => handleEdit(todo)}
                                        className="text-blue-500 hover:text-blue-400 transition"
                                        title="Edit"
                                    >
                                        <FaEdit size={18} />
                                    </button>
                                    <button
                                        onClick={() => deleteTodo(todo._id)}
                                        className="text-red-500 hover:text-red-400 transition"
                                        title="Delete"
                                    >
                                        <FaTrash size={18} />
                                    </button>
                                </div>
                            </div>
                            {expandedTodoId === todo._id && (
                                <div className="mt-4 p-3 bg-gray-800 rounded text-gray-300 text-sm">
                                    {todo.body.split('\n').map((line, index) => (
                                        <div key={index} className="flex items-start gap-2 mb-1">
                                            {line.trim() && <span className="text-orange-500 font-bold shrink-0 mt-0.5"><IoMdArrowDropright /></span>}
                                            <p className="flex-1 break-words text-gray-300">{line.replace(/^[►]\s*/, '')}</p>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                    {todos.length === 0 && (
                        <p className="text-center text-gray-500 mt-4">No tasks yet. Add one above!</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Todo