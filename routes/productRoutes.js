import express from "express";
import multer from "multer";
import path from "path";
import { fileURLToPath } from "url";

import {
  dashboardPage,
  addPage,
  addProduct,
  viewProducts,
  showProduct,
  deleteProduct
} from "../controllers/productController.js";

import { isAuthenticated } from "../middleware/authMiddleware.js";

const router = express.Router();
const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Multer storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, "../public/uploads")),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage });

// Routes
router.get("/dashboard", isAuthenticated, dashboardPage);
router.get("/add", isAuthenticated, addPage);
router.post("/add", isAuthenticated, upload.single("image"), addProduct);
router.get("/view", isAuthenticated, viewProducts);
router.get("/show/:id", isAuthenticated, showProduct);
router.get("/delete/:id", isAuthenticated, deleteProduct);

export default router;
