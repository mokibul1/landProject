import express from "express";
import bcrypt from "bcrypt";
import User from "../models/User.js";

const router = express.Router();

router.get("/signup", (req, res) => {
    res.render("signup");
});

router.post("/signup", async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // 🔴 Basic validation
        if (!name || !email || !password) {
            return res.send("All fields are required");
        }

        if (name.length < 3) {
            return res.send("Name must be at least 3 characters");
        }

        if (password.length < 6) {
            return res.send("Password must be at least 6 characters");
        }

        // email format check (simple regex)
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.send("Invalid email format");
        }

        // check existing user
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.send("User already exists");
        }

        // hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        const user = new User({
            name,
            email,
            password: hashedPassword
        });

        await user.save();

        res.send("Signup successful");

    } catch (err) {
        console.log(err);
        res.send("Server error");
    }
});

export default router;