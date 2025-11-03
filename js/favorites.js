// ✅ Load Favorites from localStorage
const favoritesContainer = document.getElementById("favoritesContainer");
let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

function displayFavorites() {
  favoritesContainer.innerHTML = "";

  if (favorites.length === 0) {
    favoritesContainer.innerHTML = `<p style="text-align:center; font-size:18px;">💔 No favorite recipes yet!</p>`;
    return;
  }

  favorites.forEach((recipe) => {
    const card = document.createElement("div");
    card.classList.add("recipe-card");

    card.innerHTML = `
      <img src="${recipe.image}" alt="${recipe.title}" />
      <div class="recipe-info">
        <h3>${recipe.title}</h3>
        <p>${recipe.category.toUpperCase()}</p>
        <button class="remove-btn">❌ Remove</button>
      </div>
    `;

    // ✅ Open recipe details when clicked
    card.addEventListener("click", (e) => {
      if (e.target.classList.contains("remove-btn")) return;
      localStorage.setItem("selectedRecipe", JSON.stringify(recipe));
      window.location.href = "recipeDetails.html";
    });

    // ✅ Remove from favorites
    card.querySelector(".remove-btn").addEventListener("click", () => {
      favorites = favorites.filter((item) => item.id !== recipe.id);
      localStorage.setItem("favorites", JSON.stringify(favorites));
      displayFavorites();
    });

    favoritesContainer.appendChild(card);
  });
}

// ✅ Display on load
displayFavorites();
