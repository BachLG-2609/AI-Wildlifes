import { User, toPublicUser } from "../models/userModel.js";

// =========================
// GET ALL USERS
// =========================

export async function getAllUsers(req, res) {
  try {
    const users = await User.findAll();

    res.json(users.map(toPublicUser));
  } catch (err) {
    console.error(err);

    res.status(500).json({
      message: "Failed to fetch users",
      error: err.message,
    });
  }
}

// =========================
// GET USER BY ID
// =========================

export async function getUserById(req, res) {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.json(toPublicUser(user));
  } catch (err) {
    console.error(err);

    res.status(500).json({
      message: "Failed to fetch user",
      error: err.message,
    });
  }
}

// =========================
// UPDATE USER ROLE
// =========================

export async function updateUserRole(req, res) {
  try {
    const { role_id } = req.body;

    if (!role_id) {
      return res.status(400).json({
        message: "role_id is required",
      });
    }

    const updated = await User.updateRole(req.params.id, role_id);

    if (!updated) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.json({
      message: "User role updated successfully",
      user: toPublicUser(updated),
    });
  } catch (err) {
    console.error(err);

    res.status(500).json({
      message: "Failed to update role",
      error: err.message,
    });
  }
}

// =========================
// DELETE USER
// =========================

export async function deleteUser(req, res) {
  try {
    const deleted = await User.deleteById(req.params.id);

    if (!deleted) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.json({
      message: "User deleted successfully",
    });
  } catch (err) {
    console.error(err);

    res.status(500).json({
      message: "Failed to delete user",
      error: err.message,
    });
  }
}
