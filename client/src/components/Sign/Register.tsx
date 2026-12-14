import useFormValidation from "../../hooks/useFormValidation";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import type { CurrentUser } from "../../types/types";
import SignPopup from "./SignPopup/SignPopup";
import Popup from "../Main/Popup/Popup";
import type { PopupConfig } from "../../interfaces/ModalData";

type RegisterProps = {registerUser: (email: string, password: string,) => Promise<CurrentUser>}

export default function Register({registerUser}:RegisterProps) {
  const { values, errors, isValid, handleInputChange } = useFormValidation();
  const [popup, setPopup] = useState<PopupConfig | null>(null);
  const navigate = useNavigate();

  function showRegistrationResult(isSuccess: boolean) {
    setPopup({
      id: isSuccess ? "signup-success" : "signup-error",
      contentClassName: "popup__content_sign",
      children: <SignPopup isSuccess={isSuccess} />,
    });
  }

  function handleClosePopup() {
    const wasSuccessful = popup?.id === "signup-success";
    setPopup(null);
    if (wasSuccessful) navigate("/signin");
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!isValid) return;
    try {
      await registerUser(values.email, values.password);
      showRegistrationResult(true);
    } catch {
      showRegistrationResult(false);
    }
  }

  return (
    <>
      <form className="form" onSubmit={handleSubmit} noValidate>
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
