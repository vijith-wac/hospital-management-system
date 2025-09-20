// controllers/patientController.js
import Patient from "../models/Patient.js";
import { errorResponse, successResponse } from "../constants/response.js";
import { STATUS } from "../constants/httpStatus.js";
import { MESSAGES } from "../constants/messages.js";

// @desc    Create new patient
// @route   POST /api/patients
// @access  Private
export const createPatient = async (req, res) => {
  try {
    const { patient_id, user_id, dob, gender, blood_type, phone } = req.body;

    // Check if patient already exists
    const existingPatient = await Patient.findOne({ patient_id });
    if (existingPatient) {
      return errorResponse(res, STATUS.BAD_REQUEST, "Patient already exists");
    }

    // Create patient
    const patient = await Patient.create({
      patient_id,
      user_id,
      dob,
      gender,
      blood_type,
      phone,
    });

    return successResponse(
      res,
      STATUS.CREATED,
      {
        _id: patient._id,
        patient_id: patient.patient_id,
        user_id: patient.user_id,
        dob: patient.dob,
        gender: patient.gender,
        blood_type: patient.blood_type,
        phone: patient.phone,
      },
      "Patient created successfully"
    );
  } catch (error) {
    return errorResponse(res, STATUS.SERVER_ERROR, MESSAGES.SERVER_ERROR, error.message);
  }
};

// @desc    Get all patients
// @route   GET /api/patients
// @access  Private
export const getPatients = async (req, res) => {  
  try {
    const patients = await Patient.find({}).populate("user_id");
    return successResponse(res, STATUS.SUCCESS, patients, "Patients fetched successfully");
  } catch (error) {
    return errorResponse(res, STATUS.SERVER_ERROR, MESSAGES.SERVER_ERROR, error.message);
  }
};

// @desc    Get patient by ID
// @route   GET /api/patients/:id
// @access  Private
export const getPatientById = async (req, res) => {
  try {
    const patient = await Patient.findById(req.params.id).populate("user_id");

    if (patient) {
      return successResponse(res, STATUS.SUCCESS, patient, "Patient fetched successfully");
    } else {
      return errorResponse(res, STATUS.NOT_FOUND, "Patient not found");
    }
  } catch (error) {
    return errorResponse(res, STATUS.SERVER_ERROR, MESSAGES.SERVER_ERROR, error.message);
  }
};

// @desc    Update patient
// @route   PUT /api/patients/:id
// @access  Private
export const updatePatient = async (req, res) => {
  try {
    const { patient_id, user_id, dob, gender, blood_type, phone } = req.body;
    const patient = await Patient.findById(req.params.id);

    if (patient) {
      // Check if patient_id is being changed and if it already exists
      if (patient_id && patient_id !== patient.patient_id) {
        const existingPatient = await Patient.findOne({ patient_id });
        if (existingPatient && existingPatient._id.toString() !== req.params.id) {
          return errorResponse(res, STATUS.BAD_REQUEST, "Patient ID already exists");
        }
      }

      patient.patient_id = patient_id || patient.patient_id;
      patient.user_id = user_id || patient.user_id;
      patient.dob = dob || patient.dob;
      patient.gender = gender || patient.gender;
      patient.blood_type = blood_type || patient.blood_type;
      patient.phone = phone || patient.phone;

      const updatedPatient = await patient.save();
      return successResponse(res, STATUS.OK, updatedPatient, "Patient updated successfully");
    } else {
      return errorResponse(res, STATUS.NOT_FOUND, "Patient not found");
    }
  } catch (error) {
    return errorResponse(res, STATUS.SERVER_ERROR, MESSAGES.SERVER_ERROR, error.message);
  }
};

// @desc    Delete patient
// @route   DELETE /api/patients/:id
// @access  Private
export const deletePatient = async (req, res) => {
  try {
    const patient = await Patient.findById(req.params.id);

    if (patient) {
      await patient.deleteOne();
      return successResponse(res, STATUS.SUCCESS, null, "Patient deleted successfully");
    } else {
      return errorResponse(res, STATUS.NOT_FOUND, "Patient not found");
    }
  } catch (error) {
    return errorResponse(res, STATUS.SERVER_ERROR, MESSAGES.SERVER_ERROR, error.message);
  }
};