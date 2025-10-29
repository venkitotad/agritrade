import pool from "../config/db.js";
import asyncHandler from "../utils/asyncHandler.js";
import bcrypt from "bcrypt";
import AppError from "../utils/AppError.js";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();
const JWT_SECRET = process.env.JWT_SECRET;

// ====================== SIGNUP ======================
export const signUp = asyncHandler(async (req, res) => {
  const { name, email, phone, password, role } = req.body;

  if (!name || !email || !phone || !password || !role) {
    throw new AppError("All fields are required!", 400);
  }

  // Check if user exists
  const [existingUser] = await pool.query(
    "SELECT * FROM users WHERE email = ?",
    [email]
  );

  if (existingUser.length > 0) {
    throw new AppError("You are already registered!", 400);
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(password, 10);

  // Insert new user
  const [result] = await pool.query(
    "INSERT INTO users (name, email, phone, password, role) VALUES (?, ?, ?, ?, ?)",
    [name, email.toLowerCase(), phone, hashedPassword, role]
  );

  const userId = result.insertId;

  res.status(201).json({
    success: true,
    message: "User registered successfully",
    data: { id: userId, name, email, phone, role },
  });
});

// ====================== SIGNIN ======================
export const signIn = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    throw new AppError("All fields are required!", 400);
  }

  const [rows] = await pool.query("SELECT * FROM users WHERE email = ?", [email]);

  if (rows.length === 0) {
    throw new AppError("User not found!", 404);
  }

  const user = rows[0];
  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    throw new AppError("Invalid email or password!", 400);
  }

  const token = jwt.sign({ userId: user.id, role: user.role }, JWT_SECRET, {
    expiresIn: "1h",
  });

  res.cookie("token", token, {
    httpOnly: true,
    sameSite: "strict",
    secure: false, 
  });

  res.status(200).json({
    success: true,
    message: "Logged in successfully",
    data: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      token,
    },
  });
});

// ====================== SIGNOUT ======================
export const signOut = asyncHandler(async (req, res) => {
  res.clearCookie("token").status(200).json({ message: "User logged out!" });
});
