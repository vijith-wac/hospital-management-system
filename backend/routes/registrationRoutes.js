import express from "express";
import {
  createRegistration,
  getRegistrations,
  getRegistrationById,
  updateRegistration,
  deleteRegistration,
} from "../controllers/registrationController.js";

const router = express.Router();

// @route   POST /api/registrations
// @desc    Create new registration
router.post("/", createRegistration);

// @route   GET /api/registrations
// @desc    Get all registrations
router.get("/", getRegistrations);

// @route   GET /api/registrations/:id
// @desc    Get single registration
router.get("/:id", getRegistrationById);

// @route   PUT /api/registrations/:id
// @desc    Update registration
router.put("/:id", updateRegistration);

// @route   DELETE /api/registrations/:id
// @desc    Delete registration
router.delete("/:id", deleteRegistration);

export default router;


