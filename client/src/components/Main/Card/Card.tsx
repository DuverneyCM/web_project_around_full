import type { CardData } from '../../../interfaces/CardData.ts';
import type { PopupConfig } from '../../../interfaces/ModalData.ts';
import { memo } from 'react';
import ImagePopup from '../Popup/ImagePopup/ImagePopup.tsx'

type CardProps = { 
  card: CardData, 
  onImageClick: (popup: PopupConfig) => void;
  handleCardLike: (card: CardData) => Promise<void>;
  onDeleteButtonClick?: (card: CardData) => void;
};

function Card(props: CardProps):React.JSX.Element {
  const { name, link } = props.card;
  const onDeleteButtonClick = props.onDeleteButtonClick;

  const imageComponent:PopupConfig = {
    id: 'preview-image', 
    contentClassName: 'popup__content_content_image',
    children: <ImagePopup card={props.card}/>
  };

  const cardLikeButtonClassName = `card__like-button ${
    props.card.isLiked ? "card__like-button_is-active" : ""
  }`;

  return (
    <li className="card">
      <img className="card__image" src={link} alt={name} 
        onClick={() => props.onImageClick(imageComponent)} />
        
      {onDeleteButtonClick && <button
        aria-label="Eliminar tarjeta"
        className="card__delete-button"
        type="button"
        onClick={() => onDeleteButtonClick(props.card)}
      ></button>}
      <div className="card__description">
        <h2 className="card__title">{name}</h2>
        <button
          aria-label="Botón Me gusta"
          className={cardLikeButtonClassName}
          type="button"
          onClick={() => props.handleCardLike(props.card)}
        ></button>
      </div>
    </li>
  )
}

export default memo(Card)
