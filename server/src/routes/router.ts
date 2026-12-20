import { Router } from "express";
import { cardsRouter } from "./cards.js";
import { usersRouter } from "./users.js";
import { auth } from '../middleware/auth.js';

const router = Router();

router.use("/cards", auth, cardsRouter);
router.use("/users", auth, usersRouter);

router.use((req, res) => {
  res.status(404).json(
    { message: "Recurso solicitado no encontrado" }
  );
});

export default router;