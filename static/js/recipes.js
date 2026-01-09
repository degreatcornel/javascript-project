const API_URL = "http://localhost:3002";
const recipeListContainer = document.getElementById("recipes-list");

const renderRecipes = (recipes) => {
  recipeListContainer.innerHTML = "";

  recipes.forEach(recipe => {
    const card = document.createElement("div");

    card.className =
      "recipe-card bg-white rounded-xl shadow-md hover:shadow-lg transition p-3";

    card.innerHTML = `
    <div class="image-wrapper">
        <img 
        src="${recipe.imageUrl}" 
        alt="${recipe.name}" 
        class="recipe-image"
        />
    </div>

    <div class="card-header">
        <h3 class="recipe-title">${recipe.name} </h3>
        <span class="category-badge">${recipe.category} </span>
    </div>

    <span class="difficulty-label ${recipe.difficulty}">${recipe.difficulty} </span>

    <div class="card-footer">
        <div class="meta">
            <i class="fa-duotone fa-solid fa-stopwatch"></i> ${recipe.prepTime} mins
        </div>
        <div class="meta">
            <i class="fa-solid fa-utensils"></i> ${recipe.servings} servings
        </div>
    </div>
    `;

    recipeListContainer.appendChild(card);
  });
};

const fetchAndRenderRecipes = async () => {
  try {
    const res = await fetch(`${API_URL}/recipes`);
    const recipes = await res.json();
    renderRecipes(recipes);
  } catch (err) {
    console.error("Failed to load recipes", err);
  }
};

window.addEventListener("DOMContentLoaded", fetchAndRenderRecipes);
