import express from "express";
import Land from "../models/Land.js";
import { upload } from "../middleware/multer.js";

const router = express.Router();

router.post(
  "/admin/lands",
  upload.array("images", 10),
  async (req, res) => {
    try {
      console.log("BODY:", req.body);
      console.log("FILES:", req.files);

      const {
        title,
        location,
        size,
        pricePerSqft,
        description,
        roadSide,
        direction,
        status
      } = req.body;

      // ✅ SAFE VALIDATION
      if (!title || !location || !size || !pricePerSqft) {
        return res.status(400).send("Missing required fields");
      }

      const sizeNum = Number(size);
      const priceNum = Number(pricePerSqft);

      if (isNaN(sizeNum) || isNaN(priceNum)) {
        return res.status(400).send("Size and Price must be numbers");
      }

      // ✅ SAFE IMAGE HANDLE
      const images =
        Array.isArray(req.files) && req.files.length > 0
          ? req.files.map(file => "/uploads/" + file.filename)
          : [];

      // ✅ CREATE LAND
      const newLand = new Land({
        title: title.trim(),
        location: location.trim(),
        size: sizeNum,
        pricePerSqft: priceNum,
        description: description || "",
        roadSide: roadSide || "Both",
        direction: direction || "South Facing",
        status: status || "Available",
        images
      });

      await newLand.save();

      return res.redirect("/admin/lands");

    } catch (error) {
      console.error("🔥 UPLOAD ERROR:", error);
      return res.status(500).send("Server Error: " + error.message);
    }
  }
);

export default router;