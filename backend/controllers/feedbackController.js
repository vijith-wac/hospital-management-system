// controllers/feedbackController.js
import Feedback from "../models/Feedback.js";
import { errorResponse, successResponse } from "../constants/response.js";
import { STATUS } from "../constants/httpStatus.js";
import { MESSAGES } from "../constants/messages.js";

// @desc    Create feedback
// @route   POST /api/feedbacks
// @access  Private
export const createFeedback = async (req, res) => {
  try {
    const { feedback_id, patient_id, doctor_id, message, rating, feedback_date } = req.body;

    const exists = await Feedback.findOne({ feedback_id });
    if (exists) {
      return errorResponse(res, STATUS.BAD_REQUEST, "Feedback already exists");
    }

    const feedback = await Feedback.create({
      feedback_id,
      patient_id,
      doctor_id,
      message,
      rating,
      feedback_date,
    });

    return successResponse(res, STATUS.CREATED, feedback, "Feedback created successfully");
  } catch (error) {
    return errorResponse(res, STATUS.SERVER_ERROR, MESSAGES.SERVER_ERROR);
  }
};

// @desc    Get all feedbacks
// @route   GET /api/feedbacks
// @access  Private
export const getFeedbacks = async (req, res) => {
  try {
    const list = await Feedback.find({}).populate("patient_id").populate("doctor_id");
    return successResponse(res, STATUS.SUCCESS, list, "Feedbacks fetched successfully");
  } catch (error) {
    return errorResponse(res, STATUS.SERVER_ERROR, MESSAGES.SERVER_ERROR);
  }
};

// @desc    Get feedback by ID
// @route   GET /api/feedbacks/:id
// @access  Private
export const getFeedbackById = async (req, res) => {
  try {
    const feedback = await Feedback.findById(req.params.id).populate("patient_id").populate("doctor_id");
    if (!feedback) {
      return errorResponse(res, STATUS.NOT_FOUND, "Feedback not found");
    }
    return successResponse(res, STATUS.SUCCESS, feedback, "Feedback fetched successfully");
  } catch (error) {
    return errorResponse(res, STATUS.SERVER_ERROR, MESSAGES.SERVER_ERROR);
  }
};

// @desc    Update feedback
// @route   PUT /api/feedbacks/:id
// @access  Private
export const updateFeedback = async (req, res) => {
  try {
    const { feedback_id, patient_id, doctor_id, message, rating, feedback_date } = req.body;
    const feedback = await Feedback.findById(req.params.id);
    if (!feedback) {
      return errorResponse(res, STATUS.NOT_FOUND, "Feedback not found");
    }

    if (feedback_id && feedback_id !== feedback.feedback_id) {
      const exists = await Feedback.findOne({ feedback_id });
      if (exists && exists._id.toString() !== req.params.id) {
        return errorResponse(res, STATUS.BAD_REQUEST, "Feedback ID already exists");
      }
    }

    feedback.feedback_id = feedback_id || feedback.feedback_id;
    feedback.patient_id = patient_id || feedback.patient_id;
    feedback.doctor_id = doctor_id || feedback.doctor_id;
    feedback.message = message || feedback.message;
    if (typeof rating !== "undefined") feedback.rating = rating;
    feedback.feedback_date = feedback_date || feedback.feedback_date;

    const updated = await feedback.save();
    return successResponse(res, STATUS.OK, updated, "Feedback updated successfully");
  } catch (error) {
    return errorResponse(res, STATUS.SERVER_ERROR, MESSAGES.SERVER_ERROR);
  }
};

// @desc    Delete feedback
// @route   DELETE /api/feedbacks/:id
// @access  Private
export const deleteFeedback = async (req, res) => {
  try {
    const feedback = await Feedback.findById(req.params.id);
    if (!feedback) {
      return errorResponse(res, STATUS.NOT_FOUND, "Feedback not found");
    }
    await feedback.deleteOne();
    return successResponse(res, STATUS.SUCCESS, null, "Feedback deleted successfully");
  } catch (error) {
    return errorResponse(res, STATUS.SERVER_ERROR, MESSAGES.SERVER_ERROR);
  }
};


