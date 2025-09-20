import mongoose from "mongoose";

const bloodTransactionSchema = new mongoose.Schema(
  {
    transaction_id: {
      type: String,
      required: true,
      unique: true
    },
    patient_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Patient",
      required: true
    },
    blood_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "BloodBank",
      required: true
    },
    units_requested: {
      type: Number,
      required: true,
      min: 1
    },
    transaction_date: {
      type: Date,
      required: true
    },
    status: {
      type: String,
      required: true,
      enum: ["requested", "approved", "rejected", "fulfilled"],
      default: "requested"
    }
  },
  { timestamps: true }
);

export default mongoose.model("BloodTransaction", bloodTransactionSchema);


