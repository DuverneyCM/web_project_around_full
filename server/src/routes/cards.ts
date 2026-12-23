import { Router } from "express";
import { getAllCards, getMyCards, getCardsByUserId, createCard, deleteCard, likeCard, unlikeCard } from "../controllers/cards.js";

const cardsRouter = Router();

cardsRouter.get("/", getMyCards);
cardsRouter.get("/all", getAllCards);
cardsRouter.get("/user/:id", getCardsByUserId);
cardsRouter.post("/", createCard);
cardsRouter.put("/:id/likes", likeCard);
cardsRouter.delete("/:id/likes", unlikeCard);
cardsRouter.delete("/:id", deleteCard);


export { cardsRouter };