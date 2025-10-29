import pool from "../config/db.js";
import asyncHandler from "../utils/asyncHandler.js";
import AppError from "../utils/AppError.js";

// Add Product
export const addProduct = asyncHandler(async (req, res) => {
  const { name, category, price, quantity_available, description } = req.body;
  const farmerId = req.user.userId;

  if (!name || !category || !price || !quantity_available) {
    throw new AppError("All fields are required!", 400);
  }

  const [result] = await pool.query(
    `INSERT INTO products (farmer_id, name, category, price, quantity_available, description)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [farmerId, name, category, price, quantity_available, description]
  );

  res.status(201).json({
    success: true,
    message: "Product added successfully",
    productId: result.insertId
  });
});

// Get all products
export const getProducts = asyncHandler(async (req, res) => {
  const [rows] = await pool.query("SELECT * FROM products ORDER BY created_at DESC");
  res.status(200).json({ success: true, data: rows });
});

// Update Product
export const updateProduct = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { name, category, price, quantity_available, description } = req.body;

  const [result] = await pool.query(
    `UPDATE products SET name=?, category=?, price=?, quantity_available=?, description=? WHERE id=?`,
    [name, category, price, quantity_available, description, id]
  );

  if (result.affectedRows === 0) throw new AppError("Product not found", 404);

  res.status(200).json({ success: true, message: "Product updated successfully" });
});

// Delete Product
export const deleteProduct = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const [result] = await pool.query(`DELETE FROM products WHERE id=?`, [id]);
  if (result.affectedRows === 0) throw new AppError("Product not found", 404);

  res.status(200).json({ success: true, message: "Product deleted successfully" });
});
