import nodemailer from "nodemailer";

export const sendOTP = async (email, otp) => {
    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: "EMAIL_USER",
            pass: "EMAIL_PASS"
        }
    });

    await transporter.sendMail({
        from: "EMAIL_USER",
        to: email,
        subject: "Password Reset OTP",
        text: `Your OTP is: ${otp}`
    });
};