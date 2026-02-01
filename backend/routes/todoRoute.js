import express from "express";
import Todo from "../modals/Todo.js";
import { jwtAuthMiddleware } from "../jwt.js";
import User from "../modals/User.js";
const router = express.Router();

// router.use(jwtAuthMiddleware);

// create todo
router.post("/addTodo", async (req, res) => {
    try {
        const { title, body, email } = req.body;
        if (!title || !body || !email) {
            return res.status(404).json({ message: 'All fields are required' })
        }
        const existUser = await User.findOne({ email })
        if (!existUser) {
            return res.status(404).json({ message: 'User Not Found' })
        }
        const todo = await Todo.create({ title, body, user: [existUser._id] })
        existUser.todos.push(todo._id)
        await existUser.save();
        res.status(200).json({ todo })
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: err.message })
    }
})

// update todo
router.put('/updateTodo/:id', async (req, res) => {
    try {
        const { title, body, email } = req.body;
        if (!title || !body || !email) {
            return res.status(404).json({ message: 'All fields are required' })
        }
        const existUser = await User.findOne({ email })
        if (!existUser) {
            return res.status(404).json({ message: 'User Not Found' })
        }
        const todo = await Todo.findByIdAndUpdate(req.params.id, { title, body })
        todo.save()
        res.status(200).json({ message: 'Todo Updated Successfully' })
    } catch (err) {
        console.log(err)
        res.status(500).json({ error: err.message })
    }
})

// delete todo 
router.delete('/deleteTodo/:id', async (req, res) => {
    try {
        const { email } = req.body;
        const existUser = await User.findOneAndUpdate({ email }, { $pull: { todos: req.params.id } })    //  { $pull: { todos: req.params.id } ---->   pull the todo from the user's todos array
        if (!existUser) {
            return res.status(404).json({ message: 'User Not Found' })
        }
        const todo = await Todo.findByIdAndDelete(req.params.id)
        res.status(200).json({ message: 'Todo Deleted Successfully' })
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' })
    }
})

// get todos
router.get('/getTodos/:id', async (req, res) => {
    const todos = await Todo.find({ user: req.params.id }).sort({ createdAt: -1 })
    res.status(200).json({ todos: todos })
})

export default router;