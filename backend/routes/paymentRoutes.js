import express from "express";
import {
  createPayment,
  getPayments,
  getPaymentById,
  updatePayment,
  deletePayment,
} from "../controllers/paymentController.js";

const router = express.Router();

// @route   POST /api/payments
router.post("/", createPayment);

// @route   GET /api/payments
router.get("/", getPayments);

// @route   GET /api/payments/:id
router.get("/:id", getPaymentById);

// @route   PUT /api/payments/:id
router.put("/:id", updatePayment);

// @route   DELETE /api/payments/:id
router.delete("/:id", deletePayment);

export default router;


