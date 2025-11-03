import { db, auth } from "./firebase.js";
import { collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-firestore.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-auth.js";

// HTML elements
const saveRecipeBtn = document.getElementById("saveRecipeBtn");
const titleInput = document.getElementById("title");
const descriptionInput = document.getElementById("description");
const message = document.getElementById("message");

let currentUser = null;

// ✅ Check user authentication status
onAuthStateChanged(auth, (user) => {
  if (user) {
    currentUser = user;
  } else {
    // Redirect if not logged in
    window.location.href = "login.html";
  }
});

// ✅ Function to save recipe
async function saveRecipe() {
  const title = titleInput.value.trim();
  const description = descriptionInput.value.trim();

  // Validation
  if (!title || !description) {
    showMessage("Please fill out all fields.", "error");
    return;
  }

  try {
    // Save recipe to Firestore
    await addDoc(collection(db, "recipes"), {
      title: title,
      description: description,
      createdBy: currentUser.email,
      userId: currentUser.uid,
      createdAt: serverTimestamp(),
    });

    showMessage("✅ Recipe saved successfully!", "success");

    // Clear inputs
    titleInput.value = "";
    descriptionInput.value = "";

  } catch (error) {
    console.error("Error saving recipe:", error);
    showMessage("❌ Failed to save recipe. Try again.", "error");
  }
}

// ✅ Function to show messages
function showMessage(text, type) {
  message.textContent = text;
  message.style.color = type === "success" ? "#27ae60" : "#e74c3c";
  message.style.fontWeight = "500";

  setTimeout(() => {
    message.textContent = "";
  }, 3000);
}

// ✅ Button event
saveRecipeBtn.addEventListener("click", saveRecipe);
