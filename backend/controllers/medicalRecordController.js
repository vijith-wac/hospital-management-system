// controllers/medicalRecordController.js
import MedicalRecord from "../models/MedicalRecord.js";
import { errorResponse, successResponse } from "../constants/response.js";
import { STATUS } from "../constants/httpStatus.js";
import { MESSAGES } from "../constants/messages.js";

// @desc    Create medical record
// @route   POST /api/medical-records
// @access  Private
export const createMedicalRecord = async (req, res) => {
  try {
    const { record_id, patient_id, doctor_id, diagnosis, prescription, notes, record_date } = req.body;

    const exists = await MedicalRecord.findOne({ record_id });
    if (exists) {
      return errorResponse(res, STATUS.BAD_REQUEST, "Medical record already exists");
    }

    const record = await MedicalRecord.create({
      record_id,
      patient_id,
      doctor_id,
      diagnosis,
      prescription,
      notes,
      record_date,
    });

    return successResponse(res, STATUS.CREATED, record, "Medical record created successfully");
  } catch (error) {
    return errorResponse(res, STATUS.SERVER_ERROR, MESSAGES.SERVER_ERROR);
  }
};

// @desc    Get all medical records
// @route   GET /api/medical-records
// @access  Private
export const getMedicalRecords = async (req, res) => {
  try {
    const records = await MedicalRecord.find({}).populate("patient_id").populate("doctor_id");
    return successResponse(res, STATUS.SUCCESS, records, "Medical records fetched successfully");
  } catch (error) {
    return errorResponse(res, STATUS.SERVER_ERROR, MESSAGES.SERVER_ERROR);
  }
};

// @desc    Get medical record by ID
// @route   GET /api/medical-records/:id
// @access  Private
export const getMedicalRecordById = async (req, res) => {
  try {
    const record = await MedicalRecord.findById(req.params.id).populate("patient_id").populate("doctor_id");
    if (!record) {
      return errorResponse(res, STATUS.NOT_FOUND, "Medical record not found");
    }
    return successResponse(res, STATUS.SUCCESS, record, "Medical record fetched successfully");
  } catch (error) {
    return errorResponse(res, STATUS.SERVER_ERROR, MESSAGES.SERVER_ERROR);
  }
};

// @desc    Update medical record
// @route   PUT /api/medical-records/:id
// @access  Private
export const updateMedicalRecord = async (req, res) => {
  try {
    const { record_id, patient_id, doctor_id, diagnosis, prescription, notes, record_date } = req.body;
    const record = await MedicalRecord.findById(req.params.id);
    if (!record) {
      return errorResponse(res, STATUS.NOT_FOUND, "Medical record not found");
    }

    if (record_id && record_id !== record.record_id) {
      const exists = await MedicalRecord.findOne({ record_id });
      if (exists && exists._id.toString() !== req.params.id) {
        return errorResponse(res, STATUS.BAD_REQUEST, "Record ID already exists");
      }
    }

    record.record_id = record_id || record.record_id;
    record.patient_id = patient_id || record.patient_id;
    record.doctor_id = doctor_id || record.doctor_id;
    record.diagnosis = diagnosis || record.diagnosis;
    record.prescription = prescription || record.prescription;
    record.notes = notes || record.notes;
    record.record_date = record_date || record.record_date;

    const updated = await record.save();
    return successResponse(res, STATUS.OK, updated, "Medical record updated successfully");
  } catch (error) {
    return errorResponse(res, STATUS.SERVER_ERROR, MESSAGES.SERVER_ERROR);
  }
};

// @desc    Delete medical record
// @route   DELETE /api/medical-records/:id
// @access  Private
export const deleteMedicalRecord = async (req, res) => {
  try {
    const record = await MedicalRecord.findById(req.params.id);
    if (!record) {
      return errorResponse(res, STATUS.NOT_FOUND, "Medical record not found");
    }
    await record.deleteOne();
    return successResponse(res, STATUS.SUCCESS, null, "Medical record deleted successfully");
  } catch (error) {
    return errorResponse(res, STATUS.SERVER_ERROR, MESSAGES.SERVER_ERROR);
  }
};


