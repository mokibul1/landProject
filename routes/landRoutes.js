import express from 'express';
import Land from '../models/land.js';
import multer from 'multer';
import path from 'path';

// Multer Setup for image uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'public/uploads'); // Set the destination folder for images
    },
    filename: (req, file, cb) => {
        const ext = path.extname(file.originalname);
        cb(null, Date.now() + ext); // Set the filename as current timestamp + original extension
    }
});

const upload = multer({ storage: storage });

// Router Setup
const router = express.Router();

// ======================
// Public Routes
// ======================

// Home Page
router.get('/', async (req, res) => {
    try {
        const lands = await Land.find({ status: 'Available' }).sort({ createdAt: -1 });
        res.render('home', { lands });
    } catch (error) {
        console.error(error);
        res.render('home', { lands: [] });
    }
});

// ✅ FIXED: All Lands Page
router.get('/lands', async (req, res) => {
    try {
        const lands = await Land.find().sort({ createdAt: -1 });
        res.render('admin/lands', { lands });
    } catch (error) {
        console.error(error);
        res.render('admin/lands', { lands: [] });
    }
});

// Single Land Details
router.get('/land/:id', async (req, res) => {
    try {
        const land = await Land.findById(req.params.id);
        if (!land) {
            return res.status(404).send("Land not found");
        }
        res.render('land-details', { land });
    } catch (error) {
        console.error(error);
        res.status(500).send("Server Error");
    }
});

// ======================
// Admin Routes
// ======================

// Admin - All Lands
router.get('/admin/lands', async (req, res) => {
    try {
        const lands = await Land.find().sort({ createdAt: -1 });
        res.render('admin/lands', { lands });
    } catch (error) {
        console.error(error);
        res.render('admin/lands', { lands: [] });
    }
});

// Admin - New Land Form
router.get('/admin/lands/new', (req, res) => {
    res.render('admin/newLand');
});

// Admin - Create Land (POST route with multer)
router.post('/admin/lands', upload.single('image'), async (req, res) => {
    try {
        console.log("BODY:", req.body);
        console.log("FILE:", req.file);

        // Ensure image is saved correctly
        const imageUrl = req.file ? '/uploads/' + req.file.filename : undefined;

        // Create a new land object
        const newLand = new Land({
            title: req.body.title,
            location: req.body.location,
            size: Number(req.body.size),
            pricePerSqft: Number(req.body.pricePerSqft),
            description: req.body.description,
            roadSide: req.body.roadSide,
            direction: req.body.direction,
            status: req.body.status,
            image: imageUrl // Image is saved here
        });

        // Save new land to DB
        await newLand.save();
        res.redirect('/admin/lands');
    } catch (error) {
        console.error(error);
        res.status(400).send("Error: " + error.message);
    }
});

// Admin - Edit Land Form
router.get('/admin/lands/edit/:id', async (req, res) => {
    try {
        const land = await Land.findById(req.params.id);
        if (!land) return res.status(404).send("Land not found");

        res.render('admin/edit-land', { land });
    } catch (error) {
        console.error(error);
        res.status(500).send("Server Error");
    }
});

// Admin - Update Land
router.post('/admin/lands/edit/:id', upload.single('image'), async (req, res) => {
    try {
        const updatedData = req.body;

        // Check if new image was uploaded and update the image field
        if (req.file) {
            updatedData.image = '/uploads/' + req.file.filename;
        }

        await Land.findByIdAndUpdate(req.params.id, updatedData, { new: true });
        res.redirect('/admin/lands');
    } catch (error) {
        console.error(error);
        res.status(400).send("Update Error: " + error.message);
    }
});

// Admin - Delete Land
router.post('/admin/lands/delete/:id', async (req, res) => {
    try {
        await Land.findByIdAndDelete(req.params.id);
        res.redirect('/admin/lands');
    } catch (error) {
        console.error(error);
        res.status(500).send("Delete Error");
    }
});

export default router;