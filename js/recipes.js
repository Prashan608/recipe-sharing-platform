import { db } from "./firebase.js";
import { collection, query, orderBy, getDocs } 
  from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const recipesContainer = document.getElementById("recipesContainer");
const searchInput = document.getElementById("searchInput");

let allRecipes = []; // store all recipes for searching

// ✅ Fetch all recipes from Firestore
async function loadRecipes() {
  try {
    const q = query(collection(db, "recipes"), orderBy("createdAt", "desc"));
    const snapshot = await getDocs(q);

    allRecipes = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));

    if (allRecipes.length === 0) {
      recipesContainer.innerHTML = "<p>No recipes found. Be the first to share one!</p>";
      return;
    }

    displayRecipes(allRecipes);

  } catch (error) {
    console.error("Error loading recipes:", error);
    recipesContainer.innerHTML = "<p>❌ Failed to load recipes. Please try again later.</p>";
  }
}

// ✅ Display recipes (filtered or all)
function displayRecipes(recipes) {
  recipesContainer.innerHTML = "";

  if (recipes.length === 0) {
    recipesContainer.innerHTML = "<p>⚠️ No matching recipes found.</p>";
    return;
  }

  recipes.forEach((recipe) => {
    const createdAt = recipe.createdAt?.toDate?.().toLocaleString() || "Unknown time";

    const card = document.createElement("div");
    card.classList.add("recipe-card");

    card.innerHTML = `
      <h3>${recipe.title}</h3>
      <p>${recipe.description.substring(0, 120)}${recipe.description.length > 120 ? "..." : ""}</p>
      <div class="recipe-info">
        👤 ${recipe.createdBy}<br>
        🕒 ${createdAt}
      </div>
    `;

    recipesContainer.appendChild(card);
  });
}

// ✅ Search functionality
searchInput.addEventListener("input", (e) => {
  const searchText = e.target.value.toLowerCase().trim();

  const filteredRecipes = allRecipes.filter((r) =>
    r.title.toLowerCase().includes(searchText)
  );

  displayRecipes(filteredRecipes);
});

// ✅ Initialize page
loadRecipes();
