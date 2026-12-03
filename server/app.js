import express from "express";
import productRouter from "./routes/product.route.js";
import cors from "cors";

const app = express();

app.use(express.json());
app.use(cors());
app.use("/api/v1/products", productRouter);

app.get("/", (req, res) => {
  res.json("Hello from Server");
});
export default app;
