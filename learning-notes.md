# React-Learning

## Week01 - Wed:

### 1. What is React or JSX?

In traditional web development, we kept logic (JavaScript) and markup (HTML) in separate files. However, in React, logic and UI are closely connected, so they live together in the same place. JSX is a syntax extension for JavaScript that lets you write HTML-like markup inside a JavaScript file.

#### The 3 Golden Rules of JSX

1. **Return a single root element:**
   If you want to return multiple elements from a component, you must wrap them in a single parent tag (like a `<div>`) or an empty tag called a Fragment (`<>` ... `</>`). Why? Under the hood, JSX is transformed into plain JavaScript objects, and a function cannot return two separate objects at the same time without wrapping them in one container.

2. **Close all the tags:**
   JSX requires tags to be explicitly closed. Self-closing tags like `<img>` or `<br>` in standard HTML must become `<img />` and `<br />` in JSX.

3. **camelCase almost everything:**
   Since JSX turns into JavaScript, attributes become keys of JavaScript objects. Reserved words like `class` cannot be used. Instead, we write:

- `className` instead of `class`
- `onClick` instead of `onclick`
- Inline styles are written as JavaScript objects with camelCase properties: `style={{ backgroundColor: 'black', color: 'white' }}`

#### 2. JavaScript in JSX with Curly Braces `{ }`

In the React docs, this section is called _JavaScript in JSX with Curly Braces_. Whenever you want to use a JavaScript variable, do a quick calculation, or call a function inside your JSX markup, just put it inside curly braces `{ }`.

#### Question: Why does React need `key` and why do we sometimes use `index`?

React uses a **Virtual DOM** to update the webpage efficiently. When a list changes (for example, you delete an item, add a new one, or reorder them), React needs to know which specific item changed.

Without a `key`, React has no way to tell the items apart. It might have to re-render the entire list from scratch every time something tiny changes, which is slow. With a `key`, React can instantly find the exact item that changed and update only that part of the screen.

In the `.map()` callback function, the second parameter (usually named `index`) is the position number of the item in the array:

- The first item has an index of 0.
- The second item has an index of 1.
- The third item has an index of 2, and so on.

When you pass `key={index}`, you are telling React: _"Identify this element by its current position number in the array."_

> **Good Practice Note:** Using `index` as a `key` is fine for simple, static lists. However, if items can be added at the start, removed, or reordered, using a unique `id` (like `user.id`) is much safer so React does not mix up items.

## Week01 - Thu&Fri:

### What is a Component?

In **React**, an application is split into small, independent pieces called **Components**.

A **component** is essentially a JavaScript function that returns **JSX** (markup).

Naming rule:

- React components must always start with a **capital letter** (e.g., `ProfileCard`, not `profileCard`).
- If it starts with a **lowercase letter**, React thinks it is a **normal HTML tag** like `<div>` or `<span>`.

### What are Props?

If components are like independent UI building blocks, **Props** (short for _properties_) are how you pass data between them.

- Think of **props** like arguments passed to a JavaScript function.
- The parent component passes data down to the child component so the child can display it dynamically.
- You can destructure props directly in the function parameters (for example, `function ProductCard({ title, price })`) to keep your code clean and easy to read.

## Week02 - Tue: Core Concepts of `useState`

### 1. Why `useState` Matters

- **No Manual DOM Updates:** Unlike Vanilla JS, we do not select HTML elements or update the screen manually.
- **Component Memory:** Regular variables reset on every render, while `useState` keeps the data safe in memory.
- **Automatic Re-render:** Whenever the state changes via its setter function, React automatically re-runs the component to update the UI.

### 2. Rules of Updating State

- **Never Mutate Directly:** Changing a state variable directly (like `count = 1`) will not trigger a re-render. Always use the setter function (`setCount`).
- **Asynchronous Updates:** React updates state in batches, not immediately on the same line.
- **When to Use a Callback (`prev`):** If the new state depends on the previous state (like a counter or toggling a boolean), pass a callback function (`prev => !prev`). This guarantees you are using the latest value.
- **When to Pass Value Directly:** If the new state is completely independent of the old value (like resetting to zero or saving text from an input), pass the new value directly.

