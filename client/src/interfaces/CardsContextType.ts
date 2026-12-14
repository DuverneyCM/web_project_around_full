import type { CardData, CardFormValues } from "../interfaces/CardData";

export interface CardsContextType {
  cards: CardData[];
  handleAddPlaceSubmit: (data: CardFormValues) => Promise<boolean>;
  handleCardLike: (card: CardData) => Promise<void>;
  handleCardDelete: (card: CardData) => Promise<boolean>;
}