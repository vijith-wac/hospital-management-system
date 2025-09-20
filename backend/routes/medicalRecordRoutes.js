import express from "express";
import {
  createMedicalRecord,
  getMedicalRecords,
  getMedicalRecordById,
  updateMedicalRecord,
  deleteMedicalRecord,
} from "../controllers/medicalRecordController.js";

const router = express.Router();

// @route   POST /api/medical-records
router.post("/", createMedicalRecord);

// @route   GET /api/medical-records
router.get("/", getMedicalRecords);

// @route   GET /api/medical-records/:id
router.get("/:id", getMedicalRecordById);

// @route   PUT /api/medical-records/:id
router.put("/:id", updateMedicalRecord);

// @route   DELETE /api/medical-records/:id
router.delete("/:id", deleteMedicalRecord);

export default router;


