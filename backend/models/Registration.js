import mongoose from "mongoose";

const registrationSchema = new mongoose.Schema(
  {
    registration_id: {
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
    admission_date: {
      type: Date,
      required: true
    },
    discharge_date: {
      type: Date
    },
    medical_condition: {
      type: String,
      trim: true
    },
    status: {
      type: String,
      required: true,
      enum: ["admitted", "discharged", "transferred", "cancelled"],
      default: "admitted"
    }
  },
  { timestamps: true }
);

export default mongoose.model("Registration", registrationSchema);


