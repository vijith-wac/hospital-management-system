import mongoose from "mongoose";

const bloodBankSchema = new mongoose.Schema(
  {
    blood_id: {
      type: String,
      required: true,
      unique: true
    },
    blood_type: {
      type: String,
      required: true,
      enum: ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"]
    },
    units_available: {
      type: Number,
      required: true,
      min: 0,
      default: 0
    }
  },
  { timestamps: true }
);

export default mongoose.model("BloodBank", bloodBankSchema);


