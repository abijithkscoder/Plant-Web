# 🌿 FloraVision - Premium Plant Web Application

FloraVision is a sleek, modern, and highly interactive plant exploration and shopping web application. It features a premium glassmorphic UI, a cohesive dark green botanical color palette, and a fully responsive layout.

---

## ✨ Features

- **Modern Glassmorphic UI**: Elegant frosted glass cards with subtle borders and micro-animations on interactive elements.
- **Dynamic Background Design**: A beautiful, clear, full-height botanical plant background spanning from the Hero section through to the Trendy Plants showcase.
- **Custom Branding**: Fully customized vector logo asset rendered seamlessly in both the header and footer.
- **Our Trendy Plants**: Alternating layout card slider displaying curated indoor decorations with prices and actions.
- **Top Selling Plants**: A grid display of top plants, complete with rating stars, descriptions, and add-to-cart functionality.
- **Responsive Navigation**: A sticky glassmorphic header with a transparent background that transforms on scroll, equipped with an interactive search drawer and an off-screen mobile drawer menu.

---

## 🛠️ Tech Stack

- **Framework**: [React 19](https://react.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Build Tool & Bundler**: [Vite 8](https://vite.dev/)
- **Styling**: Vanilla CSS (Custom tokens, layout systems, responsive grids)
- **Icons**: [React Icons](https://react-icons.github.io/react-icons/) (Io5, Hi, Ci)

---

## 📂 Project Structure

```text
plant project/
├── public/                 # Static assets (Favicons, SVG icons)
├── src/
│   ├── assets/             # Media and icon assets
│   │   ├── icons/          # Logo and vector illustrations
│   │   └── images/         # Plant photos, hero images, and page background
│   ├── components/         # Reusable React components (Navbar, Footer, HeroBanner, etc.)
│   ├── data/               # Structured data files (plants.ts, testimonials.ts)
│   ├── pages/              # Page views (Home.tsx)
│   ├── App.tsx             # Root application wrapper
│   ├── index.css           # Global CSS variables, resets, and layout utility classes
│   └── main.tsx            # App entry point
├── package.json            # Scripts & project dependencies
└── tsconfig.json           # TypeScript configuration details
```

---

## 🚀 Setup & Installation

Follow these steps to run the application locally on your machine.

### 1. Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed (version 18+ recommended).

### 2. Clone the Repository
```bash
git clone https://github.com/abijithkscoder/Plant-Web.git
```

### 3. Navigate into the Project Directory
The actual React/Vite source code is located inside the inner `plant project` folder. You **must** change directory into it before running npm commands:
```bash
cd "Plant-Web/plant project"
```

### 4. Install Dependencies
```bash
npm install
```

### 5. Start the Local Development Server
```bash
npm run dev
```
Once started, the server will output the local link (typically **http://localhost:5173/**). Open it in your browser to view the live site.

### 6. Build for Production
To generate a production-ready optimized build bundle (output folder is `dist/`):
```bash
npm run build
```

### 7. Preview Production Build
```bash
npm run preview
```

---

## 🎨 Design Customizations

The styling rules are defined globally inside `src/index.css` using CSS custom properties (variables) for theme consistency:

```css
:root {
  --bg: #0c140d;          /* Base dark green background */
  --text: #c2d1c6;        /* Light muted green text */
  --accent: #52b788;      /* Primary botanical green */
  --gold: #C5A880;        /* Premium gold accents */
  --bg-card: rgba(18, 30, 18, 0.65); /* Frosted glass card fill */
}
```
Feel free to modify these tokens to instantly update the overall look and feel of the website!
