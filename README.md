# 🍳 Recipe Filter

A responsive recipe browsing and filtering web application built entirely with **vanilla HTML, CSS, and JavaScript** — no frameworks, no backend. Built as a learning and portfolio project to practice DOM manipulation, dynamic rendering, and state-driven UI logic.

## Features

- 🔍 **Live search** — filter recipes instantly by name or category as you type
- 🎛️ **Multi-filter system** — narrow results by Meal Type, Cuisine, Main Ingredient, and Diet Type, all combinable
- 🌗 **Dark / light mode** — toggle with persistence across page reloads via `localStorage`
- 🖱️ **Clickable recipe cards** — opens a detail modal with full ingredients list and step-by-step instructions
- ⭐ **Ratings, cook time & servings** displayed on every recipe
- 📱 **Fully responsive** — adapts across desktop, tablet, and mobile
- 🧠 **Zero backend** — all recipe data lives in a local JavaScript array, no database or API required

## Tech Stack

- **HTML5** — semantic structure
- **CSS3** — custom properties (CSS variables) for theming, Flexbox & Grid for layout
- **Vanilla JavaScript (ES6+)** — DOM rendering, filtering logic, localStorage, event handling
- **Tabler Icons** — icon set

## Project Structure
recipe-filter/
├── index.html      # Page structure & markup
├── style.css        # Styling, theming, responsive layout
├── script.js        # Rendering, filtering, search, modal & theme logic
├── data.js          # Recipe dataset (array of recipe objects)
└── images/          # Recipe images

## Getting Started

No build step or dependencies required.

1. Clone the repo
```bash
   git clone https://github.com/your-username/recipe-filter.git
```
2. Open `index.html` directly in your browser, or serve it locally:
```bash
   npx serve .
```

## Data Model

Each recipe in `data.js` follows this structure:

```javascript
{
    id: 1,
    title: "Recipe Name",
    category: "Category",
    mealType: "Breakfast | Lunch | Dinner | Snack | Dessert",
    cuisine: "Cuisine Type",
    mainIngredient: "Main Ingredient",
    dietType: "Vegetarian | Vegan | Gluten-Free | Non-Vegetarian",
    cookTime: 30,
    rating: 4.5,
    servings: 4,
    image: "images/1.png",
    ingredients: ["...", "..."],
    steps: ["...", "..."]
}
```

## Learning Goals

This project was built to practice:
- Rendering dynamic UI from a JavaScript data array (no framework)
- Building multi-condition filter logic with array methods (`.filter()`)
- State management using plain JS objects and `localStorage`
- Creating an accessible modal (keyboard `Escape`, overlay click, close button)
- CSS custom properties for a maintainable dark/light theming system

## License

This project is for educational and portfolio purposes.
