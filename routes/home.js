import express from "express";

const router = express.Router();

// ======================
// Home route
// ======================


router.get("/", async ( req, res) => {
    res.send("home")
} );




export default router;
