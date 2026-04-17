import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
      minlength: 6,
    },
    resetPasswordOTP: String,
    resetPasswordOTPExpire: Date,
  },
  {
    timestamps: true,
  }
);

// 🔥 IMPORTANT FIX (avoid overwrite error)
const User = mongoose.models.User || mongoose.model("User", userSchema);

export default User;