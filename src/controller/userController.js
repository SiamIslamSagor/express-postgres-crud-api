import { createUserService, getAllUsersService, updateUserService, deleteUserService } from "../models/userModel.js";

// Standardize the response
const handleRespose = (res, statusCode, message, data = null) => {
  res.status(statusCode).json({
    statusCode,
    message,
    data,
  });
};

export const createUser = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    const user = await createUserService(name, email, password);
    handleRespose(res, 201, "User created successfully", user);
  } catch (error) {
    next(error);
  }
};

export const getAllUsers = async (req, res, next) => {
  try {
    const users = await getAllUsersService();
    if (users.length === 0) {
      return handleRespose(res, 404, "No users found");
    }
    handleRespose(res, 200, "Users fetched successfully", users);
  } catch (error) {
    next(error);
  }
};

export const getUserById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const user = await getUserByIdService(id);
    if (!user) {
      return handleRespose(res, 404, "User not found");
    }
    handleRespose(res, 200, "User fetched successfully", user);
  } catch (error) {
    next(error);
  }
};

export const updateUser = async (req, res, next) => {
  try {
    const { id } = req.params;
    console.log("id", id);
    const { name, email, password } = req.body;
    const user = await updateUserService(id, name, email, password);
    if (!user) {
      return handleRespose(res, 404, "User not found");
    }
    handleRespose(res, 200, "User updated successfully", user);
  } catch (error) {
    next(error);
  }
};

export const deleteUser = async (req, res, next) => {
  try {
    const { id } = req.params;
    const user = await deleteUserService(id);
    if (!user) {
      return handleRespose(res, 404, "User not found");
    }
    handleRespose(res, 200, "User deleted successfully");
  } catch (error) {
    next(error);
  }
};