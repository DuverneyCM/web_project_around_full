import useFormValidation from "../../hooks/useFormValidation";
import { useState } from "react";
import { useAuth } from "../../hooks/useAuth";
import { Link, useNavigate } from "react-router-dom";
import type { CurrentToken } from "../../types/types";

type LoginProps = {loginUser: (email: string, password: string,) => Promise<CurrentToken>}

export default function Login({loginUser}: LoginProps) {
  const { values, errors, isValid, handleInputChange } = useFormValidation();
  const [submitError, setSubmitError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!isValid) return;
    try {
      const { token, user } = await loginUser(values.email, values.password);
      login(token, user);
      navigate("/");
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Algo salió mal");
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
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
      {submitError && <p className="form__error">{submitError}</p>}
      <Link className="form__auth-link" to="/signup">
        ¿Aún no eres miembro? Regístrate aquí
      </Link>
    </form>
  );
}
