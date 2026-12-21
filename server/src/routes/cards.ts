import { Router } from "express";
import { getMyCards, createCard, deleteCard, likeCard, unlikeCard } from "../controllers/cards.js";

const cardsRouter = Router();

cardsRouter.get("/", getMyCards);
cardsRouter.post("/", createCard);
cardsRouter.put("/:id/likes", likeCard);
cardsRouter.delete("/:id/likes", unlikeCard);
cardsRouter.delete("/:id", deleteCard);


export { cardsRouter };