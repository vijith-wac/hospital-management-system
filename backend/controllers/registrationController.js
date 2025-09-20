// controllers/registrationController.js
import Registration from "../models/Registration.js";
import { errorResponse, successResponse } from "../constants/response.js";
import { STATUS } from "../constants/httpStatus.js";
import { MESSAGES } from "../constants/messages.js";

// @desc    Create new registration
// @route   POST /api/registrations
// @access  Private
export const createRegistration = async (req, res) => {
  try {
    const { registration_id, patient_id, doctor_id, admission_date, discharge_date, medical_condition, status } = req.body;

    const existing = await Registration.findOne({ registration_id });
    if (existing) {
      return errorResponse(res, STATUS.BAD_REQUEST, "Registration already exists");
    }

    const registration = await Registration.create({
      registration_id,
      patient_id,
      doctor_id,
      admission_date,
      discharge_date,
      medical_condition,
      status: status || "admitted",
    });

    return successResponse(res, STATUS.CREATED, registration, "Registration created successfully");
  } catch (error) {
    return errorResponse(res, STATUS.SERVER_ERROR, MESSAGES.SERVER_ERROR);
  }
};

// @desc    Get all registrations
// @route   GET /api/registrations
// @access  Private
export const getRegistrations = async (req, res) => {
  try {
    const regs = await Registration.find({}).populate("patient_id").populate("doctor_id");
    return successResponse(res, STATUS.SUCCESS, regs, "Registrations fetched successfully");
  } catch (error) {
    return errorResponse(res, STATUS.SERVER_ERROR, MESSAGES.SERVER_ERROR);
  }
};

// @desc    Get registration by ID
// @route   GET /api/registrations/:id
// @access  Private
export const getRegistrationById = async (req, res) => {
  try {
    const reg = await Registration.findById(req.params.id).populate("patient_id").populate("doctor_id");
    if (!reg) {
      return errorResponse(res, STATUS.NOT_FOUND, "Registration not found");
    }
    return successResponse(res, STATUS.SUCCESS, reg, "Registration fetched successfully");
  } catch (error) {
    return errorResponse(res, STATUS.SERVER_ERROR, MESSAGES.SERVER_ERROR);
  }
};

// @desc    Update registration
// @route   PUT /api/registrations/:id
// @access  Private
export const updateRegistration = async (req, res) => {
  try {
    const { registration_id, patient_id, doctor_id, admission_date, discharge_date, medical_condition, status } = req.body;
    const reg = await Registration.findById(req.params.id);
    if (!reg) {
      return errorResponse(res, STATUS.NOT_FOUND, "Registration not found");
    }

    if (registration_id && registration_id !== reg.registration_id) {
      const exists = await Registration.findOne({ registration_id });
      if (exists && exists._id.toString() !== req.params.id) {
        return errorResponse(res, STATUS.BAD_REQUEST, "Registration ID already exists");
      }
    }

    reg.registration_id = registration_id || reg.registration_id;
    reg.patient_id = patient_id || reg.patient_id;
    reg.doctor_id = doctor_id || reg.doctor_id;
    reg.admission_date = admission_date || reg.admission_date;
    reg.discharge_date = typeof discharge_date !== "undefined" ? discharge_date : reg.discharge_date;
    reg.medical_condition = medical_condition || reg.medical_condition;
    reg.status = status || reg.status;

    const updated = await reg.save();
    return successResponse(res, STATUS.OK, updated, "Registration updated successfully");
  } catch (error) {
    return errorResponse(res, STATUS.SERVER_ERROR, MESSAGES.SERVER_ERROR);
  }
};

// @desc    Delete registration
// @route   DELETE /api/registrations/:id
// @access  Private
export const deleteRegistration = async (req, res) => {
  try {
    const reg = await Registration.findById(req.params.id);
    if (!reg) {
      return errorResponse(res, STATUS.NOT_FOUND, "Registration not found");
    }
    await reg.deleteOne();
    return successResponse(res, STATUS.SUCCESS, null, "Registration deleted successfully");
  } catch (error) {
    return errorResponse(res, STATUS.SERVER_ERROR, MESSAGES.SERVER_ERROR);
  }
};


