# 🌳 Nested Cards Tree UI

A modern **React-based Nested Cards (Tree View) application** that allows users to dynamically create and manage hierarchical parent–child structures. The UI is clean, minimal, and inspired by professional project management tools.

---

## 🚀 Features

- ➕ Add unlimited **root cards**
- 🌿 Create **nested child cards** at any depth
- 🔁 Expand / collapse child nodes
- 📊 Displays **level depth and child count**
- 📌 Fixed navbar (always visible)
- 🎨 Clean white UI with subtle shadows
- 🌲 Tree-style vertical & horizontal connectors
- ⚡ Fast and responsive React rendering

---

## 🛠️ Tech Stack

- **Frontend:** React (Hooks)
- **Styling:** Pure CSS
- **State Management:** React `useState`
- **Version Control:** Git & GitHub

---

## 📂 Project Structure

```
src/
├── App.jsx
├── App.css
├── index.js
└── index.css
```

---

## ▶️ How to Run Locally

### 1️⃣ Clone the repository
```bash
git clone https://github.com/narasimha-146/Nested_cards.git
```

### 2️⃣ Navigate to the project folder
```bash
cd Nested_cards
```

### 3️⃣ Install dependencies
```bash
npm install
```

### 4️⃣ Start the application
```bash
npm start
```

The app will run on:  
👉 `http://localhost:5173`

---

## 🧠 Architecture Overview

- Uses a **recursive tree data structure** for cards.
- Each card contains:
  - `id`
  - `title`
  - `children[]`
  - `showchild`
- Cards are rendered recursively for unlimited nesting.
- Tree connectors are drawn using CSS pseudo-elements.
- Navbar remains fixed for better usability during scrolling.

---

## 🔮 Future Enhancements

- ✏️ Editable card titles
- 💾 Save data to LocalStorage or backend
- 🎞️ Expand/collapse animations
- 🖱️ Drag-and-drop reordering
- 🌙 Dark mode

---

## 👤 Author

**Your Name**  
- GitHub: https://github.com/narasimha-146
- LinkedIn: www.linkedin.com/in/varaha-narasimha-rao-chinni

---

## 📄 License

This project is licensed under the **MIT License**.
