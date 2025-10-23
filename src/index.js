import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import pool from "./config/db.js";

import createUserTable from "./data/createUserTable.js";
import errorHandler from "./middlewares/errorHandler.js";
import userRoutes from "./routes/userRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(cors());

// Routes
app.use("/api", userRoutes);

// Error handling middleware
app.use(errorHandler);

// Test database connection
app.get("/", async (req, res) => {
  const result = await pool.query("SELECT current_database()");
  res.send("The database name is: " + result.rows[0].current_database);
});

// Server running
app.listen(PORT, async () => {
  console.log(`Server is running on port ${PORT}`);
  // Create user table AFTER SERVER START
  await createUserTable();
});
