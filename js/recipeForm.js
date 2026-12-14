import { saveRecipe } from "./recipeRepository.js";
import { createPreparationEditor } from "./preparationEditor.js";
import { createIngredientEditor } from "./recipeEditor.js";
import { createNameField } from "./recipeName.js";
import { createImageField } from "./recipeImage.js";

export function setupRecipeForm(onSaved) {
  const overview = document.getElementById("overview");
  const formSection = document.getElementById("form-section");
  const form = document.getElementById("recipe-form");
  const preparationEditor = createPreparationEditor();
  const ingredientEditor = createIngredientEditor();
  const formButtons = form.querySelector(".form-buttons");
  const nameField = createNameField();
  const imageField = createImageField();
  const portionsInput = document.getElementById("portions");

  form.insertBefore(ingredientEditor.element, formButtons);
  form.insertBefore(preparationEditor.element, formButtons);

  portionsInput.addEventListener("input", () => {
    portionsInput.setCustomValidity("");

    if (
      portionsInput.value !== "" &&
      (!Number.isInteger(Number(portionsInput.value)) ||
        Number(portionsInput.value) <= 0)
    ) {
      portionsInput.setCustomValidity(
        "Bitte gib eine positive ganze Zahl ein."
      );
    }
  });

  function showForm(visible) {
    overview.hidden = visible;
    formSection.hidden = !visible;
  }

  document.getElementById("add-recipe-button").addEventListener("click", () => {
    showForm(true);
  });

  document.getElementById("cancel-button").addEventListener("click", () => {
    form.reset();
    preparationEditor.reset();
    ingredientEditor.reset();
    nameField.reset();
    imageField.reset();
    showForm(false);
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    // US05 + US06: nur speichern, wenn Name und Bild gültig sind
    const nameOk = nameField.validate();
    const imageOk = imageField.validate();
    if (!nameOk || !imageOk) return;

    // US09 + US13: Portionen und Kategorie prüfen (Browser-Prüfung)
    if (!form.reportValidity()) {
      return;
    }

    const recipe = Object.fromEntries(new FormData(form));
    recipe.portions = Number(recipe.portions);
    recipe.id = Date.now();
    recipe.name = nameField.getValue();
    recipe.image = await imageField.getValue();
    recipe.preparationSteps = preparationEditor.getSteps();
    recipe.ingredients = ingredientEditor.getIngredients();

    saveRecipe(recipe);
    form.reset();
    preparationEditor.reset();
    ingredientEditor.reset();
    nameField.reset();
    imageField.reset();
    showForm(false);
    onSaved();
  });
}
