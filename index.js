import express from "express";
import session from "express-session";
import path from "path";
import { fileURLToPath } from "url";

import expressLayouts from "express-ejs-layouts";

import authRoutes from "./routes/authRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import cartRoutes from "./routes/cartRoutes.js";

const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));

// --------------------
// Middleware
// --------------------
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));
app.set("view engine", "ejs");

// Layout support
app.use(expressLayouts);
app.set("layout", "layout"); // default layout.ejs

app.use(session({
  secret: "secretkey",
  resave: false,
  saveUninitialized: true
}));

app.get("/", (req, res) => {
  res.redirect("/auth/login");
});

// --------------------
// Routes
// --------------------
app.use("/auth", authRoutes);
app.use("/", productRoutes);
app.use("/", cartRoutes);

// --------------------
// Start server
// --------------------
app.listen(4000, () => {
  console.log("✅ Server running on http://localhost:4000");
});