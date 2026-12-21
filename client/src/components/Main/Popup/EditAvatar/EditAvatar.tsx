import { useRef, useContext, useState } from 'react';
import CurrentUserContext from '../../../../contexts/CurrentUserContext';
import useFormValidation from '../../../../hooks/useFormValidation';


export default function EditAvatar() {
  const { handleUpdateAvatar } = useContext(CurrentUserContext);
  const avatarRef = useRef<HTMLInputElement>(null);
  const [submitError, setSubmitError] = useState('');
  const { formRef, errors, isValid, isCheckingImage, handleInputChange, validateImageUrl } = useFormValidation();

  const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (avatarRef.current) {
      const avatar = avatarRef.current.value;
      try {
        await validateImageUrl('avatar', avatar);
      } catch {
        return;
      }
      setSubmitError('');
      try {
        await handleUpdateAvatar({ avatar });
      } catch (error) {
        setSubmitError(error instanceof Error ? error.message : 'No se pudo actualizar el avatar.');
      }
    }
  };
 
  return (
    <form ref={formRef} className="popup__form" onSubmit={handleSubmit}>
      <label className="popup__field" htmlFor="change-avatar-form__avatar">
        <input
          ref={avatarRef}
          onChange={handleInputChange}
          className={`popup__input popup__input_type_url ${errors.avatar ? 'popup__input_type_error' : ''}`}
          id="change-avatar-form__avatar"
          name="avatar"
          placeholder="Enlace a la imagen"
          type="url"
          required
          aria-invalid={Boolean(errors.avatar)}
          aria-describedby="change-avatar-form__avatar-error"
        />
      </label>
      <span
        className={`popup__error ${errors.avatar ? 'popup__error_visible' : ''}`}
        id="change-avatar-form__avatar-error"
      >{errors.avatar}</span>
      {submitError && <span className="popup__error popup__error_visible">{submitError}</span>}
      <button className="button popup__button" type="submit" disabled={!isValid || isCheckingImage}>Si</button>
    </form>
  )
}
