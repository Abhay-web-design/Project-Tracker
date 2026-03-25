# 📌 Project Tracker (Kanban, List & Timeline Views)

A responsive task management application built using **React + TypeScript + Zustand**, featuring multiple views, real-time filtering, and custom drag-and-drop functionality.

---

## 🚀 Live Demo

https://project-tracker01.netlify.app/

---

## 📂 Features

### 🔹 Three Views (Same Data)

* **Kanban Board**

  * Four columns: To Do, In Progress, In Review, Done
  * Drag & drop tasks between columns
  * Task cards show:

    * Title
    * Assignee initials
    * Priority (color-coded)
    * Due date

* **List View**

  * Tabular layout of all tasks
  * Clean formatting with priority and status badges

* **Timeline / Gantt View**

  * Tasks displayed on a horizontal timeline
  * Each task shown as a bar based on due date
  * Today’s date marked with a vertical line

---

### 🔹 Filters

* Filter tasks by:

  * Status
  * Priority
  * Assignee
  * Due date
* Filters update instantly across all views
* Dynamic filter options based on available task data

---

### 🔹 Drag and Drop (Custom Implementation)

* Built using native browser drag events (no external libraries)
* Tasks can be moved between Kanban columns
* Updates task status in real time

---

### 🔹 UI/UX Enhancements

* Color-coded priority badges (Low, Medium, High, Critical)
* Status badges for better readability
* Empty states for better user experience
* Responsive layout for desktop and tablet

---

## 🛠️ Tech Stack

* **Frontend:** React + TypeScript
* **State Management:** Zustand
* **Styling:** Tailwind CSS
* **Build Tool:** Vite

---

## 🧠 State Management Decision

I chose **Zustand** for state management because:

* It provides a simple and lightweight API
* Avoids boilerplate compared to Redux
* Makes global state (tasks + filters) easy to manage
* Ensures consistent data across multiple views

---

## ⚙️ Project Structure

```
src/
 ├── components/
 │    ├── Navbar
 │    ├── FilterBar
 │    ├── TaskCard
 │    ├── ColumnBar
 │    └── KanbanHeader
 │
 ├── views/
 │    ├── KanbanBoard
 │    ├── List
 │    └── TimeLine
 │
 ├── store/
 │    └── useTaskStore.ts
 │
 ├── utils/
 │    └── generateTasks.ts
 │
 ├── App.tsx
 └── main.tsx
```

---

## 📊 Data Handling

* Tasks are generated using a custom data generator
* Includes:

  * Random titles
  * Assignees
  * Priority levels
  * Status
  * Due dates
* Ensures realistic test data for UI and filtering

---

## 🎯 Challenges & Solutions

### 1. Managing Shared State Across Views

The biggest challenge was ensuring that all three views (Kanban, List, Timeline) reflected the same data instantly.
This was solved using a centralized Zustand store.

---

### 2. Implementing Drag and Drop Without Libraries

Drag-and-drop was implemented using native browser events.
Handling state updates and drop targets required careful event management.

---

### 3. Real-Time Filtering

Filtering needed to update instantly across all views.
This was handled by storing filters globally and computing filtered data inside components.

---

## 🔮 Future Improvements

If given more time, I would:

* Add virtual scrolling for large datasets
* Improve drag-and-drop UX (animations, placeholders)
* Add sorting functionality in List view
* Implement URL-based filter persistence
* Add real-time collaboration features

---

## 🧪 Setup Instructions

```bash
# Clone the repository
git clone https://github.com/Abhay-web-design/Project-Tracker

# Install dependencies
npm install

# Run development server
npm run dev
```

---

## 📸 Lighthouse Report

<img width="1919" height="1076" alt="Screenshot 2026-03-25 171912" src="https://github.com/user-attachments/assets/08a86e0c-10c2-4a50-9ad1-547562bf142c" />


---

## 📌 Conclusion

This project demonstrates:

* Component-based architecture
* State management using Zustand
* Multi-view synchronization
* Interactive UI with drag-and-drop

---

## 👤 Author

Abhay Chauhan
