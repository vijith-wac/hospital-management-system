import BloodTransaction from "../models/BloodTransaction.js";
import BloodBank from "../models/BloodBank.js";
import { errorResponse, successResponse } from "../constants/response.js";
import { STATUS } from "../constants/httpStatus.js";
import { MESSAGES } from "../constants/messages.js";

// @desc    Create blood transaction (request units)
// @route   POST /api/blood-transactions
// @access  Admin/Staff
export const createTransaction = async (req, res) => {
  try {
    const { transaction_id, patient_id, blood_id, units_requested, transaction_date, status } = req.body;

    const existing = await BloodTransaction.findOne({ transaction_id });
    if (existing) {
      return errorResponse(res, STATUS.BAD_REQUEST, "Transaction ID already exists");
    }

    const blood = await BloodBank.findById(blood_id);
    if (!blood) {
      return errorResponse(res, STATUS.BAD_REQUEST, "Invalid blood_id");
    }

    const tx = await BloodTransaction.create({
      transaction_id,
      patient_id,
      blood_id,
      units_requested,
      transaction_date,
      status: status || "requested",
    });

    return successResponse(res, STATUS.CREATED, tx, "Blood transaction created successfully");
  } catch (error) {
    return errorResponse(res, STATUS.SERVER_ERROR, MESSAGES.SERVER_ERROR);
  }
};

// @desc    Get all blood transactions
// @route   GET /api/blood-transactions
// @access  Admin/Staff
export const getTransactions = async (req, res) => {
  try {
    const txs = await BloodTransaction.find({}).populate("patient_id").populate("blood_id");
    return successResponse(res, STATUS.SUCCESS, txs, "Blood transactions fetched successfully");
  } catch (error) {
    return errorResponse(res, STATUS.SERVER_ERROR, MESSAGES.SERVER_ERROR);
  }
};

// @desc    Get blood transaction by id
// @route   GET /api/blood-transactions/:id
// @access  Admin/Staff
export const getTransactionById = async (req, res) => {
  try {
    const tx = await BloodTransaction.findById(req.params.id).populate("patient_id").populate("blood_id");
    if (!tx) {
      return errorResponse(res, STATUS.NOT_FOUND, "Blood transaction not found");
    }
    return successResponse(res, STATUS.SUCCESS, tx, "Blood transaction fetched successfully");
  } catch (error) {
    return errorResponse(res, STATUS.SERVER_ERROR, MESSAGES.SERVER_ERROR);
  }
};

// @desc    Update blood transaction
// @route   PUT /api/blood-transactions/:id
// @access  Admin/Staff
export const updateTransaction = async (req, res) => {
  try {
    const { transaction_id, patient_id, blood_id, units_requested, transaction_date, status } = req.body;
    const tx = await BloodTransaction.findById(req.params.id);
    if (!tx) {
      return errorResponse(res, STATUS.NOT_FOUND, "Blood transaction not found");
    }

    if (transaction_id && transaction_id !== tx.transaction_id) {
      const exists = await BloodTransaction.findOne({ transaction_id });
      if (exists && exists._id.toString() !== req.params.id) {
        return errorResponse(res, STATUS.BAD_REQUEST, "Transaction ID already exists");
      }
    }

    if (blood_id && blood_id.toString() !== tx.blood_id.toString()) {
      const blood = await BloodBank.findById(blood_id);
      if (!blood) {
        return errorResponse(res, STATUS.BAD_REQUEST, "Invalid blood_id");
      }
    }

    tx.transaction_id = transaction_id || tx.transaction_id;
    tx.patient_id = patient_id || tx.patient_id;
    tx.blood_id = blood_id || tx.blood_id;
    if (typeof units_requested !== "undefined") tx.units_requested = units_requested;
    tx.transaction_date = transaction_date || tx.transaction_date;
    tx.status = status || tx.status;

    const updated = await tx.save();
    return successResponse(res, STATUS.OK, updated, "Blood transaction updated successfully");
  } catch (error) {
    return errorResponse(res, STATUS.SERVER_ERROR, MESSAGES.SERVER_ERROR);
  }
};

// @desc    Delete blood transaction
// @route   DELETE /api/blood-transactions/:id
// @access  Admin/Staff
export const deleteTransaction = async (req, res) => {
  try {
    const tx = await BloodTransaction.findById(req.params.id);
    if (!tx) {
      return errorResponse(res, STATUS.NOT_FOUND, "Blood transaction not found");
    }
    await tx.deleteOne();
    return successResponse(res, STATUS.SUCCESS, null, "Blood transaction deleted successfully");
  } catch (error) {
    return errorResponse(res, STATUS.SERVER_ERROR, MESSAGES.SERVER_ERROR);
  }
};


