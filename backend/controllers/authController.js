import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { User, toPublicUser } from "../models/userModel.js";

// Tạo JWT Token
function signToken(userId, roleId, roleName) {
  return jwt.sign(
    {
      id: userId,
      roleId,
      roleName,
    },
    process.env.JWT_SECRET || "wildsense_dev_secret_change_me",
    {
      expiresIn: process.env.JWT_EXPIRES_IN || "7d",
    },
  );
}

// =========================
// REGISTER
// =========================

export async function register(req, res) {
  try {
    const {
      username,
      email,
      password,
      first_name,
      last_name,
      avatar,
      phone,
      country,
    } = req.body;

    // Validate required fields
    if (!username || !email || !password) {
      return res.status(400).json({
        message: "username, email and password are required",
      });
    }

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return res.status(400).json({
        message: "Invalid email format",
      });
    }

    // Validate password
    if (password.length < 6) {
      return res.status(400).json({
        message: "Password must be at least 6 characters",
      });
    }

    // Check existing user
    const existing = await User.findByEmail(email);

    if (existing) {
      return res.status(409).json({
        message: "An account with this email already exists",
      });
    }

    // Hash password
    const passwordHash = await bcrypt.hash(password, 10);

    /*
       Không nhận role từ client

       Mặc định:
       role_id = 2
       User
    */

    const user = await User.create({
      username,
      email,
      passwordHash,

      first_name,
      last_name,

      avatar,
      phone,
      country,
    });

    const token = signToken(user.id, user.role_id, user.role_name);

    res.status(201).json({
      token,

      user: toPublicUser(user),
    });
  } catch (err) {
    console.error(err);

    res.status(500).json({
      message: "Registration failed",

      error: err.message,
    });
  }
}

// =========================
// LOGIN
// =========================

export async function login(req, res) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "email and password are required",
      });
    }

    // Find user + role
    const user = await User.findByEmail(email);

    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    // Compare password

    const match = await bcrypt.compare(password, user.password_hash);

    if (!match) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    // Update last login

    await User.updateLastLogin(user.id);

    // Create JWT

    const token = signToken(
      user.id,

      user.role_id,

      user.role_name,
    );

    res.json({
      token,

      user: toPublicUser(user),
    });
  } catch (err) {
    console.error(err);

    res.status(500).json({
      message: "Login failed",

      error: err.message,
    });
  }
}

// =========================
// CHANGE PASSWORD
// =========================

export async function changePassword(req, res) {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        message: "Current password and new password are required",
      });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({
        message: "New password must be at least 6 characters",
      });
    }

    const user = await User.findById(req.userId);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const match = await bcrypt.compare(currentPassword, user.password_hash);

    if (!match) {
      return res.status(401).json({
        message: "Current password is incorrect",
      });
    }

    const passwordHash = await bcrypt.hash(newPassword, 10);

    await User.updatePassword(req.userId, passwordHash);

    res.json({
      message: "Password changed successfully",
    });
  } catch (err) {
    console.error(err);

    res.status(500).json({
      message: "Failed to change password",
      error: err.message,
    });
  }
}

// =========================
// LOGOUT
// =========================

export async function logout(req, res) {
  try {
    res.json({
      message: "Logout successfully",
    });
  } catch (err) {
    console.error(err);

    res.status(500).json({
      message: "Logout failed",
      error: err.message,
    });
  }
}
