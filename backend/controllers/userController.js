// controllers/userController.js
import User from "../models/User.js";
import bcrypt from "bcryptjs";
import generateToken from "../utils/generateToken.js";
import { errorResponse, successResponse } from "../constants/response.js";
import { STATUS } from "../constants/httpStatus.js";
import { MESSAGES } from "../constants/messages.js";

// @desc    Register new user
// @route   POST /api/users/register
// @access  Public
export const registerUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    
    // check if email exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
     
      return errorResponse(res, STATUS.BAD_REQUEST, MESSAGES.EMAIL_EXISTS);
    }

    // hash password here
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // create user
    const user = await User.create({
      name,
      email,
      password: hashedPassword, // save hashed password
      role: role || "admin", // default role
    });

   
    
    return successResponse(
      res,
      STATUS.CREATED,
      {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
      MESSAGES.USER_REGISTERED
    );
  } catch (error) {
    return errorResponse(res, STATUS.SERVER_ERROR, MESSAGES.SERVER_ERROR, error.message);
  }
};

// @desc    Login user
// @route   POST /api/users/login
// @access  Public
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user
    const user = await User.findOne({ email });
    if (!user) {
      return errorResponse(res, STATUS.UNAUTHORIZED, MESSAGES.INVALID_CREDENTIALS);
    }

    // Check password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return errorResponse(res, STATUS.UNAUTHORIZED, MESSAGES.INVALID_CREDENTIALS);
    }

    // Use utility to generate token
    const token = generateToken(user._id, user.role);

    return successResponse(
      res,
      STATUS.OK,
      {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token,
      },
      MESSAGES.LOGIN_SUCCESS
    );
  } catch (error) {
    return errorResponse(res, STATUS.SERVER_ERROR, MESSAGES.SERVER_ERROR);
  }
};

// @desc    Get all users
// @route   GET /api/users
// @access  Admin
export const getUsers = async (req, res) => {  
  try {
    const users = await User.find({});
    return successResponse(res, STATUS.SUCCESS, users, MESSAGES.USERS_FETCHED);
  } catch (error) {
    return errorResponse(res, STATUS.SERVER_ERROR, MESSAGES.SERVER_ERROR, error.message);
  }
};

// @desc    Get user by ID
// @route   GET /api/users/:id
// @access  Admin/User
export const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (user) {
      return successResponse(res, STATUS.SUCCESS, user, MESSAGES.USER_FETCHED);
    } else {
      return errorResponse(res,  STATUS.NOT_FOUND, MESSAGES.USER_NOT_FOUND);
    }
  } catch (error) {
    return errorResponse(res, STATUS.SERVER_ERROR, MESSAGES.SERVER_ERROR, error.message);
  }
};

// @desc    Update user
// @route   PUT /api/users/:id
// @access  Admin/User
export const updateUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    const user = await User.findById(req.params.id);

    if (user) {
      user.name = name || user.name;
      user.email = email || user.email;
      user.password = password || user.password; // TODO: hash if changed
      user.role = role || user.role;

      const updatedUser = await user.save();
      return successResponse(res, STATUS.OK, updatedUser, MESSAGES.USER_UPDATED);
    } else {
      return errorResponse(res, STATUS.NOT_FOUND, MESSAGES.USER_NOT_FOUND);
    }
  } catch (error) {
    return errorResponse(res, STATUS.SERVER_ERROR, MESSAGES.SERVER_ERROR, error.message);
  }
};

// @desc    Delete user
// @route   DELETE /api/users/:id
// @access  Admin
export const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (user) {
      await user.deleteOne();
      return successResponse(res, STATUS.SUCCESS, null, MESSAGES.USER_DELETED);
    } else {
      return errorResponse(res, STATUS.NOT_FOUND, MESSAGES.USER_NOT_FOUND);
    }
  } catch (error) {
    return errorResponse(res, STATUS.SERVER_ERROR, MESSAGES.SERVER_ERROR, error.message);
  }
};