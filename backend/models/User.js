import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String, // ✅ Use constructor, not string literal
      required: true,
      trim: true
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },
    password: {
      type: String,
      required: true,
      minlength: 6
    },
    role: {
      type: String,
      enum: ["patient","staff","admin"],
      default: "patient"
    }
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);