// ✅ Fetch recipes dynamically from TheMealDB API
const recipesContainer = document.getElementById("recipesContainer");
const searchInput = document.getElementById("searchInput");

// Base API endpoint
const API_BASE = "https://www.themealdb.com/api/json/v1/1";

// Function to fetch recipes by category
async function fetchRecipes(category = "all") {
  recipesContainer.innerHTML = "<p>Loading recipes...</p>";

  try {
    let url;

    // API categories from TheMealDB
    if (category === "breakfast") url = `${API_BASE}/filter.php?c=Breakfast`;
    else if (category === "lunch") url = `${API_BASE}/filter.php?c=Chicken`;
    else if (category === "dinner") url = `${API_BASE}/filter.php?c=Beef`;
    else url = `${API_BASE}/search.php?s=`; // Fetch all meals

    const res = await fetch(url);
    const data = await res.json();

    // Some categories return meals under "meals" key
    const recipes = data.meals || [];

    if (recipes.length === 0) {
      recipesContainer.innerHTML = "<p>No recipes found.</p>";
      return;
    }

    displayRecipes(recipes);
  } catch (err) {
    console.error("Error fetching recipes:", err);
    recipesContainer.innerHTML = "<p>Failed to load recipes. Please try again later.</p>";
  }
}

// ✅ Display recipe cards
function displayRecipes(recipes) {
  recipesContainer.innerHTML = "";

  recipes.forEach((meal) => {
    const card = document.createElement("div");
    card.classList.add("recipe-card");

    card.innerHTML = `
      <img src="${meal.strMealThumb}" alt="${meal.strMeal}" />
      <div class="recipe-info">
        <h3>${meal.strMeal}</h3>
      </div>
    `;

    // ✅ On click → store data in localStorage → go to recipeDetails.html
    card.addEventListener("click", () => {
      localStorage.setItem("selectedMealID", meal.idMeal);
      window.location.href = "recipeDetails.html";
    });

    recipesContainer.appendChild(card);
  });
}

// ✅ Filter Buttons
const filterButtons = document.querySelectorAll(".filter-btn");
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelector(".filter-btn.active").classList.remove("active");
    btn.classList.add("active");

    const category = btn.dataset.category;
    fetchRecipes(category);
  });
});

// ✅ Search Functionality
searchInput.addEventListener("input", async (e) => {
  const query = e.target.value.trim().toLowerCase();
  if (!query) {
    fetchRecipes("all");
    return;
  }

  try {
    const res = await fetch(`${API_BASE}/search.php?s=${query}`);
    const data = await res.json();
    const recipes = data.meals || [];
    displayRecipes(recipes);
  } catch (err) {
    console.error("Search error:", err);
  }
});

// ✅ Load all recipes on page load
fetchRecipes("all");
