// routes/doctorRoutes.js
import express from "express";
import {
  createDoctor,
  getDoctors,
  getDoctorById,
  updateDoctor,
  deleteDoctor,
} from "../controllers/doctorController.js";

const router = express.Router();

// @route   POST /api/doctors
// @desc    Create new doctor
router.post("/", createDoctor);

// @route   GET /api/doctors
// @desc    Get all doctors
router.get("/", getDoctors);

// @route   GET /api/doctors/:id
// @desc    Get single doctor
router.get("/:id", getDoctorById);

// @route   PUT /api/doctors/:id
// @desc    Update doctor
router.put("/:id", updateDoctor);

// @route   DELETE /api/doctors/:id
// @desc    Delete doctor
router.delete("/:id", deleteDoctor);

export default router;