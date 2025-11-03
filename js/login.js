import { auth } from "./firebase.js";
import { signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

const loginBtn = document.getElementById("loginBtn");
const message = document.getElementById("message");

loginBtn.addEventListener("click", async () => {
  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value.trim();

  if (!email || !password) {
    message.textContent = "⚠️ Please fill all fields!";
    message.style.color = "orange";
    return;
  }

  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    message.textContent = `✅ Welcome back, ${user.email}!`;
    message.style.color = "green";

    setTimeout(() => {
      window.location.href = "index.html";
    }, 1500);
  } catch (error) {
    message.textContent = "❌ " + error.message;
    message.style.color = "red";
  }
});
