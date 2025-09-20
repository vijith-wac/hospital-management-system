import mongoose from "mongoose";

const medicalRecordSchema = new mongoose.Schema(
  {
    record_id: {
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
    diagnosis: {
      type: String,
      trim: true
    },
    prescription: {
      type: String,
      trim: true
    },
    notes: {
      type: String,
      trim: true
    },
    record_date: {
      type: Date,
      required: true
    }
  },
  { timestamps: true }
);

export default mongoose.model("MedicalRecord", medicalRecordSchema);


