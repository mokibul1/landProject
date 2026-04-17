import mongoose from "mongoose";

const LandSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    location: {
      type: String,
      required: true,
      trim: true,
    },

    size: {
      type: Number,
      required: true,
      min: 1,
    },

    pricePerSqft: {
      type: Number,
      required: true,
      min: 0,
    },

    totalPrice: {
      type: Number,
      // Remove required validation since it's auto-calculated in pre-save hook
    },

    image: {
      type: String,
      default: "/uploads/default.jpg",
    },

    roadSide: {
      type: String,
      enum: ["Left", "Right", "Both", "Corner"],
      default: "Both",
    },

    direction: {
      type: String,
      enum: ["North", "South", "East", "West", "South Facing"],
      default: "South Facing",
    },

    description: {
      type: String,
      default: "",
    },

    status: {
      type: String,
      enum: ["Available", "Sold", "Booked"],
      default: "Available",
    },
  },
  { timestamps: true }
);

// Auto calculate total price
LandSchema.pre("save", function (next) {
  if (this.size && this.pricePerSqft) {
    this.totalPrice = this.size * this.pricePerSqft;
  }
});

export default mongoose.model("Land", LandSchema);