# 📝 Todo App (React + Vite)

please ensure:

Node.js ≥ 18

NPM ≥ 9

Port 5173 not in use

## 📖 Overview
This is a **To-do web application** built with **React (Vite)** using **localStorage** for persistence.  
It allows you to **add**, **edit**, **delete**, and **mark tasks as done/undone**, and follows the given Figma-inspired 3-column layout:

- **Left column:** Menu navigation (static)  
- **Middle column:** “Today” list showing all tasks with checkbox and edit icon  
- **Right column:** Task detail panel (used to add or edit tasks)

All data is saved locally so your tasks remain after refreshing the page.

---

## ⚙️ Features
✅ Add a new task with **title** and **optional description**  
✅ Edit task details from the right panel  
✅ Delete a task  
✅ Mark task as **done/undone** (checkbox + strike-through)  
✅ Data persists in **localStorage** under key `todo.items.v1`  
✅ Simple responsive layout with **CSS Modules**  
✅ Accessible form labels and ARIA roles  
✅ Tests using **Vitest** + **React Testing Library**

---

## 🧩 Tech Stack
- **React (Vite)**
- **JavaScript (ES6)**
- **CSS Modules** for styling
- **localStorage** for persistence
- **Vitest** + **Testing Library** for tests

---


---

## 🧰 Setup Instructions

### 1️⃣ Install Dependencies
In the project root, run:
```bash
npm install
npm run dev
Then open your browser at:
http://localhost:5173

This project includes simple tests using Vitest and React Testing Library.

Run tests with:

npm test


You should see Vitest start and run the tests defined in src/tests/.

All tasks are stored in localStorage using a single key:

todo.items.v1