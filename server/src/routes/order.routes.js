import express from "express";
import { placeOrder, getCustomerOrders } from "../controllers/order.controller.js";

const router = express.Router();

router.post("/", placeOrder);
router.get("/:customer_id", getCustomerOrders);

export default router;
