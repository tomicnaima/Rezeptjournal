function createCard(recipe) {
  const card = document.createElement("article");
  card.className = "card";

  const image = document.createElement(recipe.image ? "img" : "div");
  if (recipe.image) {
    image.className = "card-image";
    image.src = recipe.image;
    image.alt = recipe.name;
  } else {
    image.className = "card-placeholder";
  }

  const body = document.createElement("div");
  body.className = "card-body";

  const title = document.createElement("h2");
  title.className = "card-title";
  title.textContent = recipe.name;

  const info = document.createElement("div");
  info.className = "card-info";

  const category = document.createElement("span");
  category.className = "card-category";
  category.textContent = recipe.category || "";

  const time = document.createElement("span");
  time.textContent = recipe.cookingTime ? recipe.cookingTime + " Min." : "";

  const portions = document.createElement("span");
  portions.textContent = recipe.portions
    ? recipe.portions + " Portionen"
    : "";

  const description = document.createElement("p");
  description.textContent = recipe.description || "";

  info.append(category, time, portions);
  body.append(title, info, description);
  card.append(image, body);

  return card;
}

export function renderRecipes(recipes) {
  const list = document.getElementById("recipe-list");
  const emptyMessage = document.getElementById("empty-message");

  list.innerHTML = "";
  emptyMessage.hidden = recipes.length > 0;
  recipes.forEach((recipe) => list.appendChild(createCard(recipe)));
}
