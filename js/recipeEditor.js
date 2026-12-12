export function createIngredientEditor() {
  const section = document.createElement("section");
  section.className = "ingredient-editor";

  const heading = document.createElement("h2");
  heading.textContent = "Zutaten";

  const ingredients = document.createElement("ul");
  ingredients.className = "ingredient-list";

  function addIngredient() {
    const row = document.createElement("li");
    row.className = "ingredient-row";

    const amount = document.createElement("input");
    amount.type = "text";
    amount.placeholder = "Menge (z. B. 200 g)";
    amount.setAttribute("aria-label", "Menge");

    const name = document.createElement("input");
    name.type = "text";
    name.placeholder = "Zutat";
    name.setAttribute("aria-label", "Zutat");

    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.className = "button button-secondary";
    removeButton.textContent = "Entfernen";
    removeButton.setAttribute("aria-label", "Zutat entfernen");
    removeButton.addEventListener("click", () => row.remove());

    row.append(amount, name, removeButton);
    ingredients.append(row);
  }

  const addButton = document.createElement("button");
  addButton.type = "button";
  addButton.className = "button button-secondary";
  addButton.textContent = "+ Zutat hinzufügen";
  addButton.addEventListener("click", addIngredient);

  section.append(heading, ingredients, addButton);
  addIngredient();

  return {
    element: section,
    getIngredients() {
      return [...ingredients.children]
        .map((row) => ({
          amount: row.querySelector('[aria-label="Menge"]').value.trim(),
          name: row.querySelector('[aria-label="Zutat"]').value.trim(),
        }))
        .filter((ingredient) => ingredient.name);
    },
    reset() {
      ingredients.replaceChildren();
      addIngredient();
    },
  };
}