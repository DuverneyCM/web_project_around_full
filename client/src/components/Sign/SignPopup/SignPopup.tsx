import passImage from "../../../images/reg-pass.svg";
import failImage from "../../../images/reg-fail.svg";

type SignPopupProps = {
  isSuccess: boolean;
};

export default function SignPopup({ isSuccess }: SignPopupProps) {
  const message = isSuccess
    ? "¡Correcto! Ya estás registrado."
    : "Uy, algo salió mal. Por favor, inténtalo de nuevo.";

  return (
    <>
      <img
        className="popup__sign-image"
        src={isSuccess ? passImage : failImage}
        alt={isSuccess ? "Registro exitoso" : "Error en el registro"}
      />
      <h2 className="popup__sign-title" role={isSuccess ? "status" : "alert"}>
        {message}
      </h2>
    </>
  );
}
