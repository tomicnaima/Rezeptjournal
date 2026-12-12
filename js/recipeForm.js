import { saveRecipe } from "./recipeRepository.js";

export function setupRecipeForm(onSaved) {
  const overview = document.getElementById("overview");
  const formSection = document.getElementById("form-section");
  const form = document.getElementById("recipe-form");

  function showForm(visible) {
    overview.hidden = visible;
    formSection.hidden = !visible;
  }

  document.getElementById("add-recipe-button").addEventListener("click", () => {
    showForm(true);
  });

  document.getElementById("cancel-button").addEventListener("click", () => {
    form.reset();
    showForm(false);
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const recipe = Object.fromEntries(new FormData(form));
    recipe.id = Date.now();

    saveRecipe(recipe);
    form.reset();
    showForm(false);
    onSaved();
  });
}
