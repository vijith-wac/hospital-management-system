import express from "express";
import {
  createBlood,
  getBloods,
  getBloodById,
  updateBlood,
  deleteBlood,
} from "../controllers/bloodBankController.js";

const router = express.Router();

// @route   POST /api/blood-bank
// @desc    Create blood bank entry
router.post("/", createBlood);

// @route   GET /api/blood-bank
// @desc    Get all blood bank entries
router.get("/", getBloods);

// @route   GET /api/blood-bank/:id
// @desc    Get single blood bank entry
router.get("/:id", getBloodById);

// @route   PUT /api/blood-bank/:id
// @desc    Update blood bank entry
router.put("/:id", updateBlood);

// @route   DELETE /api/blood-bank/:id
// @desc    Delete blood bank entry
router.delete("/:id", deleteBlood);

export default router;


