// routes/departmentRoutes.js
import express from "express";
import {
  createDepartment,
  getDepartments,
  getDepartmentById,
  updateDepartment,
  deleteDepartment,
} from "../controllers/departmentController.js";

const router = express.Router();

// @route   POST /api/departments
// @desc    Create new department
router.post("/", createDepartment);

// @route   GET /api/departments
// @desc    Get all departments
router.get("/", getDepartments);

// @route   GET /api/departments/:id
// @desc    Get single department
router.get("/:id", getDepartmentById);

// @route   PUT /api/departments/:id
// @desc    Update department
router.put("/:id", updateDepartment);

// @route   DELETE /api/departments/:id
// @desc    Delete department
router.delete("/:id", deleteDepartment);

export default router;