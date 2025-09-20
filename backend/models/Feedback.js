import mongoose from "mongoose";

const feedbackSchema = new mongoose.Schema(
  {
    feedback_id: {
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
    message: {
      type: String,
      trim: true
    },
    rating: {
      type: Number,
      min: 1,
      max: 5,
      required: true
    },
    feedback_date: {
      type: Date,
      required: true
    }
  },
  { timestamps: true }
);

export default mongoose.model("Feedback", feedbackSchema);


