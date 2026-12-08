import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import Product from "./src/models/Product.js";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (_req, res) => res.json({ message: "MERN E-Commerce API is running" }));
app.get("/api/products", async (_req, res) => {
  try { res.json(await Product.find().sort({ createdAt: -1 })); }
  catch { res.status(500).json({ message: "Could not load products" }); }
});
app.post("/api/products", async (req, res) => {
  try {
    const { name, price, description } = req.body;
    if (!name || Number(price) < 0 || price === undefined) {
      return res.status(400).json({ message: "Valid name and price are required" });
    }
    const product = await Product.create({ name, price: Number(price), description: description || "" });
    res.status(201).json(product);
  } catch { res.status(400).json({ message: "Invalid product data" }); }
});

const PORT = process.env.PORT || 5000;
mongoose.connect(process.env.MONGO_URI)
  .then(() => app.listen(PORT, () => console.log(`API running on ${PORT}`)))
  .catch(err => { console.error("MongoDB connection failed:", err.message); process.exit(1); });
