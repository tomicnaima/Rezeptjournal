// US06 – Bild zum Rezept hinzufügen (Margarita)

export const MAX_IMAGE_MB = 5;
export const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];

// Bild ist optional. Wenn eins gewählt wird: nur JPG, PNG, WEBP bis 5 MB.
// Gibt eine Fehlermeldung zurück oder "" wenn alles stimmt.
export function validateImage(file) {
  if (!file) return "";
  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) return "Nur JPG-, PNG- oder WEBP-Bilder sind erlaubt.";
  if (file.size > MAX_IMAGE_MB * 1024 * 1024) return `Das Bild darf höchstens ${MAX_IMAGE_MB} MB gross sein.`;
  return "";
}

// Verkleinert das Bild (max. 800 px) und gibt es als Text (Data-URL) zurück.
// So passt es in den localStorage und die Übersicht kann es direkt anzeigen.
function imageToDataUrl(file, maxSize = 800) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL("image/jpeg", 0.8));
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("Das Bild konnte nicht gelesen werden."));
    };
    img.src = url;
  });
}

export function createImageField() {
  const input = document.getElementById("recipe-image");
  const error = document.getElementById("recipe-image-error");
  const preview = document.getElementById("recipe-image-preview");

  function showError(message) {
    error.textContent = message;
    input.classList.toggle("is-invalid", message !== "");
    input.setAttribute("aria-invalid", message !== "" ? "true" : "false");
  }

  function hidePreview() {
    preview.hidden = true;
    preview.removeAttribute("src");
  }

  function validate() {
    const message = validateImage(input.files[0]);
    showError(message);
    return message === "";
  }

  // Vorschau anzeigen, sobald ein Bild gewählt wurde
  input.addEventListener("change", () => {
    const file = input.files[0];
    if (file && validate()) {
      preview.src = URL.createObjectURL(file);
      preview.hidden = false;
    } else {
      hidePreview();
    }
  });

  return {
    validate,
    // Gibt das Bild als Data-URL zurück, oder null wenn keins gewählt wurde
    async getValue() {
      const file = input.files[0];
      return file ? imageToDataUrl(file) : null;
    },
    reset() {
      showError("");
      hidePreview();
    },
  };
}
