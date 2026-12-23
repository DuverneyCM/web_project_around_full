import dotenv from 'dotenv';
dotenv.config();

import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import router from "./routes/router.js";
import { errorHandler, notFoundHandler } from "./middleware/error-handler.js";
import { createUserTemplate, login } from "./controllers/users.js";
import { loginLimiter, registerLimiter } from './middleware/limiter.js';

const app = express();
app.set('trust proxy', 1);
const PORT = process.env.PORT || 3000;

const allowedOrigins = (process.env.CLIENT_ORIGIN || 'http://localhost:3000')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);
app.use(cors({ origin: allowedOrigins }));
app.use(express.json());
app.get('/health', (_req, res) => {
  res.status(200).json({
    success: true,
    data: { status: 'ok' },
    error: null,
  });
});
app.use(express.urlencoded({ extended: true }));
app.post("/signup", registerLimiter, createUserTemplate);
app.post("/signin", loginLimiter, login);
app.use(router);
app.use(notFoundHandler);
app.use(errorHandler);


mongoose
  .connect(process.env.MONGO_URI!, { maxPoolSize: 10 })
  .then(() => {
    console.log("Conectado a MongoDB")
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Error de conexión", err)
    process.exit(1);
  });
