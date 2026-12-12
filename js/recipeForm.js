import { saveRecipe } from "./recipeRepository.js";
import { createPreparationEditor } from "./preparationEditor.js";
import { createIngredientEditor } from "./recipeEditor.js";

export function setupRecipeForm(onSaved) {
  const overview = document.getElementById("overview");
  const formSection = document.getElementById("form-section");
  const form = document.getElementById("recipe-form");
  const preparationEditor = createPreparationEditor();
  const ingredientEditor = createIngredientEditor();
  const formButtons = form.querySelector(".form-buttons");

  form.insertBefore(ingredientEditor.element, formButtons);
  form.insertBefore(preparationEditor.element, formButtons);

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
    showForm(false);
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const recipe = Object.fromEntries(new FormData(form));
    recipe.id = Date.now();
    recipe.preparationSteps = preparationEditor.getSteps();
    recipe.ingredients = ingredientEditor.getIngredients();

    saveRecipe(recipe);
    form.reset();
    preparationEditor.reset();
    ingredientEditor.reset();
    showForm(false);
    onSaved();
  });
}
