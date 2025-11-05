import pool from "../config/db.js";
import asyncHandler from "../utils/asyncHandler.js";
import AppError from "../utils/AppError.js";

// ✅ Place Order
export const placeOrder = asyncHandler(async (req, res) => {
  const { product_id, customer_id, quantity } = req.body;

  if (!product_id || !customer_id || !quantity)
    throw new AppError("All fields are required", 400);

  // Get product details
  const [productRows] = await pool.query("SELECT * FROM products WHERE id = ?", [product_id]);
  if (productRows.length === 0) throw new AppError("Product not found", 404);

  const product = productRows[0];

  if (quantity > product.quantity_available)
    throw new AppError("Not enough quantity available", 400);

  const total_price = product.price * quantity;

  // Insert into orders table
  const [result] = await pool.query(
    `INSERT INTO orders (product_id, customer_id, farmer_id, quantity, total_price)
     VALUES (?, ?, ?, ?, ?)`,
    [product_id, customer_id, product.farmer_id, quantity, total_price]
  );

  // Reduce quantity from product table
  await pool.query(
    `UPDATE products SET quantity_available = quantity_available - ? WHERE id = ?`,
    [quantity, product_id]
  );

  res.status(201).json({
    success: true,
    message: "Order placed successfully",
    orderId: result.insertId,
  });
});

// ✅ Get Customer Orders
export const getCustomerOrders = asyncHandler(async (req, res) => {
  const { customer_id } = req.params;

  const [orders] = await pool.query(
    `SELECT o.*, p.name AS product_name, p.category, p.price 
     FROM orders o
     JOIN products p ON o.product_id = p.id
     WHERE o.customer_id = ? ORDER BY o.created_at DESC`,
    [customer_id]
  );

  res.status(200).json({ success: true, data: orders });
});
