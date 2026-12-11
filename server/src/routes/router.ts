import { Router } from "express";
import { cardsRouter } from "./cards.js";
import { usersRouter } from "./users.js";

const router = Router();

router.use("/cards", cardsRouter);
router.use("/users", usersRouter);

router.use((req, res) => {
  res.status(404).json(
    { message: "Recurso solicitado no encontrado" }
  );
});

export default router;