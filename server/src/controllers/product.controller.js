import pool from "../config/db.js";
import asyncHandler from "../utils/asyncHandler.js";
import AppError from "../utils/AppError.js";

// ✅ ADD PRODUCT (no auth, uses body.farmer_id)
export const addProduct = asyncHandler(async (req, res) => {
  const { farmer_id, name, category, price, quantity_available, description } = req.body;

  if (!farmer_id || !name || !category || !price || !quantity_available) {
    throw new AppError("All fields are required!", 400);
  }

  const [result] = await pool.query(
    `INSERT INTO products (farmer_id, name, category, price, quantity_available, description)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [farmer_id, name, category, price, quantity_available, description]
  );

  res.status(201).json({
    success: true,
    message: "✅ Product added successfully",
    productId: result.insertId,
  });
});

// ✅ GET ALL PRODUCTS
export const getProducts = asyncHandler(async (req, res) => {
  const [rows] = await pool.query("SELECT * FROM products ORDER BY created_at DESC");
  res.status(200).json({ success: true, data: rows });
});

// ✅ UPDATE PRODUCT
export const updateProduct = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { name, category, price, quantity_available, description } = req.body;

  const [result] = await pool.query(
    `UPDATE products 
     SET name=?, category=?, price=?, quantity_available=?, description=? 
     WHERE id=?`,
    [name, category, price, quantity_available, description, id]
  );

  if (result.affectedRows === 0) throw new AppError("Product not found", 404);

  res.status(200).json({ success: true, message: "✅ Product updated successfully" });
});

// ✅ DELETE PRODUCT
export const deleteProduct = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const [result] = await pool.query("DELETE FROM products WHERE id=?", [id]);
  if (result.affectedRows === 0) throw new AppError("Product not found", 404);

  res.status(200).json({ success: true, message: "🗑️ Product deleted successfully" });
});
