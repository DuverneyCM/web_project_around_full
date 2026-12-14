import { memo } from 'react';
import logo from '../../images/logo.svg';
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

  return (
  <header className="header page__section">
    <img
      alt="Logotipo Around The U.S."
      className="logo header__logo"
      src={logo}
    />
    <nav className="header__nav">
      {isAuthenticated ? (
        <>
          <p className="header__text">{currentUser?.email}</p>
          <NavLink onClick={logout} to="/signin" className={getNavLinkClass}>Cerrar sesión</NavLink>
        </>
      ) :  (
        <>
          {pathname === "/signup" && (
            <NavLink to="/signin" className={getNavLinkClass}>Iniciar sesión</NavLink>
          )}
          {pathname === "/signin" && (
            <NavLink to="/signup" className={getNavLinkClass}>Registrate</NavLink>
          )}
        </>
      )}
    </nav>
  </header>
)}

export default memo(Header)
