export function createPreparationEditor(steps = []) {
  const section = document.createElement("section");
  section.className = "preparation-editor";

  const heading = document.createElement("h2");
  heading.textContent = "Zubereitungsschritte";

  const list = document.createElement("ol");
  list.className = "preparation-list";

  function addStep(value = "") {
    const row = document.createElement("li");
    row.className = "preparation-row";

    const input = document.createElement("textarea");
    input.value = value;
    input.placeholder = "Zubereitungsschritt";
    input.setAttribute("aria-label", "Zubereitungsschritt");

    const moveUpButton = document.createElement("button");
    moveUpButton.type = "button";
    moveUpButton.className = "button button-secondary";
    moveUpButton.textContent = "↑";
    moveUpButton.setAttribute("aria-label", "Schritt nach oben");
    moveUpButton.addEventListener("click", () => {
      const previous = row.previousElementSibling;
      if (previous) list.insertBefore(row, previous);
    });

    const moveDownButton = document.createElement("button");
    moveDownButton.type = "button";
    moveDownButton.className = "button button-secondary";
    moveDownButton.textContent = "↓";
    moveDownButton.setAttribute("aria-label", "Schritt nach unten");
    moveDownButton.addEventListener("click", () => {
      const next = row.nextElementSibling;
      if (next) list.insertBefore(next, row);
    });

    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.className = "button button-secondary";
    removeButton.textContent = "Entfernen";
    removeButton.setAttribute("aria-label", "Schritt entfernen");
    removeButton.addEventListener("click", () => row.remove());

    row.append(input, moveUpButton, moveDownButton, removeButton);
    list.append(row);
  }

  const addButton = document.createElement("button");
  addButton.type = "button";
  addButton.className = "button button-secondary";
  addButton.textContent = "+ Schritt hinzufügen";
  addButton.addEventListener("click", () => addStep());

  section.append(heading, list, addButton);
  steps.forEach(addStep);
  if (steps.length === 0) addStep();

  return {
    element: section,
    getSteps() {
      return [...list.children]
        .map((row) => row.querySelector("textarea").value.trim())
        .filter(Boolean);
    },
    reset() {
      list.replaceChildren();
      addStep();
    },
  };
}
