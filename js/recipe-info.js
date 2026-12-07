// US05 – Rezeptnamen eingeben (Margarita)
//
// Einbinden in ein Formular (z. B. Teodoras Formular, US04):
//   import { initRecipeName } from './recipe-info.js';
//   const recipeName = initRecipeName(document.querySelector('#recipe-form'));
//   // beim Speichern:
//   if (recipeName.validate()) { const name = recipeName.getValue(); ... }

export const MAX_NAME_LENGTH = 100;

// Prüft den Namen: nicht leer (auch nicht nur Leerzeichen), max. 100 Zeichen.
// Gibt eine Fehlermeldung zurück oder '' wenn alles stimmt.
export function validateName(value) {
  const name = (value ?? '').trim();
  if (name === '') return 'Bitte gib einen Rezeptnamen ein.';
  if (name.length > MAX_NAME_LENGTH) return `Der Name darf höchstens ${MAX_NAME_LENGTH} Zeichen haben.`;
  return '';
}

export function initRecipeName(form) {
  const input = form.querySelector('#recipe-name');
  const error = form.querySelector('#recipe-name-error');

  function check() {
    const message = validateName(input.value);
    error.textContent = message;
    input.classList.toggle('is-invalid', message !== '');
    input.setAttribute('aria-invalid', message !== '' ? 'true' : 'false');
    return message === '';
  }

  // Fehler anzeigen, sobald man das Feld verlässt
  input.addEventListener('blur', check);

  return {
    validate: check,
    getValue: () => input.value.trim(),
    reset() {
      error.textContent = '';
      input.classList.remove('is-invalid');
      input.setAttribute('aria-invalid', 'false');
    },
  };
}
