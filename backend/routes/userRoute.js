import User from "../modals/User.js";
import express from "express";
const router = express.Router()
import bcrypt from "bcryptjs"
import { jwtAuthMiddleware, generateToken } from "../jwt.js";


// Signin
router.post('/signup', async (req, res) => {
    try {
        const { email, username, password } = req.body;
        const user = new User({ email, username, password })
        await user.save()

        const payload = {
            id: user._id,
            username: user.username
        }
        const token = generateToken(payload)

        res.status(200).json({ user: user, token: token });
    } catch (err) {
        console.log(err);
        res.status(400).json({ error: 'User Already Exists' })
    }
})

// Login
router.post('/signin', async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email: email })
        if (!user) {
            return res.status(404).json({message: "Wrong Username"})
        }
        const isPasswordMatch = await user.comparePassword(password)
        if (!isPasswordMatch) {
            return res.status(404).json({message: 'Wrong Password'})
        }

        const payload = {
            id: user._id,
            username: user.username
        }
        const token = generateToken(payload)

        res.status(200).json({ user: user, token: token })
    } catch (err) {
        console.log(err);
        res.status(500).json({ message: 'Internal Server Error' })
    }
})

// updateUser
router.put('/updateUser/:id', async (req, res) => {
    const { email, username, password } = req.body;
    const existUser = await User.findOne({ _id: req.params.id })
    if (!existUser) {
        return res.status(404).json({ message: 'User Not Found' })
    }

    if (email) {
        existUser.email = email
    }
    if (username) {
        existUser.username = username
    }
    if (password) {
        existUser.password = password
    }
    
    await existUser.save()
    res.status(200).json({ message: 'User Updated Successfully' })
})

router.use(jwtAuthMiddleware);

export default router;