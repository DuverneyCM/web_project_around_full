import { useState, useContext } from 'react';
import CurrentUserContext from '../../../../contexts/CurrentUserContext'; 
import useFormValidation from '../../../../hooks/useFormValidation';

export default function EditProfile() {
  const { currentUser, handleUpdateUser } = useContext(CurrentUserContext);
  const [title, setTitle] = useState(currentUser?.name || '');
  const [description, setDescription] = useState(currentUser?.about || '');
  const [submitError, setSubmitError] = useState('');
  const { formRef, errors, isValid, handleInputChange } = useFormValidation();

  const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError('');
    try {
      await handleUpdateUser({ title, description });
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'No se pudo actualizar el perfil.');
    }
  };

  return (
    <form ref={formRef} className="popup__form" onSubmit={handleSubmit}>
      <label className="popup__field" htmlFor="edit-profile-form__name">
        <input
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            handleInputChange(e);
          }}
          className={`popup__input popup__input_type_name ${errors.title ? 'popup__input_type_error' : ''}`}
          id="edit-profile-form__name"
          name="title"
          placeholder="Nombre"
          type="text"
          minLength={2}
          maxLength={40}
          required
          aria-invalid={Boolean(errors.title)}
          aria-describedby="edit-profile-form__name-error"
      /></label>
      <span className={`popup__error ${errors.title ? 'popup__error_visible' : ''}`} id="edit-profile-form__name-error">
        {errors.title}
      </span>
      <label className="popup__field" htmlFor="edit-profile-form__description">
        <input
          value={description}
          onChange={(e) => {
            setDescription(e.target.value);
            handleInputChange(e);
          }}
          className={`popup__input popup__input_type_description ${errors.description ? 'popup__input_type_error' : ''}`}
          id="edit-profile-form__description"
          name="description"
          placeholder="Acerca de mí"
          type="text"
          minLength={2}
          maxLength={200}
          required
          aria-invalid={Boolean(errors.description)}
          aria-describedby="edit-profile-form__description-error"
      /></label>
      <span className={`popup__error ${errors.description ? 'popup__error_visible' : ''}`} id="edit-profile-form__description-error">
        {errors.description}
      </span>
      {submitError && <span className="popup__error popup__error_visible">{submitError}</span>}
      <button className="button popup__button" type="submit" disabled={!isValid}>Guardar</button>
    </form>
  )
}

