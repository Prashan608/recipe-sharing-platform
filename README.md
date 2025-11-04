# 🍽️ Recipe Sharing Platform

A **fully responsive web application** where food enthusiasts can explore, add, and save recipes.
Built using **HTML, CSS, JavaScript, and Firebase**, this platform allows users to authenticate, browse, and manage their favorite recipes seamlessly.

---

## 🌐 Live Demo

🔗 **Visit App:** [https://your-netlify-link.netlify.app](https://your-netlify-link.netlify.app)
*(Replace this with your actual Netlify link once deployed)*

---

## 🧩 Overview

The **Recipe Sharing Platform** enables users to:

* Browse recipes (from API + user submissions)
* Add their own custom recipes
* Save favorites using LocalStorage
* Authenticate securely via Firebase

---

## ✨ Features

### 👥 User Authentication

* Secure Login and Signup using Firebase Authentication
* Dynamic user greeting on login
* “Add Recipe” button visible only to logged-in users
* Smooth Logout with redirect

### 🍲 Explore Recipes

* Browse all recipes from API + user submissions
* View detailed recipe information (image, category, ingredients, instructions)
* Search and filter support

### ❤️ Favorites

* Save favorite recipes locally using LocalStorage
* Prevent duplicate entries
* Persistent favorites even after reload

### ➕ Add Recipe

* Add your own custom recipes (title, ingredients, instructions, image)
* Data stored in Firebase Firestore
* Instantly visible on Explore page

### 📖 Recipe Details

* Detailed view of selected recipe
* Includes “Add to Favorites” interactive button

### 📱 Responsive UI

* Mobile-friendly modern design
* Global navigation + hamburger menu
* Clean UI using reusable `global.css`

---

## 📸 Project Preview

| Home Page                              | Recipe Details | Add Recipe | Favorites |
| -------------------------------------- | -------------- | ---------- | --------- |
| *(Add screenshots here once deployed)* |                |            |           |

---

## 🗂️ Folder Structure

```
📁 Recipe-Sharing-Platform/
│
├── index.html
├── explore.html
├── favorites.html
├── addRecipe.html
├── recipeDetails.html
├── about.html
├── contact.html
│
├── css/
│   ├── style.css
│   ├── global.css
│   ├── explore.css
│   ├── recipeDetails.css
│   ├── contact.css
│
├── js/
│   ├── index.js
│   ├── explore.js
│   ├── favorites.js
│   ├── addRecipe.js
│   ├── recipeDetails.js
│   ├── contact.js
│   ├── firebase.js
│
├── images/
│   ├── logo.png
│   ├── preview-home.png
│   ├── preview-details.png
│   ├── preview-add.png
│   ├── preview-fav.png
│
└── README.md
```

---

## 🛠️ Technologies Used

| Category            | Technology                    |
| ------------------- | ----------------------------- |
| **Frontend**        | HTML5, CSS3, JavaScript (ES6) |
| **Backend / Auth**  | Firebase Authentication       |
| **Database**        | Firebase Firestore            |
| **Hosting**         | Netlify                       |
| **Storage**         | LocalStorage                  |
| **Version Control** | Git & GitHub                  |

---

## ⚙️ Setup Instructions

### 1️⃣ Clone Repository

```bash
git clone https://github.com/Prashan608/recipe-sharing-platform.git
cd recipe-sharing-platform
```

### 2️⃣ Configure Firebase

* Go to [Firebase Console](https://console.firebase.google.com)
* Enable **Authentication (Email/Password)**
* Enable **Firestore Database**
* Copy your config keys and paste them into `js/firebase.js`

Example:

```javascript
// firebase.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_BUCKET",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
```

### 3️⃣ Run Locally

* Open `index.html` directly in your browser
  or
* Use **VS Code Live Server Extension**

---

## 🌍 Deployment (Netlify)

1. Go to [https://app.netlify.com](https://app.netlify.com)
2. Click **“Add new site” → “Import an existing project”**
3. Connect your **GitHub repository**
4. **Branch to deploy:** `main`
5. **Build command:** *(leave blank)*
6. **Publish directory:** `.`
7. Click **“Deploy site”**

🎉 Your live app will be available at
`https://your-project-name.netlify.app`

---

## 🧠 Learning Outcomes

* Firebase Authentication & Firestore Integration
* Modular JavaScript project structure
* Dynamic DOM manipulation
* LocalStorage data persistence
* Responsive Web Design principles

---

## 👨‍💻 Developer

**Prashant Mishra**
📍 Delhi, India
💼 Aspiring Full Stack Web Developer (Masai School Student)

🔗 **GitHub:** [https://github.com/Prashan608](https://github.com/Prashan608)
🔗 **LinkedIn:** [www.linkedin.com/in/prashant-mishra-635840258](https://www.linkedin.com/in/prashant-mishra-635840258)

---

## 📜 License

This project is licensed under the **MIT License** — feel free to use and improve it.

---
