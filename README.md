# 📊 News Dashboard

A modern, responsive News Dashboard built using **React, Redux Toolkit, Tailwind CSS, and Vite**.  
The application fetches real-time news articles, supports drag-and-drop reordering, favorites management, dark mode, and persistent state storage.

---

## 🚀 Features

### 📰 News Feed
- Fetches real-time articles from NewsAPI
- Pagination with **Load More**
- Debounced search functionality
- Error handling for failed requests

### 🎯 Drag & Drop Reordering
- Smooth drag-and-drop using Framer Motion
- Reorder articles dynamically
- Persist order even after page refresh

### ❤️ Favorites Management
- Add / Remove favorites
- Favorites stored in Redux global state
- Dedicated Favorites section

### 🌙 Dark Mode
- Toggle between Light and Dark theme
- Tailwind CSS dark mode support

### 💾 Local Storage Persistence
- Persist reordered feed
- Maintain state across refresh

---

## 🛠 Tech Stack

- **Frontend:** React (with Vite)
- **State Management:** Redux Toolkit
- **Styling:** Tailwind CSS
- **Animations & Drag:** Framer Motion
- **API:** NewsAPI
- **Build Tool:** Vite

---

## 📁 Project Structure

```
src/
│
├── components/
│   ├── layout/
│   │   ├── Sidebar.jsx
│   │   └── Header.jsx
│   │
│   └── feed/
│       └── ContentCard.jsx
│
├── pages/
│   └── Dashboard.jsx
│
├── redux/
│   ├── store.js
│   └── slices/
│       ├── favoritesSlice.js
│       └── themeSlice.js
│
├── services/
│   └── newsApi.js
│
└── main.jsx
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the Repository

```bash
git clone <your-repo-url>
cd news-dashboard
```

### 2️⃣ Install Dependencies

```bash
npm install
```

### 3️⃣ Create Environment File

Create a `.env` file in the root directory:

```
VITE_NEWS_API_KEY=your_api_key_here
```

You can get your API key from:
https://newsapi.org

### 4️⃣ Run the Project

```bash
npm run dev
```

App will run at:

```
http://localhost:5173
```


## 🎨 UI Highlights

- Responsive grid layout
- Clean modern card design
- Smooth animations
- Mobile-friendly

---

## 🔮 Future Improvements

- Move API fetching to Redux async thunks
- Add unit & integration tests
- Add trending API integration
- Improve skeleton loading animations
- Add user authentication
- Deploy on Vercel / Netlify

---

## 📌 Learning Outcomes

This project demonstrates:

- React component architecture
- Redux global state management
- Async data handling
- UI/UX best practices
- Persistent state logic
- Drag-and-drop implementation
- Production-level project structuring

---

## 👨‍💻 Author

S Hemavathi 
Frontend Developer
