import { auth } from "./firebase.js";
import { onAuthStateChanged, signOut } 
  from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

const userEmail = document.getElementById("userEmail");
const logoutBtn = document.getElementById("logoutBtn");
const loginLink = document.getElementById("loginLink");
const signupLink = document.getElementById("signupLink");
const addRecipeLink = document.getElementById("addRecipeLink"); // ✅ Add this line

// ✅ Check if user is logged in
onAuthStateChanged(auth, (user) => {
  if (user) {
    // ✅ Logged-in user
    userEmail.textContent = `👋 Hello, ${user.email.split("@")[0]}`;
    logoutBtn.style.display = "inline-block";
    loginLink.style.display = "none";
    signupLink.style.display = "none";

    // ✅ Show Add Recipe link
    if (addRecipeLink) addRecipeLink.style.display = "inline-block";
  } else {
    // ❌ Guest user
    userEmail.textContent = "Welcome, Guest!";
    logoutBtn.style.display = "none";
    loginLink.style.display = "inline-block";
    signupLink.style.display = "inline-block";

    // ✅ Hide Add Recipe link
    if (addRecipeLink) addRecipeLink.style.display = "none";
  }
});

// ✅ Logout Functionality
logoutBtn.addEventListener("click", async () => {
  try {
    await signOut(auth);
    alert("You’ve been logged out successfully!");
    window.location.href = "login.html";
  } catch (error) {
    console.error("Logout error:", error);
    alert("Error logging out. Please try again.");
  }
});





// import { auth } from "./firebase.js";
// import { onAuthStateChanged, signOut } 
//   from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

// const userEmail = document.getElementById("userEmail");
// const logoutBtn = document.getElementById("logoutBtn");
// const loginLink = document.getElementById("loginLink");
// const signupLink = document.getElementById("signupLink");

// // ✅ Check if user is logged in
// onAuthStateChanged(auth, (user) => {
//   if (user) {
//     // Logged-in user
//     userEmail.textContent = `👋 Hello, ${user.email.split("@")[0]}`;
//     logoutBtn.style.display = "inline-block";
//     loginLink.style.display = "none";
//     signupLink.style.display = "none";
//   } else {
//     // No user logged in
//     userEmail.textContent = "Welcome, Guest!";
//     logoutBtn.style.display = "none";
//     loginLink.style.display = "inline-block";
//     signupLink.style.display = "inline-block";
//   }
// });

// // ✅ Logout Functionality
// logoutBtn.addEventListener("click", async () => {
//   try {
//     await signOut(auth);
//     alert("You’ve been logged out successfully!");
//     window.location.href = "login.html";
//   } catch (error) {
//     console.error("Logout error:", error);
//     alert("Error logging out. Please try again.");
//   }
// });
