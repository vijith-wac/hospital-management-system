// controllers/appointmentController.js
import Appointment from "../models/Appointment.js";
import { errorResponse, successResponse } from "../constants/response.js";
import { STATUS } from "../constants/httpStatus.js";
import { MESSAGES } from "../constants/messages.js";

// @desc    Create new appointment
// @route   POST /api/appointments
// @access  Private
export const createAppointment = async (req, res) => {
  try {
    const { appointment_id, patient_id, doctor_id, appointment_date, description, status } = req.body;

    // Check if appointment already exists
    const existingAppointment = await Appointment.findOne({ appointment_id });
    if (existingAppointment) {
      return errorResponse(res, STATUS.BAD_REQUEST, "Appointment already exists");
    }

    // Create appointment
    const appointment = await Appointment.create({
      appointment_id,
      patient_id,
      doctor_id,
      appointment_date,
      description,
      status: status || "scheduled",
    });

    return successResponse(
      res,
      STATUS.CREATED,
      {
        _id: appointment._id,
        appointment_id: appointment.appointment_id,
        patient_id: appointment.patient_id,
        doctor_id: appointment.doctor_id,
        appointment_date: appointment.appointment_date,
        description: appointment.description,
        status: appointment.status,
      },
      "Appointment created successfully"
    );
  } catch (error) {
    return errorResponse(res, STATUS.SERVER_ERROR, MESSAGES.SERVER_ERROR, error.message);
  }
};

// @desc    Get all appointments
// @route   GET /api/appointments
// @access  Private
export const getAppointments = async (req, res) => {  
  try {
    const appointments = await Appointment.find({}).populate("patient_id").populate("doctor_id");
    return successResponse(res, STATUS.SUCCESS, appointments, "Appointments fetched successfully");
  } catch (error) {
    return errorResponse(res, STATUS.SERVER_ERROR, MESSAGES.SERVER_ERROR, error.message);
  }
};

// @desc    Get appointment by ID
// @route   GET /api/appointments/:id
// @access  Private
export const getAppointmentById = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id).populate("patient_id").populate("doctor_id");

    if (appointment) {
      return successResponse(res, STATUS.SUCCESS, appointment, "Appointment fetched successfully");
    } else {
      return errorResponse(res, STATUS.NOT_FOUND, "Appointment not found");
    }
  } catch (error) {
    return errorResponse(res, STATUS.SERVER_ERROR, MESSAGES.SERVER_ERROR, error.message);
  }
};

// @desc    Update appointment
// @route   PUT /api/appointments/:id
// @access  Private
export const updateAppointment = async (req, res) => {
  try {
    const { appointment_id, patient_id, doctor_id, appointment_date, description, status } = req.body;
    const appointment = await Appointment.findById(req.params.id);

    if (appointment) {
      // Check if appointment_id is being changed and if it already exists
      if (appointment_id && appointment_id !== appointment.appointment_id) {
        const existingAppointment = await Appointment.findOne({ appointment_id });
        if (existingAppointment && existingAppointment._id.toString() !== req.params.id) {
          return errorResponse(res, STATUS.BAD_REQUEST, "Appointment ID already exists");
        }
      }

      appointment.appointment_id = appointment_id || appointment.appointment_id;
      appointment.patient_id = patient_id || appointment.patient_id;
      appointment.doctor_id = doctor_id || appointment.doctor_id;
      appointment.appointment_date = appointment_date || appointment.appointment_date;
      appointment.description = description || appointment.description;
      appointment.status = status || appointment.status;

      const updatedAppointment = await appointment.save();
      return successResponse(res, STATUS.OK, updatedAppointment, "Appointment updated successfully");
    } else {
      return errorResponse(res, STATUS.NOT_FOUND, "Appointment not found");
    }
  } catch (error) {
    return errorResponse(res, STATUS.SERVER_ERROR, MESSAGES.SERVER_ERROR, error.message);
  }
};

// @desc    Delete appointment
// @route   DELETE /api/appointments/:id
// @access  Private
export const deleteAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);

    if (appointment) {
      await appointment.deleteOne();
      return successResponse(res, STATUS.SUCCESS, null, "Appointment deleted successfully");
    } else {
      return errorResponse(res, STATUS.NOT_FOUND, "Appointment not found");
    }
  } catch (error) {
    return errorResponse(res, STATUS.SERVER_ERROR, MESSAGES.SERVER_ERROR, error.message);
  }
};