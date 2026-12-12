import { getAllRecipes } from "./recipeRepository.js";
import { renderRecipes } from "./recipeView.js";
import { setupRecipeForm } from "./recipeForm.js";

function showOverview() {
  renderRecipes(getAllRecipes());
}

setupRecipeForm(showOverview);
showOverview();
