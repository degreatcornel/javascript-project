const API_URL = "http://localhost:3002";
const recipeListContainer = document.getElementById("recipes-list");

const renderRecipes = (recipes) => {
  recipeListContainer.innerHTML = "";

  recipes.forEach(recipe => {
    const card = document.createElement("div");

    card.className =
      "recipe-card bg-white rounded-xl shadow-md hover:shadow-lg transition p-3 text-center";

    card.innerHTML = `
    <div class="image-wrapper">
        <img 
        src="${recipe.imageUrl}" 
        alt="${recipe.name}" 
        class="recipe-image"
        />
    </div>

    <h3 class="recipe-title text-lg font-semibold mt-3 mb-2">
        ${recipe.name}
    </h3>

    <p class="text-sm text-gray-500 capitalize">
        ${recipe.category}
    </p>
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
