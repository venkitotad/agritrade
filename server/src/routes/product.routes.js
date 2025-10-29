import express from "express";
import { addProduct, getProducts, updateProduct, deleteProduct } from "../controllers/product.controller.js";

const productRouter = express.Router();

productRouter.post("/", addProduct);
productRouter.get("/", getProducts);
productRouter.put("/:id",  updateProduct);
productRouter.delete("/:id",  deleteProduct);

export default productRouter;
