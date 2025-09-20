// controllers/paymentController.js
import Payment from "../models/Payment.js";
import { errorResponse, successResponse } from "../constants/response.js";
import { STATUS } from "../constants/httpStatus.js";
import { MESSAGES } from "../constants/messages.js";

// @desc    Create payment
// @route   POST /api/payments
// @access  Private
export const createPayment = async (req, res) => {
  try {
    const { payment_id, patient_id, appointment_id, amount, method, status } = req.body;

    const exists = await Payment.findOne({ payment_id });
    if (exists) {
      return errorResponse(res, STATUS.BAD_REQUEST, "Payment already exists");
    }

    const payment = await Payment.create({
      payment_id,
      patient_id,
      appointment_id,
      amount,
      method,
      status: status || "pending",
    });

    return successResponse(res, STATUS.CREATED, payment, "Payment created successfully");
  } catch (error) {
    return errorResponse(res, STATUS.SERVER_ERROR, MESSAGES.SERVER_ERROR);
  }
};

// @desc    Get all payments
// @route   GET /api/payments
// @access  Private
export const getPayments = async (req, res) => {
  try {
    const payments = await Payment.find({}).populate("patient_id").populate("appointment_id");
    return successResponse(res, STATUS.SUCCESS, payments, "Payments fetched successfully");
  } catch (error) {
    return errorResponse(res, STATUS.SERVER_ERROR, MESSAGES.SERVER_ERROR);
  }
};

// @desc    Get payment by ID
// @route   GET /api/payments/:id
// @access  Private
export const getPaymentById = async (req, res) => {
  try {
    const payment = await Payment.findById(req.params.id).populate("patient_id").populate("appointment_id");
    if (!payment) {
      return errorResponse(res, STATUS.NOT_FOUND, "Payment not found");
    }
    return successResponse(res, STATUS.SUCCESS, payment, "Payment fetched successfully");
  } catch (error) {
    return errorResponse(res, STATUS.SERVER_ERROR, MESSAGES.SERVER_ERROR);
  }
};

// @desc    Update payment
// @route   PUT /api/payments/:id
// @access  Private
export const updatePayment = async (req, res) => {
  try {
    const { payment_id, patient_id, appointment_id, amount, method, status } = req.body;
    const payment = await Payment.findById(req.params.id);
    if (!payment) {
      return errorResponse(res, STATUS.NOT_FOUND, "Payment not found");
    }

    if (payment_id && payment_id !== payment.payment_id) {
      const exists = await Payment.findOne({ payment_id });
      if (exists && exists._id.toString() !== req.params.id) {
        return errorResponse(res, STATUS.BAD_REQUEST, "Payment ID already exists");
      }
    }

    payment.payment_id = payment_id || payment.payment_id;
    payment.patient_id = patient_id || payment.patient_id;
    payment.appointment_id = appointment_id || payment.appointment_id;
    if (typeof amount !== "undefined") payment.amount = amount;
    payment.method = method || payment.method;
    payment.status = status || payment.status;

    const updated = await payment.save();
    return successResponse(res, STATUS.OK, updated, "Payment updated successfully");
  } catch (error) {
    return errorResponse(res, STATUS.SERVER_ERROR, MESSAGES.SERVER_ERROR);
  }
};

// @desc    Delete payment
// @route   DELETE /api/payments/:id
// @access  Private
export const deletePayment = async (req, res) => {
  try {
    const payment = await Payment.findById(req.params.id);
    if (!payment) {
      return errorResponse(res, STATUS.NOT_FOUND, "Payment not found");
    }
    await payment.deleteOne();
    return successResponse(res, STATUS.SUCCESS, null, "Payment deleted successfully");
  } catch (error) {
    return errorResponse(res, STATUS.SERVER_ERROR, MESSAGES.SERVER_ERROR);
  }
};


