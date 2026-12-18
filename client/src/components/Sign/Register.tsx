import useFormValidation from "../../hooks/useFormValidation";
import type { SubmitEventHandler } from "react";
import { Link } from "react-router-dom";
import Popup from "../Main/Popup/Popup";
import type { PopupConfig } from "../../interfaces/ModalData";

type RegisterProps = {
  onRegister: SubmitEventHandler<HTMLFormElement>;
  handleClosePopup: () => void;
  popup: PopupConfig | null;
}

export default function Register({ onRegister, handleClosePopup, popup }: RegisterProps) {
  const { values, errors, isValid, handleInputChange } = useFormValidation();

  return (
    <>
      <form className="form" onSubmit={onRegister} noValidate>
        <h1 className="form__title">Registrate</h1>
        <div className="form__input-container">
          <label className="form__label" htmlFor="registerEmail">
            <input
              id="registerEmail"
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
          <label className="form__label" htmlFor="registerPassword">
            <input
              id="registerPassword"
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
          Registrate
        </button>
        <Link className="form__auth-link" to="/signin">
          ¿Ya eres miembro? Inicia sesión aquí
        </Link>
      </form>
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
    </>
  );
}
