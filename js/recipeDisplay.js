// ===============================
// 🍳 Recipe Display Functionality (Improved)
// ===============================

// 🔹 DOM Elements
const container = document.getElementById("recipeContainer");
const filterButtons = document.querySelectorAll(".filter-btn");

// ✅ Category Map (MealDB valid names)
const CATEGORY_MAP = {
  all: "",
  breakfast: "Breakfast",
  lunch: "Beef", // closest to “lunch” meals
  dinner: "Chicken" // common dinner meals
};

// ===============================
// 🔹 Fetch Recipes from API (Default: All)
// ===============================
async function fetchRecipes(query = "") {
  try {
    const res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`);
    const data = await res.json();

    if (!data.meals) {
      container.innerHTML = `<p style="text-align:center;">No recipes found 🍽</p>`;
      return;
    }

    const recipes = data.meals.map(meal => simplifyMeal(meal));
    displayRecipes(recipes);
  } catch (error) {
    console.error("Error fetching recipes:", error);
    container.innerHTML = `<p style="text-align:center;">⚠️ Failed to load recipes.</p>`;
  }
}

// ===============================
// 🔹 Simplify Meal Data
// ===============================
function simplifyMeal(meal) {
  return {
    id: meal.idMeal,
    name: meal.strMeal,
    category: meal.strCategory || "Other",
    image: meal.strMealThumb,
    description: meal.strInstructions.split(".")[0] + ".",
    ingredients: [
      meal.strIngredient1,
      meal.strIngredient2,
      meal.strIngredient3,
      meal.strIngredient4
    ].filter(Boolean),
    steps: meal.strInstructions.split(". ").slice(0, 5)
  };
}

// ===============================
// 🔹 Display Recipes Function
// ===============================
function displayRecipes(recipesToShow) {
  container.innerHTML = "";

  recipesToShow.forEach(recipe => {
    const card = document.createElement("div");
    card.classList.add("recipe-card");
    card.innerHTML = `
      <span class="category">${recipe.category}</span>
      <img src="${recipe.image}" alt="${recipe.name}" />
      <h3>${recipe.name}</h3>
      <p>${recipe.description}</p>
      <div class="card-buttons">
        <button class="view-btn" data-recipe='${JSON.stringify(recipe)}'>View Details</button>
        <button class="fav-btn" data-id="${recipe.id}">❤️ Favorite</button>
      </div>
    `;
    container.appendChild(card);
  });
}

// ===============================
// 🔹 Filter Buttons (Fixed)
// ===============================
filterButtons.forEach(btn => {
  btn.addEventListener("click", async () => {
    const key = btn.dataset.category.toLowerCase();
    const category = CATEGORY_MAP[key];

    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    if (!category) {
      fetchRecipes();
      return;
    }

    try {
      const res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`);
      const data = await res.json();

      if (!data.meals) {
        container.innerHTML = `<p style="text-align:center;">No ${category} recipes found 🍽</p>`;
        return;
      }

      const detailedRecipes = await Promise.all(
        data.meals.slice(0, 10).map(async meal => {
          const detailRes = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${meal.idMeal}`);
          const detailData = await detailRes.json();
          return simplifyMeal(detailData.meals[0]);
        })
      );

      displayRecipes(detailedRecipes);
    } catch (error) {
      console.error("Error filtering recipes:", error);
      container.innerHTML = `<p style="text-align:center;">⚠️ Failed to load ${category} recipes.</p>`;
    }
  });
});

// ===============================
// 🔹 Handle “View Details” Button
// ===============================
document.addEventListener("click", e => {
  if (e.target.classList.contains("view-btn")) {
    const recipeData = JSON.parse(e.target.dataset.recipe);
    localStorage.setItem("selectedRecipe", JSON.stringify(recipeData));
    window.location.href = "recipeDetails.html";
  }

  // ✅ Handle Favorite Button
  if (e.target.classList.contains("fav-btn")) {
    const recipeId = e.target.dataset.id;
    toggleFavorite(recipeId, e.target);
  }
});

// ===============================
// 🔹 Favorite Recipes (LocalStorage)
// ===============================
function toggleFavorite(id, btn) {
  let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

  if (favorites.includes(id)) {
    favorites = favorites.filter(fid => fid !== id);
    btn.textContent = "❤️ Favorite";
  } else {
    favorites.push(id);
    btn.textContent = "💔 Remove";
  }

  localStorage.setItem("favorites", JSON.stringify(favorites));
}

// ===============================
// 🔹 Initial Load
// ===============================
fetchRecipes();
