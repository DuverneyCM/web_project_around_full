import useFormValidation from "../../hooks/useFormValidation";
import { Link } from "react-router-dom";
import type { SubmitEventHandler } from "react";
import Popup from "../Main/Popup/Popup";
import type { PopupConfig } from "../../interfaces/ModalData";

type LoginProps = {
  onLogin: SubmitEventHandler<HTMLFormElement>;
  handleClosePopup: () => void;
  popup: PopupConfig | null;
}

export default function Login({ onLogin, handleClosePopup, popup }: LoginProps) {
  const { values, errors, isValid, handleInputChange } = useFormValidation();

  return (
    <>
    <form className="form" onSubmit={onLogin} noValidate>
      <h1 className="form__title">Iniciar sesión</h1>
      <div className="form__input-container">
        <label className="form__label" htmlFor="loginEmail">
          <input
            id="loginEmail"
            name="email"
            type="email"
            placeholder="Correo Electrónico"
            required
            className="form__input"
            value={values.email ?? ""}
            onChange={handleInputChange}
          />
        </label>
        {errors.email && <p className="form__error">{errors.email}</p>}
      </div>
      <div className="form__input-container">
        <label className="form__label" htmlFor="loginPassword">
          <input
            id="loginPassword"
            name="password"
            type="password"
            placeholder="Contraseña"
            minLength={8}
            required
            className="form__input"
            value={values.password ?? ""}
            onChange={handleInputChange}
          />
        </label>
        {errors.password && <p className="form__error">{errors.password}</p>}
      </div>
      <button className="form__submit-btn" type="submit" disabled={!isValid}>
        Iniciar sesión
      </button>
      <Link className="form__auth-link" to="/signup">
        ¿Aún no eres miembro? Regístrate aquí
      </Link>
    </form>
    {popup && (
      <Popup
        id={popup.id}
        onClose={handleClosePopup}
        title={popup.title}
        isOpen
        contentClassName={popup.contentClassName}
      >
        {popup.children}
      </Popup>
    )}
    </>
  );
}
