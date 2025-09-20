import mongoose from "mongoose";

const appointmentSchema = new mongoose.Schema(
  {
    appointment_id: {
      type: String,
      required: true,
      unique: true
    },
    patient_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Patient",
      required: true
    },
    doctor_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Doctor",
      required: true
    },
    appointment_date: {
      type: Date,
      required: true
    },
    description: {
      type: String,
      trim: true
    },
    status: {
      type: String,
      required: true,
      enum: ["scheduled", "completed", "cancelled", "no-show"],
      default: "scheduled"
    }
  },
  { timestamps: true }
);

export default mongoose.model("Appointment", appointmentSchema);