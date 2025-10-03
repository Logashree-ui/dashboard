import express from "express";
import { cartPage, addToCart, deleteCartItem } from "../controllers/cartController.js";
import { isAuthenticated } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/cart", isAuthenticated, cartPage);
router.post("/cart/add", isAuthenticated, addToCart);
router.get("/cart/delete/:id", isAuthenticated, deleteCartItem);

export default router;
