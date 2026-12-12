function createButton(text, className) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = className;
  button.textContent = text;
  return button;
}

export function createIngredientEditor(items = []) {
  const element = document.createElement("section");
  element.className = "ingredient-editor";

  const heading = document.createElement("h2");
  heading.textContent = "Zutaten";

  const list = document.createElement("ul");
  list.className = "ingredient-list";

  function addIngredient(item = {}) {
    const row = document.createElement("li");
    row.className = "ingredient-row";

    const amountInput = document.createElement("input");
    amountInput.type = "text";
    amountInput.placeholder = "Menge (z. B. 200 g)";
    amountInput.setAttribute("aria-label", "Menge");
    amountInput.value = item.amount || "";

    const nameInput = document.createElement("input");
    nameInput.type = "text";
    nameInput.placeholder = "Zutat";
    nameInput.setAttribute("aria-label", "Zutat");
    nameInput.required = true;
    nameInput.value = item.name || "";

    const removeButton = createButton("Entfernen", "button button-secondary");
    removeButton.setAttribute("aria-label", "Zutat entfernen");
    removeButton.addEventListener("click", () => {
      row.remove();
      if (list.children.length === 0) {
        addIngredient();
      }
    });

    row.append(amountInput, nameInput, removeButton);
    list.appendChild(row);
  }

  function reset() {
    list.replaceChildren();
    addIngredient();
  }

  const addButton = createButton("Zutat hinzufügen", "button");
  addButton.addEventListener("click", () => addIngredient());

  element.append(heading, list, addButton);
  items.forEach(addIngredient);
  if (items.length === 0) {
    addIngredient();
  }

  return {
    element,
    getIngredients() {
      return [...list.children]
        .map((row) => {
          const [amountInput, nameInput] = row.querySelectorAll("input");
          return {
            amount: amountInput.value.trim(),
            name: nameInput.value.trim(),
          };
        })
        .filter((ingredient) => ingredient.name);
    },
    reset,
  };
}
