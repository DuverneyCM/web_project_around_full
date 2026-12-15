import { useCallback, useRef, useState } from 'react';
import type { ChangeEvent } from 'react';

type FormValues = Record<string, string>;
type FormErrors = Record<string, string>;

function getValidationMessage(input: HTMLInputElement): string {
  const { validity } = input;

  if (validity.valueMissing) {
    return 'Por favor, rellena este campo.';
  }
  if (validity.typeMismatch && input.type === 'url') {
    return 'Por favor, introduce una dirección web válida.';
  }
  if (validity.typeMismatch) {
    return 'Introduce un valor válido.';
  }
  if (validity.tooShort) {
    return `Introduce al menos ${input.minLength} caracteres.`;
  }
  if (validity.tooLong) {
    return `Introduce como máximo ${input.maxLength} caracteres.`;
  }
  if (validity.patternMismatch) {
    return 'El valor no tiene el formato esperado.';
  }

  return input.validationMessage;
}

export default function useFormValidation() {
  const formElementRef = useRef<HTMLFormElement | null>(null);
  const [values, setValues] = useState<FormValues>({});
  const [errors, setErrors] = useState<FormErrors>({});
  const [isValid, setIsValid] = useState(false);
  const [isCheckingImage, setIsCheckingImage] = useState(false);

  const formRef = useCallback((form: HTMLFormElement | null) => {
    formElementRef.current = form;
    if (form) setIsValid(form.querySelectorAll(':invalid').length === 0);
  }, []);

  function updateFormValidity(): void {
    const form = formElementRef.current;
    if (form) {
      setIsValid(form.querySelectorAll(':invalid').length === 0);
    }
  }

  function handleInputChange(event: ChangeEvent<HTMLInputElement>) {
    const input = event.currentTarget;
    const { name, value, form } = input;

    input.setCustomValidity('');
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: getValidationMessage(input) }));
    setIsValid(form ? form.checkValidity() : false);
  }

  async function validateImageUrl(inputName: string, url: string): Promise<void> {
    const input = Array.from(formElementRef.current?.elements ?? []).find(
      (element): element is HTMLInputElement =>
        element instanceof HTMLInputElement && element.name === inputName,
    );
    if (!input) {
      throw new Error(`No se encontró el campo ${inputName}.`);
    }

    const protocolError = 'No es un enlace http/https válido.';
    const imageError = 'El enlace no carga una imagen válida.';
    let parsedUrl: URL;
    try {
      parsedUrl = new URL(url);
      if (parsedUrl.protocol !== 'http:' && parsedUrl.protocol !== 'https:') {
        throw new Error(protocolError);
      }
    } catch {
      if (input.value === url) {
        input.setCustomValidity(protocolError);
        setErrors((currentErrors) => ({ ...currentErrors, [inputName]: protocolError }));
        updateFormValidity();
      }
      throw new Error(protocolError);
    }

    setIsCheckingImage(true);
    try {
      await new Promise<void>((resolve, reject) => {
        const image = new Image();
        image.onload = () => {
          if (image.naturalWidth > 0 && image.naturalHeight > 0) {
            resolve();
          } else {
            reject(new Error(imageError));
          }
        };
        image.onerror = () => reject(new Error(imageError));
        image.onabort = () => reject(new Error(imageError));
        image.src = parsedUrl.href;
      });

      if (input.value !== url) {
        throw new Error('El enlace cambió durante la validación.');
      }
      input.setCustomValidity('');
      setErrors((currentErrors) => ({ ...currentErrors, [inputName]: '' }));
      updateFormValidity();
    } catch {
      if (input.value === url) {
        input.setCustomValidity(imageError);
        setErrors((currentErrors) => ({ ...currentErrors, [inputName]: imageError }));
        updateFormValidity();
      }
      throw new Error(imageError);
    } finally {
      setIsCheckingImage(false);
    }
  }

  return { formRef, values, errors, isValid, isCheckingImage, handleInputChange, validateImageUrl };
}
