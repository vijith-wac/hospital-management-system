// controllers/doctorController.js
import Doctor from "../models/Doctor.js";
import { errorResponse, successResponse } from "../constants/response.js";
import { STATUS } from "../constants/httpStatus.js";
import { MESSAGES } from "../constants/messages.js";

// @desc    Create new doctor
// @route   POST /api/doctors
// @access  Private
export const createDoctor = async (req, res) => {
  try {
    const { doctor_id, user_id, license_no, department_id } = req.body;

    // Check if doctor already exists
    const existingDoctor = await Doctor.findOne({ doctor_id });
    if (existingDoctor) {
      return errorResponse(res, STATUS.BAD_REQUEST, "Doctor already exists");
    }

    // Check if license number already exists
    const existingLicense = await Doctor.findOne({ license_no });
    if (existingLicense) {
      return errorResponse(res, STATUS.BAD_REQUEST, "License number already exists");
    }

    // Create doctor
    const doctor = await Doctor.create({
      doctor_id,
      user_id,
      license_no,
      department_id,
    });

    return successResponse(
      res,
      STATUS.CREATED,
      {
        _id: doctor._id,
        doctor_id: doctor.doctor_id,
        user_id: doctor.user_id,
        license_no: doctor.license_no,
        department_id: doctor.department_id,
      },
      "Doctor created successfully"
    );
  } catch (error) {
    return errorResponse(res, STATUS.SERVER_ERROR, MESSAGES.SERVER_ERROR, error.message);
  }
};

// @desc    Get all doctors
// @route   GET /api/doctors
// @access  Private
export const getDoctors = async (req, res) => {  
  try {
    const doctors = await Doctor.find({}).populate("user_id").populate("department_id");
    return successResponse(res, STATUS.SUCCESS, doctors, "Doctors fetched successfully");
  } catch (error) {
    return errorResponse(res, STATUS.SERVER_ERROR, MESSAGES.SERVER_ERROR, error.message);
  }
};

// @desc    Get doctor by ID
// @route   GET /api/doctors/:id
// @access  Private
export const getDoctorById = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id).populate("user_id").populate("department_id");

    if (doctor) {
      return successResponse(res, STATUS.SUCCESS, doctor, "Doctor fetched successfully");
    } else {
      return errorResponse(res, STATUS.NOT_FOUND, "Doctor not found");
    }
  } catch (error) {
    return errorResponse(res, STATUS.SERVER_ERROR, MESSAGES.SERVER_ERROR, error.message);
  }
};

// @desc    Update doctor
// @route   PUT /api/doctors/:id
// @access  Private
export const updateDoctor = async (req, res) => {
  try {
    const { doctor_id, user_id, license_no, department_id } = req.body;
    const doctor = await Doctor.findById(req.params.id);

    if (doctor) {
      // Check if doctor_id is being changed and if it already exists
      if (doctor_id && doctor_id !== doctor.doctor_id) {
        const existingDoctor = await Doctor.findOne({ doctor_id });
        if (existingDoctor && existingDoctor._id.toString() !== req.params.id) {
          return errorResponse(res, STATUS.BAD_REQUEST, "Doctor ID already exists");
        }
      }

      // Check if license_no is being changed and if it already exists
      if (license_no && license_no !== doctor.license_no) {
        const existingLicense = await Doctor.findOne({ license_no });
        if (existingLicense && existingLicense._id.toString() !== req.params.id) {
          return errorResponse(res, STATUS.BAD_REQUEST, "License number already exists");
        }
      }

      doctor.doctor_id = doctor_id || doctor.doctor_id;
      doctor.user_id = user_id || doctor.user_id;
      doctor.license_no = license_no || doctor.license_no;
      doctor.department_id = department_id || doctor.department_id;

      const updatedDoctor = await doctor.save();
      return successResponse(res, STATUS.OK, updatedDoctor, "Doctor updated successfully");
    } else {
      return errorResponse(res, STATUS.NOT_FOUND, "Doctor not found");
    }
  } catch (error) {
    return errorResponse(res, STATUS.SERVER_ERROR, MESSAGES.SERVER_ERROR, error.message);
  }
};

// @desc    Delete doctor
// @route   DELETE /api/doctors/:id
// @access  Private
export const deleteDoctor = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id);

    if (doctor) {
      await doctor.deleteOne();
      return successResponse(res, STATUS.SUCCESS, null, "Doctor deleted successfully");
    } else {
      return errorResponse(res, STATUS.NOT_FOUND, "Doctor not found");
    }
  } catch (error) {
    return errorResponse(res, STATUS.SERVER_ERROR, MESSAGES.SERVER_ERROR, error.message);
  }
};