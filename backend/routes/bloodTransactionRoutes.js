import express from "express";
import {
  createTransaction,
  getTransactions,
  getTransactionById,
  updateTransaction,
  deleteTransaction,
} from "../controllers/bloodTransactionController.js";

const router = express.Router();

// @route   POST /api/blood-transactions
router.post("/", createTransaction);

// @route   GET /api/blood-transactions
router.get("/", getTransactions);

// @route   GET /api/blood-transactions/:id
router.get("/:id", getTransactionById);

// @route   PUT /api/blood-transactions/:id
router.put("/:id", updateTransaction);

// @route   DELETE /api/blood-transactions/:id
router.delete("/:id", deleteTransaction);

export default router;


