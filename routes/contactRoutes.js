import express from 'express';
import nodemailer from 'nodemailer';

const router = express.Router();

// ✅ Email Transporter Setup
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,      // 👉 .env থেকে নাও
        pass: process.env.EMAIL_PASS       // 👉 App Password
    }
});

// ✅ GET - Contact Page
router.get('/', (req, res) => {
    res.render('contact', {
        success: false,
        message: ''
    });
});

// ✅ POST - Form Submit
router.post('/', async (req, res) => {
    const { firstName, lastName, mobile, email, message } = req.body;

    //  Basic Validation
    if (!firstName || !lastName || !mobile || !email || !message) {
        return res.render('contact', {
            success: false,
            message: " Please fill all fields!"
        });
    }

    try {
        // ✅ Email Content
        const mailOptions = {
            from: `"Website Contact" <${process.env.EMAIL_USER}>`,
            to: process.env.EMAIL_USER, // 👉 নিজের email-এ যাবে
            replyTo: email,             // 👉 user-কে reply দিতে পারবে
            subject: '📩 New Contact Message',
            text: `
📨 New Message Received ✅

Name: ${firstName} ${lastName}
Mobile: ${mobile}
Email: ${email}

Message:
${message}

Time: ${new Date().toLocaleString()}
            `
        };

        // ✅ Send Email
        await transporter.sendMail(mailOptions);

        // ✅ Success Response
        res.render('contact', {
            success: true,
            message: "✅ Message sent successfully!"
        });

    } catch (err) {
        console.error("Email Error:", err.message);

        res.render('contact', {
            success: false,
            message: "❌ Failed to send message. Try again!"
        });
    }
});

export default router;