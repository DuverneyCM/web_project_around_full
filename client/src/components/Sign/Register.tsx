import useFormValidation from "../../hooks/useFormValidation";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import type { CurrentUser } from "../../types/types";

type RegisterProps = {registerUser: (email: string, password: string,) => Promise<CurrentUser>}

export default function Register({registerUser}:RegisterProps) {
  const { values, errors, isValid, handleInputChange } = useFormValidation();
  const [submitError, setSubmitError] = useState("");
  const navigate = useNavigate();

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!isValid) return;
    try {
      const data = await registerUser (values.email, values.password);
      console.log(data);
      navigate("/signin");
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Algo salió mal");
    }
  }

  return (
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
      {submitError && <p className="form__error">{submitError}</p>}
      <Link className="form__auth-link" to="/signin">
        ¿Ya eres miembro? Inicia sesión aquí
      </Link>
    </form>
  );
}
