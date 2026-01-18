# Pulse – Task Manager

Pulse is a modern task management application built with **React** and **Vite**.  
The project demonstrates a full understanding of React fundamentals, clean component architecture, state management, data persistence, and thoughtful UX/UI design.

This is **not** a generic Todo List – it was intentionally designed as a small but complete product.

---

## ✨ Features

### Core Functionality
- Add new tasks using input or Enter key
- Mark tasks as completed / active
- Edit tasks using double-click (Enter to save, Escape to cancel)
- Delete individual tasks
- Clear all completed tasks at once
- Filter tasks:
  - All
  - Active
  - Completed
- Active tasks counter
- Persistent storage using `localStorage`

### UX & UI Enhancements
- Unique **Neon Glass** design (single strong visual identity)
- Empty state with user guidance
- Subtle micro-interactions (hover, focus, click feedback)
- Smooth CSS animations for task appearance
- Clean, distraction-free interface

---

## 🛠️ Technologies Used

- **React 19** (Functional Components only)
- **Vite** (Build tool)
- **React Hooks** (`useState`, `useEffect`)
- **CSS (no external UI frameworks)**
- **LocalStorage API**

No external state management libraries or routing libraries were used.

---

## 📁 Project Structure

src/
│
├── components/
│ ├── TodoInput.jsx // Task input and creation
│ ├── TodoList.jsx // Task collection rendering + empty state
│ ├── TodoItem.jsx // Single task logic (edit, toggle, delete)
│ ├── FilterBar.jsx // Filter controls (All / Active / Completed)
│ └── TodoFooter.jsx // Active counter + clear completed
│
├── App.jsx // Main state owner and application logic
├── main.jsx // Application entry point
└── index.css // Global styling and animations

yaml

---

## 🧠 Architecture & Data Flow

- **Single source of truth**  
  All task data (`todos`) is stored in `App.jsx`.

- **Props flow downward**  
  Data is passed from `App` to child components.

- **Events flow upward**  
  User actions (add, edit, delete, toggle) are handled via callback props.

- **Derived state**  
  Filters and counters are calculated during render instead of being stored.

This follows React best practices and avoids duplicated or unnecessary state.

---

## 💾 LocalStorage Persistence

- Tasks are loaded from `localStorage` on initial render using `useEffect`
- Tasks are saved automatically whenever the state changes
- This ensures data persistence between browser sessions

Example:

```js
useEffect(() => {
  localStorage.setItem("todos", JSON.stringify(todos));
}, [todos]);
🎨 Design Decisions
A single strong visual identity was chosen instead of a Dark/Light toggle
to keep the UX focused and consistent.

No UI frameworks were used to demonstrate CSS and layout knowledge.

Micro-interactions were added to improve usability without distracting
from the core functionality.

▶️ Running the Project Locally
bash
Copy code
npm install
npm run dev
Then open the URL shown in the terminal (usually http://localhost:5173).

⚠️ Known Limitations
No backend – data is stored locally in the browser

No user authentication

Designed for single-user usage

These limitations are intentional and aligned with the project scope.

📌 Summary
This project demonstrates:

Clean React architecture

Proper state management

Thoughtful UI/UX design

Persistent data handling

Attention to detail beyond basic requirements

Pulse represents a small but complete product, not just a course exercise.

👤 Author
Developed by Rom Avitan
As part of an academic React project