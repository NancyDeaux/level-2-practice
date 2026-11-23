// Week 5 Day 4 — Recipe Finder: show a few fields, and handle what goes wrong
// The recipes come from DummyJSON, a free practice API: https://dummyjson.com/docs/recipes
// Open index.html with Live Server, t

document.addEventListener("DOMContentLoaded", () => {
const input = document.getElementById("recipe-id");
const button = document.getElementById("load-btn");
const statusText = document.getElementById("status");
const recipeArea = document.getElementById("recipe");



async function loadRecipe() {
  const url = "https://dummyjson.com/recipes/1" + input.value;
  
  recipeArea.textContent = "";   // clear the old recipe first
  statusText.textContent = "Loading...";

  try {
    const response = await fetch(url);

  if (!response.ok) {
    statusText.textContent = "No recipe with that number. Try 1 to 50.";
  return;
  }

  const recipe = await response.json();
  statusText.textContent = "";
  console.log(recipe);

  const card = document.createElement("div");
  card.className = "card p-3";

  const title = document.createElement("h2");
  title.className = "h4";
  title.textContent = recipe.name;
  card.appendChild(title);

  const cuisine = document.createElement("p");
  cuisine.textContent = "Cuisine: " + recipe.cuisine;
  card.appendChild(cuisine);

  const time = document.createElement("p");
  time.textContent = "Ready in "  + recipe.prepTimeMinutes + " minutes";  
  card.appendChild(time);

  recipeArea.appendChild(card);
} catch (error) {
  statusText.textContent = "Can't reach the recipe server. Check your internet."; 
}
}

button.addEventListener("click", loadRecipe);
});
