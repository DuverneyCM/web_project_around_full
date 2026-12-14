import Header from './Header/Header'
import Main from './Main/Main'
import Footer from './Footer/Footer'
import Login from './Sign/Login'
import Register from './Sign/Register'
import { Routes, Route } from "react-router-dom";
import { ProtectedRoute, PublicRoute, UnknownRoute } from "./ProtectedRoute/ProtectedRoute";
import { loginUser, registerUser, getCurrentUser } from "../utils/auth";
import { AuthProvider } from '../contexts/AuthProvider.tsx';

import { useCallback, useEffect, useMemo, useState } from 'react';
import CurrentUserContext from '../contexts/CurrentUserContext';
import type { PopupConfig } from '../interfaces/ModalData.ts';
import type {UserData, ProfileFormValues, AvatarFormValues } from '../interfaces/UserData.ts';
import type {CardData, CardFormValues} from '../interfaces/CardData.ts';

import api from '../utils/api.ts';

function App() {
  const [currentUser, setCurrentUser] = useState<UserData | null>(null);
  const [cards, setCards] = useState<CardData[]>([]);
  const [popup, setPopup] = useState<PopupConfig | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const [userData, initialCards] = await Promise.all([
          api.getUserInfo(),
          api.getInitialCards()
        ]);
        setCurrentUser(userData);
        setCards(initialCards);
      } catch (error) {
        console.error(error);
      }
    })();
  }, []);

  const handleOpenPopup = useCallback((popup: PopupConfig) => { 
    setPopup(popup); 
  }, []);
  const handleClosePopup = useCallback(() => { 
    setPopup(null); 
  }, []);
  const handleCardLike = useCallback(async (card: CardData) => {
    const isLiked = card.isLiked;
    try {
      const newCard = await api.toggleLikedCard(card._id, isLiked);
      setCards((state) => state.map((c) => c._id === card._id ? newCard : c));
    } catch (error) {
      console.error(error);
    }
  }, []);
  const handleCardDelete = useCallback(async (card: CardData) => {
    try {
      await api.removeCard(card._id);
      setCards((state) => state.filter((c) => c._id !== card._id));
      handleClosePopup();
    } catch (error) {
      console.error(error);
    }
  }, [handleClosePopup]);
  const handleUpdateUser = useCallback(async (data: ProfileFormValues) => {
    try {
      const userData = await api.setUserInfo({name: data.title, about: data.description})
      setCurrentUser(userData);
      handleClosePopup();
    } catch (error) {
      console.error(error);
    }
  }, [handleClosePopup]);
  const handleUpdateAvatar = useCallback(async (data: AvatarFormValues) => {
    try {
      const avatar = await api.setAvatar(data)
      setCurrentUser(avatar);
      handleClosePopup();
    } catch (error) {
      console.error(error);
    }
  }, [handleClosePopup]);
  const handleAddPlaceSubmit = useCallback(async (data: CardFormValues) => {
    try {
      const newCard = await api.addCard(data)
      setCards((state) => [newCard, ...state]);
      handleClosePopup();
    } catch (error) {
      console.error(error);
    }
  }, [handleClosePopup]);

  const currentUserContextValue = useMemo(() => ({
    currentUser,
    handleUpdateUser,
    handleUpdateAvatar,
    handleAddPlaceSubmit,
  }), [currentUser, handleUpdateUser, handleUpdateAvatar, handleAddPlaceSubmit]);

  return (
    <AuthProvider getCurrentUser={getCurrentUser}>
      <CurrentUserContext.Provider value={currentUserContextValue}>
        <div className="page__content">
          <Header />
          <Routes>
            <Route element={<ProtectedRoute />}>
              <Route path="/" element={
                <Main
                  cards={cards}
                  handleOpenPopup={handleOpenPopup}
                  handleClosePopup={handleClosePopup}
                  popup={popup}
                  handleCardLike={handleCardLike}
                  handleCardDelete={handleCardDelete}
                />}></Route>
                <Route path="*" element={<UnknownRoute />} />
            </Route>
            <Route element={<PublicRoute />}>
              <Route path="/signin" element={<Login loginUser={loginUser}/>}></Route>
              <Route path="/signup" element={<Register registerUser={registerUser}/>}></Route>
              <Route path="*" element={<UnknownRoute />} />
            </Route>
          </Routes>
          <Footer />
        </div>
      </CurrentUserContext.Provider>
    </AuthProvider>
  )
}

export default App