### 3. Controlled Inputs (Data Flow)

- **Single Source of Truth:** In React, the state controls the `<input>`, not the DOM.
- **Two-Way Flow:**
  1. Typing in the input triggers `onChange`, which updates the state.
  2. The updated state triggers a re-render, updating the input's `value` and any other text connected to that state on the screen.

## Week02 - Sun: Immutability, `useEffect`, and Live Search

### 1. Immutability & The Spread Operator (`...`)

- **Never Mutate State Directly:** In React, we must never modify an array or object inside state directly (for example, using `.push()` or changing a property directly).
- **Why Reference Matters:** React checks if the memory reference changed to decide whether to re-render the screen. Mutating an array keeps the same reference, so React ignores the update.
- **How to Update Safely:** Always create a brand-new copy of the array or object using the spread operator (`...`), apply your changes to the copy, and pass it to the setter function (for example, `setUsers(prev => [newUser, ...prev])`).

### 2. The `useEffect` Hook (Side Effects & APIs)

- **What Are Side Effects?** Actions that happen outside of normal UI rendering, such as fetching data from an API, working with `localStorage`, or setting timers.
- **Preventing Infinite Loops:** Calling `fetch` directly inside a component causes it to run on every re-render. `useEffect` lets us control **when** that code runs.
- **The Dependency Array (`[]`):**
  - **Empty array `[]`:** The effect runs **only once** when the component first loads (ideal for initial API calls).
  - **With values `[search]`:** The effect re-runs every time one of those values changes.

### 3. Live Search & Filtering Without Mutating State

- To build live search, we keep the original list safe in state and create a filtered array using `.filter()` before rendering.
- Converting both the search text and the item text to lowercase with `.toLowerCase()` makes the search case-insensitive.
- If no items match the search, we can show a friendly message like _"No users found."_

## Week03 - Tue: Routing in React (`react-router-dom`)

### 1. SPA vs. MPA & Why We Use React Router

- In a traditional **Multi-Page Application (MPA)**, clicking a link reloads the whole page from the server and resets React state in memory.
- In a **Single Page Application (SPA)**, there is one main HTML file, and **React Router** changes what is shown on the screen based on the URL without reloading the page.

### 2. Setup and Route Definitions

- Install the package with `npm install react-router-dom`.
- Wrap the app in `<BrowserRouter>` (usually in `main.jsx`) so React can watch URL changes.
- In `App.jsx`, put shared UI like `<Navbar />` outside `<Routes>`, and put page components inside `<Routes>` using `<Route path="..." element={<Page />} />`.
- Use `<Route path="*" element={<NotFound />} />` as a catch-all page when a user visits a URL that does not exist.

### 3. Navigation with `<Link>`, `<NavLink>`, and `useNavigate`

- **Never use `<a href="...">` for internal links:** It causes a full page reload.
- **`<Link to="...">`:** Moves between routes without reloading the page.
- **`<NavLink to="...">`:** Like `<Link>`, but knows if the route is currently active (`isActive`), which is great for highlighting the active menu item.
- **`useNavigate()`:** A hook used to change pages from JavaScript code after an action (for example, `navigate("/products")` or `navigate(-1)` to go one step back).

### 4. Dynamic Routes & `useParams`

- Dynamic routes use a colon in the path, such as `/products/:id`, so one component can show details for many items.
- Inside the page component, call `const { id } = useParams()` to read the dynamic value from the URL and find the matching item.

### 5. Layout Routes & `<Outlet />`

- In React Router, `<Outlet />` is a special component used inside a **Layout Route** to render the active **Child Route** element.
- Instead of repeating shared UI like `<Navbar />` on every page, we place shared elements in a layout component (such as `MainLayout.jsx`) and put `<Outlet />` where the page content should change.
- In `App.jsx`, we wrap shared pages inside `<Route element={<MainLayout />}>` and place pages with a different layout—like `<Route path="*" element={<NotFound />} />`—outside that layout route.
