import Popup from './Popup/Popup';
import EditProfile from './Popup/EditProfile/EditProfile.tsx'
import EditAvatar from './Popup/EditAvatar/EditAvatar.tsx'
import NewCard from './Popup/NewCard/NewCard.tsx'
import RemoveCard from './Popup/RemoveCard/RemoveCard.tsx'
import Card from './Card/Card.tsx';
import type { PopupConfig } from '../../interfaces/ModalData.ts';
import type { CardData } from '../../interfaces/CardData.ts';
import { useCallback, useContext } from 'react';
import { useLocation } from 'react-router-dom';
import CurrentUserContext from '../../contexts/CurrentUserContext';
import CardsContext from '../../contexts/CardsContext';

type MainProps = {
  handleOpenPopup: (popup: PopupConfig) => void;
  handleClosePopup: () => void;
  popup: PopupConfig | null;
};

function Main({ handleOpenPopup, handleClosePopup, popup }: MainProps) {
  const { pathname } = useLocation();
  const canManageOwnContent = pathname === '/me';
  const { currentUser } = useContext(CurrentUserContext);
  const { cards, handleCardLike, handleCardDelete } = useContext(CardsContext);

  const formEditProfileInfo: PopupConfig = { 
    id: 'update-userInfo',
    title: 'Editar Perfil',
    children: <EditProfile />
  };
  const formUpdateAvatar: PopupConfig = { 
    id: 'update-avatar',
    title: 'Cambiar foto de perfil',
    children: <EditAvatar />
  };
  const formAddNewCard: PopupConfig = { 
    id: 'add-cards',
    title: 'Nuevo lugar',
    children: <NewCard onSuccess={handleClosePopup} />
  };

  const handleDeleteCardRequest = useCallback((card: CardData) => {
    handleOpenPopup({
      id: 'confirmation-popup',
      title: '¿Estás seguro?',
      children: (
        <RemoveCard onConfirm={async () => {
          if (await handleCardDelete(card)) {
            handleClosePopup();
          }
        }} />
      ),
    });
  }, [handleCardDelete, handleOpenPopup, handleClosePopup]);

  return (
    <main className="content">
      <section className="profile page__section">
        <div className={`profile__image-container ${canManageOwnContent ? 'profile__image-container_editable' : ''}`}>
          <img
            className="profile__image"
            src={currentUser?.avatar}
            alt={currentUser?.name}
            onClick={canManageOwnContent ? () => handleOpenPopup(formUpdateAvatar) : undefined}
          />
        </div>
        <div className="profile__info">
          <h1 className="profile__title">{currentUser?.name}</h1>
          {canManageOwnContent && <button
            aria-label="Editar perfil"
            className="profile__edit-button"
            type="button"
            onClick={() => handleOpenPopup(formEditProfileInfo)}
          ></button>}
          <p className="profile__description">{currentUser?.about}</p>
        </div>
        {canManageOwnContent && <button
          aria-label="Agregar tarjeta"
          className="profile__add-button"
          type="button"
          onClick={() => handleOpenPopup(formAddNewCard)}
        ></button>}
      </section>
      <section className="cards page__section">
        <ul className="cards__list">
          {cards.map((card) => (
            <Card 
              key={card._id} 
              card={card} 
              onImageClick={handleOpenPopup}
              handleCardLike={handleCardLike}
              onDeleteButtonClick={canManageOwnContent ? handleDeleteCardRequest : undefined}
            />
          ))}
        </ul>
      </section>
      {popup && (
        <Popup 
          id={popup.id}
          onClose={handleClosePopup} 
          title={popup.title}
          isOpen={popup !== null}
          contentClassName={popup.contentClassName}
        >
          {popup.children}
        </Popup>
      )}
    </main>
  )
}

export default Main
