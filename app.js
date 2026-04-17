import express from 'express';
import mongoose from 'mongoose';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import session from "express-session";
import dotenv from 'dotenv';
dotenv.config();
// import transporter from '../utils/mailer.js';    

// Routes Import
import landRoutes from './routes/landRoutes.js';
import contactRoutes from "./routes/contactRoutes.js"
import authRoutes from "./routes/singup.js";
import loginRoutes from "./routes/login.js";
import homeRoutes from "./routes/home.js";



const app = express();
const port = 3000;

// ES6 Module এ __dirname setup
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false } // true only https হলে
}));

// ======================
// App Settings
// ======================
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

// ======================
// Middleware
// ======================
app.use(express.urlencoded({ extended: true }));   // Form data পাওয়ার জন্য
app.use(express.json());                           // JSON data handle করার জন্য
app.use(express.static("public"));





app.use((req, res, next) => {
    res.locals.user = req.session.userId || null;
    next();
});

// ======================
// MongoDB Connection
// ======================
mongoose.connect('mongodb://127.0.0.1:27017/alomfile')
    .then(() => console.log("✅ MongoDB Connected Successfully"))
    .catch(err => {
        console.log("❌ MongoDB Connection Error:", err.message);
    });


// ======================
// Routes
// ======================
app.use('/', landRoutes);
app.use('/contact', contactRoutes);
app.use("/", authRoutes);
app.use("/", loginRoutes);




// ======================
// Server Start
// ======================
app.listen(port, () => {
    console.log(`🚀 Server running on http://localhost:${port}`);
});