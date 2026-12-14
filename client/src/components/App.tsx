import Header from './Header/Header'
import Main from './Main/Main'
import Footer from './Footer/Footer'
import Login from './Sign/Login'
import Register from './Sign/Register'
import { Routes, Route } from "react-router-dom";
import { ProtectedRoute, PublicRoute, UnknownRoute } from "./ProtectedRoute/ProtectedRoute";
import { loginUser, registerUser, getCurrentUser } from "../utils/auth";
import { AuthProvider } from '../contexts/AuthProvider.tsx';

import { useCallback, useState } from 'react';
import { CurrentUserProvider } from '../contexts/CurrentUserProvider';
import { CardsProvider } from '../contexts/CardsProvider';
import type { PopupConfig } from '../interfaces/ModalData.ts';

function App() {
  const [popup, setPopup] = useState<PopupConfig | null>(null);

  const handleOpenPopup = useCallback((popup: PopupConfig) => { 
    setPopup(popup); 
  }, []);
  const handleClosePopup = useCallback(() => { 
    setPopup(null); 
  }, []);
  return (
    <AuthProvider getCurrentUser={getCurrentUser}>
      <CurrentUserProvider onClosePopup={handleClosePopup}>
        <CardsProvider>
          <div className="page__content">
            <Header />
            <Routes>
            <Route element={<ProtectedRoute />}>
              <Route path="/" element={
                <Main
                  handleOpenPopup={handleOpenPopup}
                  handleClosePopup={handleClosePopup}
                  popup={popup}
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
        </CardsProvider>
      </CurrentUserProvider>
    </AuthProvider>
  )
}

export default App
