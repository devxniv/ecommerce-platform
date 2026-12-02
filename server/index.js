import dotenv from "dotenv/config";
import express from "express";
import { connectDb } from "./configs/db.js";

const app = express();
app.use(express.json());
app.get("/", (req, res) => {
  res.json("Hello from Server");
});

const PORT = process.env.PORT;

app.listen(PORT, () => {
  console.log(`server started on http://localhost:${PORT}`);
  connectDb();
});
