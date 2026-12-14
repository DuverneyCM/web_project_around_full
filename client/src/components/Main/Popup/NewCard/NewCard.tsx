import { useState, useContext } from 'react';
import CardsContext from '../../../../contexts/CardsContext';
import useFormValidation from '../../../../hooks/useFormValidation';

type NewCardProps = {
  onSuccess: () => void;
};

export default function NewCard({ onSuccess }: NewCardProps) { 
  const { handleAddPlaceSubmit } = useContext(CardsContext);
  const [name, setName] = useState('');
  const [link, setLink] = useState('');
  const { formRef, errors, isValid, isCheckingImage, handleInputChange, validateImageUrl } = useFormValidation();

  const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      await validateImageUrl('link', link);
    } catch {
      return;
    }
    const wasAdded = await handleAddPlaceSubmit({ name, link });
    if (wasAdded) onSuccess();
  };

  return (
  <form ref={formRef} className="popup__form" onSubmit={handleSubmit} >
    <label className="popup__field" htmlFor="new-card-form__place-name">
      <input
        value={name}
        onChange={(e) => {
          setName(e.target.value);
          handleInputChange(e);
        }}
        className={`popup__input popup__input_type_card-name ${errors.name ? 'popup__input_type_error' : ''}`}
        id="new-card-form__place-name"
        name="name"
        placeholder="Título"
        type="text"
        minLength={2}
        maxLength={30}
        required
        aria-invalid={Boolean(errors.name)}
        aria-describedby="new-card-form__place-name-error"
    /></label>
    <span
      className={`popup__error ${errors.name ? 'popup__error_visible' : ''}`}
      id="new-card-form__place-name-error"
    >{errors.name}</span>
    <label className="popup__field" htmlFor="new-card-form__link">
      <input
        value={link}
        onChange={(e) => {
          setLink(e.target.value);
          handleInputChange(e);
        }}
        className={`popup__input popup__input_type_url ${errors.link ? 'popup__input_type_error' : ''}`}
        id="new-card-form__link"
        name="link"
        placeholder="Enlace a la imagen"
        type="url"
        required
        aria-invalid={Boolean(errors.link)}
        aria-describedby="new-card-form__link-error"
    /></label>
    <span className={`popup__error ${errors.link ? 'popup__error_visible' : ''}`} id="new-card-form__link-error">{errors.link}</span>
    <button className="button popup__button" type="submit" disabled={!isValid || isCheckingImage}>Crear</button>
  </form>
  )
}

