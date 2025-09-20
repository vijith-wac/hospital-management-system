// routes/appointmentRoutes.js
import express from "express";
import {
  createAppointment,
  getAppointments,
  getAppointmentById,
  updateAppointment,
  deleteAppointment,
} from "../controllers/appointmentController.js";

const router = express.Router();

// @route   POST /api/appointments
// @desc    Create new appointment
router.post("/", createAppointment);

// @route   GET /api/appointments
// @desc    Get all appointments
router.get("/", getAppointments);

// @route   GET /api/appointments/:id
// @desc    Get single appointment
router.get("/:id", getAppointmentById);

// @route   PUT /api/appointments/:id
// @desc    Update appointment
router.put("/:id", updateAppointment);

// @route   DELETE /api/appointments/:id
// @desc    Delete appointment
router.delete("/:id", deleteAppointment);

export default router;