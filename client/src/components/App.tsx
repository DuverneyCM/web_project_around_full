import Header from './Header/Header'
import Main from './Main/Main'
import Footer from './Footer/Footer'
import Login from './Sign/Login'
import Register from './Sign/Register'
import { Routes, Route, useNavigate } from "react-router-dom";
import { ProtectedRoute, PublicRoute, UnknownRoute } from "./ProtectedRoute/ProtectedRoute";
import api from "../utils/api";
import { useAuth } from "../hooks/useAuth";

import { useCallback, useState } from 'react';
import type { SubmitEvent } from 'react';
import { CurrentUserProvider } from '../contexts/CurrentUserProvider';
import { CardsProvider } from '../contexts/CardsProvider';
import type { PopupConfig } from '../interfaces/ModalData.ts';
import SignPopup from './Sign/SignPopup/SignPopup';

function App() {
  const [popup, setPopup] = useState<PopupConfig | null>(null);

  const handleOpenPopup = useCallback((popup: PopupConfig) => { 
    setPopup(popup); 
  }, []);
  
  const navigate = useNavigate();
  const handleClosePopup = useCallback(() => {
    const wasRegistrationSuccessful = popup?.id === 'signup-success';
    setPopup(null); 
    if (wasRegistrationSuccessful) navigate('/signin');
  }, [popup, navigate]);

  const { login } = useAuth();
  async function handleLogin(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) return;
    const formData = new FormData(form);
    const email = String(formData.get('email') ?? '');
    const password = String(formData.get('password') ?? '');
    try {
      const { token, user } = await api.loginUser(email, password);
      login(token, user);
      navigate("/me");
      await api.getCurrentUser(token);
    } catch {
      handleOpenPopup({
        id: 'signin-error',
        contentClassName: 'popup__content_sign',
        children: <SignPopup isSuccess={false} />,
      });
    }
  }

  async function handleRegister(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) return;
    const formData = new FormData(form);
    const email = String(formData.get('email') ?? '');
    const password = String(formData.get('password') ?? '');
    try {
      await api.registerUser(email, password);
      handleOpenPopup({
        id: 'signup-success',
        contentClassName: 'popup__content_sign',
        children: <SignPopup isSuccess />,
      });
    } catch {
      handleOpenPopup({
        id: 'signup-error',
        contentClassName: 'popup__content_sign',
        children: <SignPopup isSuccess={false} />,
      });
    }
  }

  return (  
    <div className="page__content">
      <Header />
      <Routes>
        <Route element={<ProtectedRoute />}>
          <Route path="/me" element={
            <CurrentUserProvider onClosePopup={handleClosePopup}>
              <CardsProvider>
                <Main
                  handleOpenPopup={handleOpenPopup}
                  handleClosePopup={handleClosePopup}
                  popup={popup}
                />
              </CardsProvider>
            </CurrentUserProvider>
          } />
          <Route path="/" element={
            <CurrentUserProvider onClosePopup={handleClosePopup}>
              <CardsProvider>
                <Main
                  handleOpenPopup={handleOpenPopup}
                  handleClosePopup={handleClosePopup}
                  popup={popup}
                />
              </CardsProvider>
            </CurrentUserProvider>
          }/>
          <Route path="/:id" element={
            <CurrentUserProvider onClosePopup={handleClosePopup}>
              <CardsProvider>
                <Main handleOpenPopup={handleOpenPopup} handleClosePopup={handleClosePopup} popup={popup} />
              </CardsProvider>
            </CurrentUserProvider>
          } />
        </Route>
        <Route element={<PublicRoute />}>
          <Route path="/signin" element={
            <Login onLogin={handleLogin} handleClosePopup={handleClosePopup} popup={popup} />
          } />
          <Route path="/signup" element={
            <Register onRegister={handleRegister} handleClosePopup={handleClosePopup} popup={popup} />
          } />
          <Route path="*" element={<UnknownRoute />} />
        </Route>
      </Routes>
      <Footer />
    </div>
  )
}

export default App
