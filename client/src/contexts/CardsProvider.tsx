import { useCallback, useEffect, useMemo, useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import type { ReactNode } from "react";
import CardsContext from "./CardsContext";
import api from "../utils/api";
import type { CardData, CardFormValues } from "../interfaces/CardData";
import type { CardsContextType } from "../interfaces/CardsContextType";

type CardsProviderProps = {
  children: ReactNode;
};

export function CardsProvider({ children }: CardsProviderProps) {
  const [cards, setCards] = useState<CardData[]>([]);
  const { pathname } = useLocation();
  const { id } = useParams<{ id: string }>();

  useEffect(() => {
    const request = pathname === '/me'
      ? api.getMyCards()
      : ((pathname.startsWith('/user/') || pathname === `/${id}`) && id)
        ? api.getCardsByUserId(id)
        : api.getAllCards();
    request
      .then(setCards)
      .catch((error) => console.error(error));
  }, [pathname, id]);

  const handleAddPlaceSubmit = useCallback(async (data: CardFormValues) => {
      const newCard = await api.addCard(data);
      setCards((currentCards) => [newCard, ...currentCards]);
      return true;
  }, []);

  const handleCardLike = useCallback(async (card: CardData) => {
    try {
      const newCard = await api.toggleLikedCard(card._id, card.isLiked);
      setCards((currentCards) => currentCards.map((currentCard) =>
        currentCard._id === card._id ? newCard : currentCard,
      ));
    } catch (error) {
      console.error(error);
    }
  }, []);

  const handleCardDelete = useCallback(async (card: CardData) => {
    try {
      await api.removeCard(card._id);
      setCards((currentCards) => currentCards.filter(
        (currentCard) => currentCard._id !== card._id,
      ));
      return true;
    } catch (error) {
      console.error(error);
      return false;
    }
  }, []);

  const CardsContextValue = useMemo<CardsContextType>(() => ({
    cards,
    handleAddPlaceSubmit,
    handleCardLike,
    handleCardDelete,
  }), [cards, handleAddPlaceSubmit, handleCardLike, handleCardDelete]);

  return (
    <CardsContext.Provider value={CardsContextValue}>
      {children}
    </CardsContext.Provider>
  );
}
