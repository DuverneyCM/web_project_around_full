import { createContext } from "react";
import type { CardsContextType } from "../interfaces/CardsContextType";

const CardsContext = createContext<CardsContextType>({} as CardsContextType);

export default CardsContext;
