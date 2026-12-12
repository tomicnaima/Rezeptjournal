import { getAllRecipes } from "./recipeRepository.js";
import { renderRecipes } from "./recipeView.js";

renderRecipes(getAllRecipes());
