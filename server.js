import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import contactRoutes from "./routes/contactRoutes.js";

dotenv.config();

const app = express();

/* 🔴 THIS WAS MISSING */
app.use(express.json());        // <-- REQUIRED
app.use(express.urlencoded({ extended: true }));

app.use(cors({ origin: "https://agency-frontend-taupe.vercel.app" }));

app.use("/api/contact", contactRoutes);

mongoose.connect(process.env.DB_CONNECTION_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error("MongoDB error:", err));

app.listen(process.env.SERVER_PORT, () => {
  console.log(`Server running on port ${process.env.SERVER_PORT}`);
});
