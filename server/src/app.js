import express from 'express';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import pool from './config/db.js';
import errorMiddleware from './middleware/errorMiddleware.js';
import authRouter from './routes/auth.routes.js';
import productRouter from './routes/product.routes.js'
import testRouter from './routes/test.js';
import orderRoutes from "./routes/order.routes.js";


const app = express();

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
}));

app.use(morgan('dev'));
app.use(express.json());
app.use(cookieParser());

// Basic route
app.get("/", (req, res) => {
  res.send("helo");
});

// ✅ MySQL Test Route
app.get("/api/test-db", async (req, res) => {
  try {
    // wrap alias in backticks to avoid reserved word error
    const [rows] = await pool.query("SELECT NOW() AS `current_time`");
    res.json({
      message: "Database connected!",
      time: rows[0].current_time,
    });
  } catch (error) {
    console.error("❌ MySQL Test Error:", error);
    res.status(500).json({ message: "Database connection failed", error: error.message });
  }
});

// Routers
app.use('/api/auth', authRouter);
app.use('/api/test', testRouter);
app.use('/api/products', productRouter);
app.use("/api/orders", orderRoutes);

// Error Middleware

app.use(errorMiddleware);

export default app;
