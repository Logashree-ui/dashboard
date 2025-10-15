import express from "express";
import session from "express-session";
import createFileStore from 'session-file-store';
import MySQLStoreImport from "express-mysql-session";

import path from "path";
import { fileURLToPath } from "url";


import expressLayouts from "express-ejs-layouts";

import authRoutes from "./routes/authRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import cartRoutes from "./routes/cartRoutes.js";
import userRoutes from "./routes/userRoutes.js";

const FileStore = createFileStore(session);

const MySQLStore = MySQLStoreImport(session);



const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));


const options = {
     host:"localhost",
     port:3306,
     user:"admin",
     password:"admin",
     database:"mydb"
};

const sessionStore = new MySQLStore(options);


app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));
app.set("view engine", "ejs");


app.use(expressLayouts);
app.set("layout", "layout"); 

app.use(session({
  store: new FileStore({ }),
  key: 'session_cookie_name',
  secret: 'session_cookie_secret',
  store: sessionStore,
  resave: false,
  saveUninitialized: false
}));

app.get("/", (req, res) => {
  if (req.session.user) {
    return res.redirect("/dashboard");
  }
  res.redirect("/auth/login");
});

// Routes
app.use("/auth", authRoutes);
app.use("/", productRoutes);
app.use("/", cartRoutes);
app.use("/api/users",userRoutes);

// Start server

app.listen(4000, () => {
  console.log("✅ Server running on http://localhost:4000");
});