const addRecipeForm = document.getElementById("addRecipeForm");

addRecipeForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const title = document.getElementById("title").value.trim();
  const category = document.getElementById("category").value;
  const ingredients = document
    .getElementById("ingredients")
    .value.split(",")
    .map((i) => i.trim());
  const instructions = document.getElementById("instructions").value.trim();
  const image = document.getElementById("image").value.trim();

  if (!title || !category || !ingredients.length || !instructions || !image) {
    alert("Please fill out all fields!");
    return;
  }

  const newRecipe = {
    id: Date.now(),
    title,
    category,
    image,
    ingredients,
    instructions,
  };

  // ✅ Save to localStorage
  const storedRecipes = JSON.parse(localStorage.getItem("userRecipes")) || [];
  storedRecipes.push(newRecipe);
  localStorage.setItem("userRecipes", JSON.stringify(storedRecipes));

  alert("✅ Recipe added successfully!");
  addRecipeForm.reset();
  window.location.href = "explore.html";
});
