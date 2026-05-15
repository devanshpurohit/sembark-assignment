# LuxeStore | Premium E-commerce Web Application

A sophisticated, high-performance e-commerce platform built with React, TypeScript, and MobX. This application provides a seamless shopping experience with dynamic product filtering, persistent cart management, and a premium dark-mode aesthetic.

## 🚀 Quick Start

### Prerequisites
- **Node.js**: v18.x or higher (Tested on Node v22)
- **npm**: v9.x or higher

### Installation & Setup
1. **Clone the repository**:
   ```bash
   git clone <your-repo-link>
   cd sembark-assignment
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the application**:
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:3000`.

---

## 🛠 Technical Stack

- **Frontend**: React 18 (TypeScript)
- **Build Tool**: Vite (Migrated from CRA for Node 22 compatibility and performance)
- **State Management**: MobX (with Context API for store distribution)
- **Routing**: React Router v6
- **Styling**: Premium Inline CSS (Responsive & Dark Mode)
- **API**: Platzi Fake Store API

---

## 📝 Documented Assumptions & Limitations

### 1. API Multi-Category Filtering
- **Limitation**: The Platzi REST API does not natively support filtering by multiple `categoryId` parameters in a single request (e.g., `?categoryId=1&categoryId=2` returns a 400 error).
- **Solution**: Implemented a parallel fetching logic in `api.ts`. When multiple categories are selected, the app makes simultaneous API calls and merges the results on the client side, ensuring requirement compliance while bypassing API constraints.

### 2. Data Integrity (Broken Images)
- **Assumption**: The Platzi API frequently returns dead image links (e.g., `placeimg.com`).
- **Implementation**: Added a URL sanitization layer and a fallback mechanism. Any dead links are automatically replaced with a premium placeholder from Unsplash to ensure the UI remains visually consistent.

### 3. Component Architecture
- **Requirement**: The task requested React Class Components.
- **Implementation**: Used Class-based components for all core logic (`ProductList`, `ProductDetail`, `Cart`). To maintain compatibility with modern React Router hooks (like `useParams` and `useSearchParams`), I used Functional Wrapper components to bridge the gap.

---

## ✨ Additional Features Implemented

- **Persistent Cart**: The cart state is automatically synchronized with `localStorage`, so your items are saved even after closing the browser.
- **URL Parameter Persistence**: Category filters are synchronized with the URL search parameters. You can share the link, and the filters will be automatically applied on refresh.
- **Vite Migration**: Migrated from the requested CRA to Vite to solve critical compatibility issues with Node 22 and provide a superior developer experience (HMR).
- **Rich Aesthetics**: Implemented a "Luxe" dark-mode theme with glassmorphism effects and modern typography (Google Fonts - Outfit).

---
