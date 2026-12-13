// US05 – Rezeptnamen eingeben (Margarita)

export const MAX_NAME_LENGTH = 100;

// Prüft den Namen: nicht leer (auch nicht nur Leerzeichen), max. 100 Zeichen.
// Gibt eine Fehlermeldung zurück oder "" wenn alles stimmt.
export function validateName(value) {
  const name = (value ?? "").trim();
  if (name === "") return "Bitte gib einen Rezeptnamen ein.";
  if (name.length > MAX_NAME_LENGTH) return `Der Name darf höchstens ${MAX_NAME_LENGTH} Zeichen haben.`;
  return "";
}

export function createNameField() {
  const input = document.getElementById("recipe-name");
  const error = document.getElementById("recipe-name-error");

  function showError(message) {
    error.textContent = message;
    input.classList.toggle("is-invalid", message !== "");
    input.setAttribute("aria-invalid", message !== "" ? "true" : "false");
  }

  function validate() {
    const message = validateName(input.value);
    showError(message);
    return message === "";
  }

  // Fehler anzeigen, sobald man das Feld verlässt
  input.addEventListener("blur", validate);
  // Fehler wieder ausblenden, sobald man tippt
  input.addEventListener("input", () => showError(""));

  return {
    validate,
    getValue: () => input.value.trim(),
    reset: () => showError(""),
  };
}
