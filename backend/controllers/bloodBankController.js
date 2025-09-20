import BloodBank from "../models/BloodBank.js";
import { errorResponse, successResponse } from "../constants/response.js";
import { STATUS } from "../constants/httpStatus.js";
import { MESSAGES } from "../constants/messages.js";

// @desc    Create blood bank entry
// @route   POST /api/blood-bank
// @access  Admin
export const createBlood = async (req, res) => {
  try {
    const { blood_id, blood_type, units_available } = req.body;

    const existing = await BloodBank.findOne({ blood_id });
    if (existing) {
      return errorResponse(res, STATUS.BAD_REQUEST, "Blood ID already exists");
    }

    const record = await BloodBank.create({ blood_id, blood_type, units_available });
    return successResponse(res, STATUS.CREATED, record, "Blood bank record created successfully");
  } catch (error) {
    return errorResponse(res, STATUS.SERVER_ERROR, MESSAGES.SERVER_ERROR);
  }
};

// @desc    Get all blood bank entries
// @route   GET /api/blood-bank
// @access  Public
export const getBloods = async (req, res) => {
  try {
    const records = await BloodBank.find({});
    return successResponse(res, STATUS.SUCCESS, records, "Blood bank records fetched successfully");
  } catch (error) {
    return errorResponse(res, STATUS.SERVER_ERROR, MESSAGES.SERVER_ERROR);
  }
};

// @desc    Get blood bank entry by id
// @route   GET /api/blood-bank/:id
// @access  Public
export const getBloodById = async (req, res) => {
  try {
    const record = await BloodBank.findById(req.params.id);
    if (!record) {
      return errorResponse(res, STATUS.NOT_FOUND, "Blood bank record not found");
    }
    return successResponse(res, STATUS.SUCCESS, record, "Blood bank record fetched successfully");
  } catch (error) {
    return errorResponse(res, STATUS.SERVER_ERROR, MESSAGES.SERVER_ERROR);
  }
};

// @desc    Update blood bank entry
// @route   PUT /api/blood-bank/:id
// @access  Admin
export const updateBlood = async (req, res) => {
  try {
    const { blood_id, blood_type, units_available } = req.body;
    const record = await BloodBank.findById(req.params.id);

    if (!record) {
      return errorResponse(res, STATUS.NOT_FOUND, "Blood bank record not found");
    }

    if (blood_id && blood_id !== record.blood_id) {
      const exists = await BloodBank.findOne({ blood_id });
      if (exists && exists._id.toString() !== req.params.id) {
        return errorResponse(res, STATUS.BAD_REQUEST, "Blood ID already exists");
      }
    }

    record.blood_id = blood_id || record.blood_id;
    record.blood_type = blood_type || record.blood_type;
    if (typeof units_available !== "undefined") {
      record.units_available = units_available;
    }

    const updated = await record.save();
    return successResponse(res, STATUS.OK, updated, "Blood bank record updated successfully");
  } catch (error) {
    return errorResponse(res, STATUS.SERVER_ERROR, MESSAGES.SERVER_ERROR);
  }
};

// @desc    Delete blood bank entry
// @route   DELETE /api/blood-bank/:id
// @access  Admin
export const deleteBlood = async (req, res) => {
  try {
    const record = await BloodBank.findById(req.params.id);
    if (!record) {
      return errorResponse(res, STATUS.NOT_FOUND, "Blood bank record not found");
    }
    await record.deleteOne();
    return successResponse(res, STATUS.SUCCESS, null, "Blood bank record deleted successfully");
  } catch (error) {
    return errorResponse(res, STATUS.SERVER_ERROR, MESSAGES.SERVER_ERROR);
  }
};


