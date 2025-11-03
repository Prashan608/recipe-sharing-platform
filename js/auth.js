// js/auth.js
import { auth } from "./firebase.js";
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword,
  signOut
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

const signupBtn = document.getElementById("signupBtn");
const loginBtn = document.getElementById("loginBtn");
const message = document.getElementById("message");

// ✅ Handle Signup
if (signupBtn) {
  signupBtn.addEventListener("click", async () => {
    const email = document.getElementById("signupEmail").value.trim();
    const password = document.getElementById("signupPassword").value.trim();

    if (!email || !password) {
      message.textContent = "⚠️ Please enter both email and password.";
      return;
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      message.textContent = `✅ Signup successful! Welcome ${userCredential.user.email}`;
      setTimeout(() => window.location.href = "recipe.html", 1500);
    } catch (error) {
      message.textContent = `❌ Error: ${error.message}`;
    }
  });
}

// ✅ Handle Login
if (loginBtn) {
  loginBtn.addEventListener("click", async () => {
    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value.trim();

    if (!email || !password) {
      message.textContent = "⚠️ Please enter both email and password.";
      return;
    }

    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      message.textContent = `✅ Login successful! Welcome back ${userCredential.user.email}`;
      setTimeout(() => window.location.href = "recipe.html", 1500);
    } catch (error) {
      message.textContent = `❌ Error: ${error.message}`;
    }
  });
}

// ✅ (Optional) Handle Logout if you add logout button later
const logoutBtn = document.getElementById("logoutBtn");
if (logoutBtn) {
  logoutBtn.addEventListener("click", async () => {
    try {
      await signOut(auth);
      alert("👋 Logged out successfully!");
      window.location.href = "index.html";
    } catch (error) {
      console.error("Logout error:", error.message);
    }
  });
}

