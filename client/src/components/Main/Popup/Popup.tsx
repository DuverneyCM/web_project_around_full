type PopupProps = {
  id?: string;
  title?: string;
  children: React.ReactNode;
  onClose: () => void;
  isOpen: boolean;
  contentClassName?: string;
};

export default function Popup(props: PopupProps): React.JSX.Element {
  const {id, title, children, onClose, isOpen, contentClassName} = props;
  return (
    <div id={id} className={`popup ${isOpen ? 'popup_is-opened' : ''}`}>
      <div className={`popup__content ${contentClassName ?? ''}`}>
        <button
          aria-label="Cerrar ventana emergente"
          className="popup__close"
          type="button"
          onClick={onClose}
        ></button>
        {title && <h3 className='popup__title'>{title}</h3>}
        {children}
      </div>
    </div>
  )
}
