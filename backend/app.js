// app.js
import express from "express";
import cors from "cors";
import userRoutes from "./routes/userRoutes.js";
import departmentRoutes from "./routes/departmentRoutes.js";
import patientRoutes from "./routes/patientRoutes.js";
import doctorRoutes from "./routes/doctorRoutes.js";
import appointmentRoutes from "./routes/appointmentRoutes.js";
import bloodBankRoutes from "./routes/bloodBankRoutes.js";
import bloodTransactionRoutes from "./routes/bloodTransactionRoutes.js";
import registrationRoutes from "./routes/registrationRoutes.js";
import paymentRoutes from "./routes/paymentRoutes.js";
import medicalRecordRoutes from "./routes/medicalRecordRoutes.js";
import feedbackRoutes from "./routes/feedbackRoutes.js";

const app = express();

// Enable CORS
app.use(cors());

app.use(express.json());
app.use("/api/users", userRoutes);
app.use("/api/departments", departmentRoutes);
app.use("/api/patients", patientRoutes);
app.use("/api/doctors", doctorRoutes);
app.use("/api/appointments", appointmentRoutes);
app.use("/api/blood-bank", bloodBankRoutes);
app.use("/api/blood-transactions", bloodTransactionRoutes);
app.use("/api/registrations", registrationRoutes);
app.use("/api/payments", paymentRoutes);
app.use("/api/medical-records", medicalRecordRoutes);
app.use("/api/feedbacks", feedbackRoutes);

export default app;