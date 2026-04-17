import express from "express";
import bcrypt from "bcrypt";
import User from "../models/User.js";

const router = express.Router();

// Login page
router.get("/login", (req, res) => {
    res.render("login");
});

// Login handle
router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.send("All fields required");
        }

        const user = await User.findOne({ email });
        if (!user) {
            return res.send("User not found");
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.send("Wrong password");
        }

        req.session.userId = user._id;

        // ✅ redirect to home page after login
        res.redirect("/");

    } catch (err) {
        console.log(err);
        res.send("Server error");
    }
});

// Middleware
const isLoggedIn = (req, res, next) => {
    if (!req.session.userId) {
        return res.redirect("/login");
    }
    next();
};

// Logout
router.get("/logout", (req, res) => {
    req.session.destroy(() => {
        // ✅ redirect to home page instead of login
        res.redirect("/");
    });
});

export default router;