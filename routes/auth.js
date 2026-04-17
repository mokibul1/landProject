import { sendOTP } from "../utils/mailer.js";

// 🔹 Forgot page
router.get("/forgot-password", (req, res) => {
    res.render("forgot");
});

// 🔹 Send OTP
router.post("/forgot-password", async (req, res) => {
    const { email } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.send("User not found");

    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    user.resetOTP = otp;
    user.otpExpire = Date.now() + 5 * 60 * 1000; // 5 min
    await user.save();

    await sendOTP(email, otp);

    res.render("verify", { email });
});

// 🔹 Verify OTP
router.post("/verify-otp", async (req, res) => {
    const { email, otp } = req.body;

    const user = await User.findOne({ email });

    if (!user || user.resetOTP !== otp || user.otpExpire < Date.now()) {
        return res.send("Invalid or expired OTP");
    }

    res.render("reset", { email });
});

// 🔹 Reset Password
router.post("/reset-password", async (req, res) => {
    const { email, newPassword } = req.body;

    const user = await User.findOne({ email });

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    user.password = hashedPassword;
    user.resetOTP = null;
    user.otpExpire = null;

    await user.save();

    res.send("Password reset successful ✅");
});