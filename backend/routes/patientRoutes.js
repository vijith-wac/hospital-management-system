// routes/patientRoutes.js
import express from "express";
import {
  createPatient,
  getPatients,
  getPatientById,
  updatePatient,
  deletePatient,
} from "../controllers/patientController.js";

const router = express.Router();

// @route   POST /api/patients
// @desc    Create new patient
router.post("/", createPatient);

// @route   GET /api/patients
// @desc    Get all patients
router.get("/", getPatients);

// @route   GET /api/patients/:id
// @desc    Get single patient
router.get("/:id", getPatientById);

// @route   PUT /api/patients/:id
// @desc    Update patient
router.put("/:id", updatePatient);

// @route   DELETE /api/patients/:id
// @desc    Delete patient
router.delete("/:id", deletePatient);

export default router;