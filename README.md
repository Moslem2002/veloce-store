# 🚴‍♂️ Veloce Store — Road Cycling & Gear E-Commerce App

**Veloce Store** (_Veloce_, Italian for "fast") is a modern, responsive Single Page Application (SPA) built for road cycling enthusiasts.

> 💡 **Learning Journey Note:** This project is being built hands-on as part of my structured journey into mastering **React** and **Modern/Advanced JavaScript**. Rather than relying on passive tutorials, every feature in this repository is architected and implemented step-by-step to apply core frontend engineering concepts in a real-world e-commerce scenario.

---

## ✨ Key Features

- **Fast Client-Side Routing (SPA):** Seamless navigation between pages (`/`, `/products/:id`, `/cart`, `/wishlist`, and a custom `404` page) without full browser reloads.
- **Dynamic Product Catalog:** Fetches product data asynchronously with realistic loading states and error handling.
- **Smart Search & Multi-Filtering:**
  - Live search with **Debouncing** to optimize performance while typing.
  - Category filtering (Road Bikes, Helmets, Apparel, Components) and price sorting.
- **Detailed Product Views:** Dynamic product pages displaying technical specifications (frame size, weight, groupset, ratings) using defensive coding practices.
- **Persistent Shopping Cart & Wishlist:**
  - Real-time cart badge counter in the navigation bar.
  - Add/remove items, adjust quantities, apply promo codes, and view instant total price calculations.
  - Full state persistence via `localStorage` so user selections survive page reloads.

---

## 🛠️ Tech Stack & Concepts Practiced

### Frontend & Styling

- **React** (Vite)
- **React Router DOM** (`BrowserRouter`, `Routes`, `Route`, `NavLink`, `useParams`, `useNavigate`)
- **Tailwind CSS** (Utility-first responsive UI design)

### React Architecture & Hooks

- Component-based architecture & strict **State Immutability**
- `useState` & `useEffect` for side effects and data fetching
- **Context API** (`createContext`, `useContext`) to eliminate prop drilling
- **Custom Hooks** (e.g., `useLocalStorage`) for reusable logic
- `useReducer` & `useMemo` for predictable state transitions and render optimization

### Advanced JavaScript

- Asynchronous JS (`Promises`, `async/await`, `try/catch`)
- Array manipulation methods (`.filter()`, `.find()`, `.map()`, `.reduce()`, `.some()`, `.sort()`)
- Defensive programming with **Optional Chaining (`?.`)** and **Nullish Coalescing (`??`)**
- Performance optimization using **Closures** and **Debouncing**

---

## 🚀 Getting Started

To run this project locally on your machine:

1. **Clone the repository:**

   ```bash
   git clone https://github.com/Moslem2002/veloce-store.git
   cd veloce-store
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

---

## 🗺️ Development Roadmap

- [x] **Phase 1:** Project setup, Routing architecture, Navbar, and Product Catalog with filtering
- [ ] **Phase 2:** Dynamic Product Details page (`useParams`) & defensive data handling
- [ ] **Phase 3:** Global Shopping Cart (`Context API`) & `useLocalStorage` custom hook
- [ ] **Phase 4:** Advanced cart actions (`useReducer`), Promo codes, Wishlist, and Debounced search
