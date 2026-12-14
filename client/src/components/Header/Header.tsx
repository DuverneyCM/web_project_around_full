import { memo, useState } from 'react';
import logo from '../../images/logo.svg';
import menuIcon from '../../images/menu-icon.svg';
import closeIcon from '../../images/close.svg';
import { NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

function getNavLinkClass({ isActive }: { isActive: boolean }) {
  return isActive
    ? 'header__nav-link header__nav-link_active'
    : 'header__nav-link';
}

function Header() { 
  const { logout, currentUser, isAuthenticated } = useAuth();
  const { pathname } = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function handleLogout() {
    logout();
    setIsMenuOpen(false);
  }

  return (
    <header className={`header page__section${isMenuOpen ? ' header_menu-open' : ''}`}>
      {isAuthenticated && isMenuOpen && (
        <nav className="header__menu-panel" aria-label="Menú de cuenta">
          <p className="header__text">{currentUser?.email}</p>
          <NavLink onClick={handleLogout} to="/signin" className={getNavLinkClass}>
            Cerrar sesión
          </NavLink>
        </nav>
      )}
      <div className="header__bar">
        <img
          alt="Logotipo Around The U.S."
          className="logo header__logo"
          src={logo}
        />
        {isAuthenticated ? (
          <>
            <nav className="header__nav header__nav_desktop" aria-label="Cuenta">
              <p className="header__text">{currentUser?.email}</p>
              <NavLink onClick={handleLogout} to="/signin" className={getNavLinkClass}>
                Cerrar sesión
              </NavLink>
            </nav>
            <button
              className="header__menu-toggle"
              type="button"
              aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={isMenuOpen}
              onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
            >
              <img src={isMenuOpen ? closeIcon : menuIcon} alt="" />
            </button>
          </>
        ) : (
          <nav className="header__nav header__nav_public" aria-label="Autenticación">
            {pathname === "/signup" && (
              <NavLink to="/signin" className={getNavLinkClass}>Iniciar sesión</NavLink>
            )}
            {pathname === "/signin" && (
              <NavLink to="/signup" className={getNavLinkClass}>Registrate</NavLink>
            )}
          </nav>
        )}
      </div>
    </header>
  );
}

export default memo(Header)
