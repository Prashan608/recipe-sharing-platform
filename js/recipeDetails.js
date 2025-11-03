// ✅ Wait for the page to fully load
document.addEventListener("DOMContentLoaded", () => {
  // 🔹 Fetch selected recipe from localStorage
  const recipe = JSON.parse(localStorage.getItem("selectedRecipe"));

  // ❌ If no recipe is found, show message
  if (!recipe) {
    document.getElementById("recipeDetails").innerHTML = `
      <p style="text-align:center; font-size:1.2rem; color:#555;">
        ❌ No recipe found. Please go back and select a recipe.
      </p>
    `;
    return;
  }

  // 🔹 Debugging: check what data is received
  console.log("Loaded Recipe:", recipe);

  // ✅ Populate recipe data into HTML
  document.getElementById("recipeImage").src = recipe.image || "images/default-recipe.jpg";
  document.getElementById("recipeTitle").textContent = recipe.title || "Untitled Recipe";
  document.getElementById("recipeCategory").textContent = recipe.category || "Uncategorized";

  // ✅ Ingredients
  const ingredientsList = document.getElementById("recipeIngredients");
  ingredientsList.innerHTML = ""; // clear old data if any

  if (recipe.ingredients && recipe.ingredients.length > 0) {
    recipe.ingredients.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      ingredientsList.appendChild(li);
    });
  } else {
    ingredientsList.innerHTML = `<li>No ingredients listed.</li>`;
  }

  // ✅ Instructions (Fix)
  const instructionsElement = document.getElementById("recipeInstructions");
  if (recipe.instructions && recipe.instructions.trim() !== "") {
    instructionsElement.textContent = recipe.instructions;
  } else {
    instructionsElement.textContent = "Instructions not available for this recipe.";
  }

  // ✅ Favorite Button Logic
  const favoriteBtn = document.getElementById("favoriteBtn");

  favoriteBtn.addEventListener("click", () => {
    let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

    // Check if already in favorites
    const exists = favorites.some((fav) => fav.title === recipe.title);
    if (!exists) {
      favorites.push(recipe);
      localStorage.setItem("favorites", JSON.stringify(favorites));
      favoriteBtn.textContent = "✅ Added to Favorites";
      favoriteBtn.style.backgroundColor = "#4CAF50";
    } else {
      favoriteBtn.textContent = "❤️ Already in Favorites";
      favoriteBtn.style.backgroundColor = "#ff4d4d";
    }
  });
});




// // ✅ Fetch recipe details from localStorage
// document.addEventListener("DOMContentLoaded", () => {
//   const recipe = JSON.parse(localStorage.getItem("selectedRecipe"));

//   if (!recipe) {
//     document.getElementById("recipeDetails").innerHTML = `
//       <p style="text-align:center; font-size:1.2rem;">❌ No recipe found. Please go back and select a recipe.</p>
//     `;
//     return;
//   }

//   // ✅ Populate data in HTML
//   document.getElementById("recipeImage").src = recipe.image;
//   document.getElementById("recipeTitle").textContent = recipe.title;
//   document.getElementById("recipeCategory").textContent = recipe.category;

//   // ✅ Ingredients
//   const ingredientsList = document.getElementById("recipeIngredients");
//   recipe.ingredients.forEach((item) => {
//     const li = document.createElement("li");
//     li.textContent = item;
//     ingredientsList.appendChild(li);
//   });

//   // ✅ Instructions
//   document.getElementById("recipeInstructions").textContent = recipe.instructions;

//   // ✅ Favorite Button Logic
//   const favoriteBtn = document.getElementById("favoriteBtn");

//   favoriteBtn.addEventListener("click", () => {
//     let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

//     // Check if already in favorites
//     const exists = favorites.some((fav) => fav.title === recipe.title);
//     if (!exists) {
//       favorites.push(recipe);
//       localStorage.setItem("favorites", JSON.stringify(favorites));
//       favoriteBtn.textContent = "✅ Added to Favorites";
//     } else {
//       favoriteBtn.textContent = "❤️ Already in Favorites";
//     }
//   });
// });
