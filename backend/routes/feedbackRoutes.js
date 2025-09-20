import express from "express";
import {
  createFeedback,
  getFeedbacks,
  getFeedbackById,
  updateFeedback,
  deleteFeedback,
} from "../controllers/feedbackController.js";

const router = express.Router();

// @route   POST /api/feedbacks
router.post("/", createFeedback);

// @route   GET /api/feedbacks
router.get("/", getFeedbacks);

// @route   GET /api/feedbacks/:id
router.get("/:id", getFeedbackById);

// @route   PUT /api/feedbacks/:id
router.put("/:id", updateFeedback);

// @route   DELETE /api/feedbacks/:id
router.delete("/:id", deleteFeedback);

export default router;


