// US07 – Kochzeit eingeben (Margarita)

export const MIN_COOKING_TIME = 1;
export const MAX_COOKING_TIME = 1440; // 24 Stunden

// Prüft die Kochzeit: Pflichtfeld, nur ganze Zahlen von 1 bis 1440 Minuten.
// Gibt eine Fehlermeldung zurück oder "" wenn alles stimmt.
export function validateCookingTime(value) {
  const text = String(value ?? "").trim();
  if (text === "") return "Bitte gib die Kochzeit in Minuten ein.";

  const minutes = Number(text);
  if (!Number.isInteger(minutes) || minutes < MIN_COOKING_TIME || minutes > MAX_COOKING_TIME) {
    return `Bitte gib eine ganze Zahl zwischen ${MIN_COOKING_TIME} und ${MAX_COOKING_TIME} Minuten ein.`;
  }
  return "";
}

export function createCookingTimeField() {
  const input = document.getElementById("cooking-time");
  const error = document.getElementById("cooking-time-error");

  function showError(message) {
    error.textContent = message;
    input.classList.toggle("is-invalid", message !== "");
    input.setAttribute("aria-invalid", message !== "" ? "true" : "false");
  }

  function validate() {
    const message = validateCookingTime(input.value);
    showError(message);
    return message === "";
  }

  // Fehler anzeigen, sobald man das Feld verlässt
  input.addEventListener("blur", validate);
  // Fehler wieder ausblenden, sobald man tippt
  input.addEventListener("input", () => showError(""));

  return {
    validate,
    // Gibt die Kochzeit als Zahl zurück (z. B. 25)
    getValue: () => Number(input.value),
    reset: () => showError(""),
  };
}
