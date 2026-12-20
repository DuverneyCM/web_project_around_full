import dotenv from 'dotenv';
dotenv.config();

import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import router from "./routes/router.js";
import { errorHandler, notFoundHandler } from "./middleware/error-handler.js";
import { createUserTemplate, login } from "./controllers/users.js";

const app = express();
app.use(cors({ origin: "http://localhost:3000" }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.post("/signup", createUserTemplate);
app.post("/signin", login);
app.use((req, res, next) => { req.user = { _id: "6b16f78333f44619d4199f51" }; next(); });
app.use(router);
app.use(notFoundHandler);
app.use(errorHandler);

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

mongoose
  .connect("mongodb://127.0.0.1:27017/aroundb")
  .then(() => console.log("Conectado a MongoDB"))
  .catch((err) => console.error("Error de conexión", err));