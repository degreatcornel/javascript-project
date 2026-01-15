
const BASE_URL = "http://localhost:3002";         
const recipeImg = document.getElementById("recipe-img");
const complexityBadge = document.querySelector(".complexity-badge");
const categoryText = document.getElementById("category-text");
const dateCreated = document.getElementById("date-created");
const recipeName = document.getElementById("recipe-name");
const prepTime = document.getElementById("prep-time");
const servingNumber = document.getElementById("serving-number");
const commentNumber = document.getElementById("comment-number");
const ingredientsBtn = document.getElementById("ingredients");
const instructionsBtn = document.getElementById("instructions");
const commentsBtn = document.getElementById("comments");
const dynamicIngredients = document.getElementById("dynamic-ingredients");
const dynamicInstructions = document.getElementById("dynamic-instructions");
const dynamicComments = document.getElementById("dynamic-comments");
const params = new URLSearchParams(window.location.search);
const recipeId = params.get("id");

const capitalize = s => s && s[0].toUpperCase() + s.slice(1);


fetch(`${BASE_URL}/recipes`)
    .then(res => res.json())
    .then(data => {
    
    const recipe = data.find(r => r.id === recipeId);
    populateRecipe(recipe);
    })
    .catch(err => console.error("Error loading recipe:", err));

fetch(`${BASE_URL}/comments`)
    .then(res => res.json())
    .then(comments =>{
        const comment = comments.filter(comment => comment.recipeId === Number(recipeId));
        commentCount(comment)
    })
    .catch(err => console.error("Error loading comment:", err));
   
function commentCount(comment){
  commentNumber.textContent = comment.length
};

function renderComments(comment){
    dynamicComments.innerHTML=``
}
function populateRecipe(recipe) {
    // Image
    recipeImg.src = recipe.imageUrl;
    recipeImg.alt = recipe.name;

    // Difficulty badge
    complexityBadge.textContent = capitalize(recipe.difficulty);
    // Category & Date
    categoryText.textContent = capitalize(recipe.category);
    dateCreated.textContent = formatDate(recipe.createdAt);

    // Title
    recipeName.textContent = recipe.name;

    // Stats
    prepTime.textContent = `${recipe.prepTime} mins`;
    servingNumber.textContent = recipe.servings;
    
    const actionBtnsContainer = document.querySelector(".action-btns-container");
    const actionButtons = actionBtnsContainer.querySelectorAll("button");
    console.log(actionButtons)
    actionButtons.forEach(button => {
        button.addEventListener("click", () => {
        actionButtons.forEach(btn => btn.classList.remove("active"));
        
        const activeBtn = button.classList.add("active");
        if (dynamicIngredients && activeBtn) {
            renderIngredients(recipe.ingredients);
            
        }
        if (button.id === "instructions") {
       
            renderInstructions(recipe.instructions);

        }
        if (button.id === "comments") {
            
        }
    });
    });

    
}

// ===== HELPERS =====
function renderIngredients(ingredients) {
    const items = ingredients.split("\n");

    dynamicIngredients.innerHTML = `
    <ul>
        ${items.map(item => `<li>${item}</li>`).join("")}
    </ul>
    `;
}


function renderInstructions(instructions) {
    const steps = instructions.split("\n");

    dynamicInstructions.innerHTML = `
    <ol>
        ${steps.map(step => `<li>${step}</li>`).join("")}
    </ol>
    `;
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric"
    });
}