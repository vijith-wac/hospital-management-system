// controllers/departmentController.js
import Department from "../models/Department.js";
import { errorResponse, successResponse } from "../constants/response.js";
import { STATUS } from "../constants/httpStatus.js";
import { MESSAGES } from "../constants/messages.js";

// @desc    Create new department
// @route   POST /api/departments
// @access  Admin
export const createDepartment = async (req, res) => {
  try {
    const { name, description } = req.body;

    // Check if department already exists
    const existingDepartment = await Department.findOne({ name });
    if (existingDepartment) {
      return errorResponse(res, STATUS.BAD_REQUEST, "Department already exists");
    }

    // Create department
    const department = await Department.create({
      name,
      description,
    });

    return successResponse(
      res,
      STATUS.CREATED,
      {
        _id: department._id,
        name: department.name,
        description: department.description,
      },
      "Department created successfully"
    );
  } catch (error) {
    return errorResponse(res, STATUS.SERVER_ERROR, MESSAGES.SERVER_ERROR, error.message);
  }
};

// @desc    Get all departments
// @route   GET /api/departments
// @access  Public
export const getDepartments = async (req, res) => {  
  try {
    const departments = await Department.find({});
    return successResponse(res, STATUS.SUCCESS, departments, "Departments fetched successfully");
  } catch (error) {
    return errorResponse(res, STATUS.SERVER_ERROR, MESSAGES.SERVER_ERROR, error.message);
  }
};

// @desc    Get department by ID
// @route   GET /api/departments/:id
// @access  Public
export const getDepartmentById = async (req, res) => {
  try {
    const department = await Department.findById(req.params.id);

    if (department) {
      return successResponse(res, STATUS.SUCCESS, department, "Department fetched successfully");
    } else {
      return errorResponse(res, STATUS.NOT_FOUND, "Department not found");
    }
  } catch (error) {
    return errorResponse(res, STATUS.SERVER_ERROR, MESSAGES.SERVER_ERROR, error.message);
  }
};

// @desc    Update department
// @route   PUT /api/departments/:id
// @access  Admin
export const updateDepartment = async (req, res) => {
  try {
    const { name, description } = req.body;
    const department = await Department.findById(req.params.id);

    if (department) {
      // Check if name is being changed and if it already exists
      if (name && name !== department.name) {
        const existingDepartment = await Department.findOne({ name });
        if (existingDepartment && existingDepartment._id.toString() !== req.params.id) {
          return errorResponse(res, STATUS.BAD_REQUEST, "Department name already exists");
        }
      }

      department.name = name || department.name;
      department.description = description || department.description;

      const updatedDepartment = await department.save();
      return successResponse(res, STATUS.OK, updatedDepartment, "Department updated successfully");
    } else {
      return errorResponse(res, STATUS.NOT_FOUND, "Department not found");
    }
  } catch (error) {
    return errorResponse(res, STATUS.SERVER_ERROR, MESSAGES.SERVER_ERROR, error.message);
  }
};

// @desc    Delete department
// @route   DELETE /api/departments/:id
// @access  Admin
export const deleteDepartment = async (req, res) => {
  try {
    const department = await Department.findById(req.params.id);

    if (department) {
      await department.deleteOne();
      return successResponse(res, STATUS.SUCCESS, null, "Department deleted successfully");
    } else {
      return errorResponse(res, STATUS.NOT_FOUND, "Department not found");
    }
  } catch (error) {
    return errorResponse(res, STATUS.SERVER_ERROR, MESSAGES.SERVER_ERROR, error.message);
  }
};