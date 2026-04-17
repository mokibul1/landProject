import express from "express";
import Land from "../models/Land.js";
import { upload } from "../middleware/multer.js";

const router = express.Router();

router.post("/admin/lands", upload.single("image"), async (req, res) => {
  try {
    console.log("BODY:", req.body);
    console.log("FILE:", req.file);

    const { title, location, size, pricePerSqft, description, roadSide, direction, status } = req.body;

    // ✅ HARD VALIDATION (important)
    if (!title || !location || !size || !pricePerSqft) {
      return res.status(400).send("❌ Missing required fields");
    }

    const newLand = new Land({
      title,
      location,
      size: Number(size),
      pricePerSqft: Number(pricePerSqft),
      description,
      roadSide,
      direction,
      status,
      image: req.file ? "/uploads/" + req.file.filename : undefined,
    });

    await newLand.save();

    return res.redirect("/admin/lands");

  } catch (error) {
    console.error("ERROR:", error);
    return res.status(500).send("Server Error: " + error.message);
  }
});

export default router;