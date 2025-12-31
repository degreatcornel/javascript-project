# RecipeHub - Recipe Management Platform

> A comprehensive recipe discovery and management platform project for mastering HTML, CSS, and JavaScript fundamentals with real-world API integration.

## 📚 Project Overview

**RecipeHub** is a fully functional recipe platform where users can browse recipes, add new recipes, leave comments, and filter by categories. 

## 📋 Requirements

You are required to:

1. **Build this app and style it** as shown in the existing codebase
2. **Make it functional with JavaScript** and interact with data from a server
3. **Make it fully responsive** to other screen sizes

## 🎯 Learning Objectives

By completing this project, you will strengthen your abilities on:

- ✅ **DOM manipulation** and dynamic content rendering
- ✅ **async operations** with Fetch API and promises
- ✅ **CRUD operations** with a REST API
- ✅ **UI components** (Carousel, Modal, Toast, Accordion)
- ✅ **application state** and data relationships
- ✅ **responsive layouts** with CSS Grid and Flexbox
- ✅ **form validation** and user input
- ✅ **filtering, searching, and sorting** algorithms
- ✅ **comment systems** and dynamic interactions

---

## 🌟 Features by Page

### 🏠 Landing Page (`index.html`)

#### Visual Features
- Hero section with animated background and call-to-action
- Featured recipes carousel (auto-play with manual controls)
- Statistics section showing recipe and user counts
- "How It Works" FAQ ac **cordion**
- Newsletter subscription form
- Footer with navigation links

#### Implementation Checklist
- [ ] Load and display 5 featured recipes in carousel
- [ ] Implement working carousel with auto-play and pagination dots
- [ ] Display dynamic statistics (recipes count, users, categories, comments)
- [ ] Create functional accordion (one section open at a time)
- [ ] Add smooth scroll to section links
- [ ] Handle carousel pause on hover
- [ ] Validate and submit newsletter email

### 🍳 Recipes Page (`recipes.html`)

#### Visual Features
- Search bar for real-time filtering
- Multiple category filter buttons (All, Breakfast, Lunch, Dinner, Dessert, Snack, Beverage, Appetizer, Salad)
- Sort dropdown (Newest First, Oldest First, Name A-Z, Name Z-A)
- Recipe grid with images and metadata
- Add recipe modal with multi-step instructions
- Empty state when no recipes found
- Loading spinner during data fetch
- Toast notifications for actions

#### API Endpoints Used
- `GET /recipes` - Fetch all recipes
- `POST /recipes` - Create new recipe
- `GET /comments` - Get all comments

#### Implementation Checklist
- [ ] Load and display all recipes in grid
- [ ] Implement debounced search (filters as you type)
- [ ] Add category filter buttons (9 categories)
- [ ] Implement sorting (newest, oldest, name ascending, name descending)
- [ ] Show recipe count matching filters
- [ ] Navigate to recipe details on card click
- [ ] Open add recipe modal
- [ ] Validate recipe form (all required fields)
- [ ] Handle multi-step instructions (add/remove steps)
- [ ] Submit new recipe to API
- [ ] Handle empty search results gracefully
- [ ] Add loading states during API calls
- [ ] Show toast notifications for actions
- [ ] Handle image URL validation

### 📖 Recipe Details Page (`recipe-details.html`)

#### Visual Features
- Large recipe image with difficulty badge
- Recipe title and metadata (category, date, prep time, servings, comments count)
- Tabbed interface (Ingredients, Instructions, Comments)
- Ingredients list with checkboxes styling
- Numbered instructions with step indicators
- Comments section with add comment form
- Delete recipe button
- Related recipes section (same category)

#### API Endpoints Used
- `GET /recipes/:id` - Fetch single recipe
- `GET /comments?recipeId=:id` - Get comments for recipe
- `POST /comments` - Submit new comment
- `DELETE /comments/:id` - Delete comment
- `DELETE /recipes/:id` - Delete recipe
- `GET /recipes` - Fetch all recipes (for related recipes)

#### Implementation Checklist
- [ ] Load recipe details by ID from URL
- [ ] Display all recipe metadata
- [ ] Implement tabbed navigation (Ingredients, Instructions, Comments)
- [ ] Format ingredients list from multiline string
- [ ] Format instructions list with step numbers
- [ ] Display all comments for the recipe
- [ ] Format comment timestamps (e.g., "2 days ago")
- [ ] Validate comment form (author, text)
- [ ] Submit comment to API
- [ ] Delete individual comments
- [ ] Show related recipes (same category, max 3)
- [ ] Open delete confirmation modal
- [ ] Delete recipe and all associated comments
- [ ] Redirect to recipes page after deletion
- [ ] Handle missing recipe ID gracefully
- [ ] Show loading state during fetch

### ✍️ Add Recipe Modal

#### Visual Features
- Modal overlay with form
- Recipe name input
- Category dropdown (8 options)
- Difficulty dropdown (Easy, Medium, Hard)
- Prep time and servings number inputs
- Ingredients textarea (one per line)
- Dynamic multi-step instructions
- Add/Remove step buttons
- Image URL input with helper link
- Cancel and Submit buttons
- Confirmation dialog on close with unsaved changes

#### Implementation Checklist
- [ ] Open modal on "Add Recipe" button click
- [ ] Validate all required fields
- [ ] Format ingredients from textarea
- [ ] Handle dynamic instruction steps
- [ ] Add new instruction step
- [ ] Remove instruction step (with confirmation)
- [ ] Renumber steps after removal
- [ ] Validate image URL format
- [ ] Generate unique recipe ID
- [ ] Add ISO timestamp to recipe
- [ ] Submit recipe to API
- [ ] Close modal after successful submission
- [ ] Reset form after submission
- [ ] Show success toast notification
- [ ] Show confirmation on cancel/close with unsaved data

### 💬 Comments Section

#### Visual Features
- Comment form (author name, comment text)
- List of all comments
- Comment author and timestamp
- Delete button per comment
- Empty state message

#### Implementation Checklist
- [ ] Display all comments for recipe
- [ ] Format relative timestamps
- [ ] Validate comment form fields
- [ ] Generate unique comment IDs
- [ ] Submit comment to API
- [ ] Refresh comments list after submission
- [ ] Delete comment with confirmation
- [ ] Update comments count after actions
- [ ] Show success toast after comment submission

---

## 🎨 Design System

### Color Palette

#### Primary Colors
```css
--primary: #FF6B6B;           /* Main red - buttons, accents */
--primary-dark: #EE5A52;      /* Hover states */
--primary-light: #FFE0E0;     /* Light accents */
```

#### Secondary Colors
```css
--secondary: #4ECDC4;         /* Accent color */
--secondary-dark: #45B7AF;    /* Secondary hover */
```

#### Background Colors
```css
--bg-primary: #FFFFFF;        /* Page background */
--bg-secondary: #F8F9FA;      /* Card backgrounds */
--bg-tertiary: #F1F3F5;       /* Elevated surfaces */
```

#### Text Colors
```css
--text-primary: #2C3E50;      /* Main text */
--text-secondary: #7F8C8D;    /* Secondary text */
--text-light: #95A5A6;        /* Subtle text */
```

#### Neutral Colors
```css
--dark: #2C3E50;              /* Dark text */
--dark-light: #34495E;        /* Slightly lighter dark */
```

#### Status Colors
```css
--success: #2ECC71;           /* Success messages */
--error: #E74C3C;             /* Error messages */
--warning: #F39C12;           /* Warning messages */
--info: #3498DB;              /* Info messages */
```

### Typography
```css
--font-primary: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
--font-heading: 'Poppins', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
```

---

## 🛠️ Setup Instructions

### Prerequisites

**Required Knowledge:**
- HTML5
- CSS3
- JavaScript ES6+

**Required Software:**
- Node.js (v14 or higher)
- Code editor (VS Code recommended)
- Modern web browser (Chrome, Firefox, Edge)

### Step-by-Step Setup

#### 1️⃣ Install JSON Server Globally

```bash
npm install -g json-server
```

#### 2️⃣ Navigate to Project Folder

```bash
cd path/to/recipehub
```

#### 3️⃣ Start JSON Server

```bash
json-server --watch db.json --port 3002
```

✅ **Success!** You should see:
```
Resources
http://localhost:3002/recipes
http://localhost:3002/comments
http://localhost:3002/newsletter
```

#### 4️⃣ Open the Project

1. Install [Live Server extension](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) in VS Code
2. Right-click `index.html` → "Open with Live Server"
3. Site opens at `http://127.0.0.1:5500`

---

## 📁 Project Structure

```
recipe-sharing-platform/
│
├── index.html                    # Landing page
├── recipes.html                  # Main recipes page
├── recipe-details.html           # Individual recipe details
│
├── css/
│   ├─  # kelp CSS styles here

│
├── js/
│   ├──  # Keep JS files here
│
│
├── db.json                      # JSON Server database
└── README.md                    # This file
```

---

## 🗄️ Database Structure

### Recipes Collection
```json
{
  "id": "1",
  "name": "Classic Pancakes",
  "category": "breakfast",
  "prepTime": 20,
  "servings": 4,
  "difficulty": "easy",
  "ingredients": "2 cups all-purpose flour\n3 tablespoons sugar\n2 teaspoons baking powder",
  "instructions": "1. Mix dry ingredients in a large bowl\n2. Whisk eggs, milk, and melted butter",
  "imageUrl": "https://images.unsplash.com/photo-...",
  "createdAt": "2024-12-20T10:00:00Z"
}
```

### Comments Collection
```json
{
  "id": "1",
  "recipeId": "1",              // Links to parent recipe
  "author": "John Doe",
  "text": "Amazing recipe! My family loved it.",
  "createdAt": "2024-12-21T14:30:00Z"
}
```


**Relationships:**
- Comments belong to Recipes via `recipeId`
- Ingredients and instructions stored as multiline strings

---

## 🧪 Implementation Checklist

### Landing Page
- [ ] Featured recipes carousel loads
- [ ] Carousel auto-plays every 5 seconds
- [ ] Carousel pauses on hover
- [ ] Previous/Next buttons work
- [ ] Pagination dots indicate current slide
- [ ] Clicking dots navigates to that slide
- [ ] Statistics show correct counts
- [ ] Statistics animate on scroll into view
- [ ] Accordion expands/collapses correctly
- [ ] Only one accordion section open at a time
- [ ] All navigation links work
- [ ] Smooth scrolling works for anchor links

### Recipes Page
- [ ] All recipes display in grid
- [ ] Search filters recipes in real-time
- [ ] Search is debounced (300ms delay)
- [ ] Category filter works (all 9 categories)
- [ ] Only one category active at a time
- [ ] Sort dropdown opens/closes correctly
- [ ] Sorting works (newest, oldest, name A-Z, name Z-A)
- [ ] Loading spinner shows during fetch
- [ ] Empty state shows when no results
- [ ] Clicking card navigates to recipe details
- [ ] "Add Recipe" button opens modal
- [ ] Modal validates all required fields
- [ ] Can add multiple instruction steps
- [ ] Steps renumber after removal
- [ ] New recipe submits to API
- [ ] Form resets after submission
- [ ] Success toast shows after recipe added
- [ ] Cancel button shows confirmation if form has data
- [ ] Close button shows confirmation if form has data
- [ ] Page is responsive on mobile

### Recipe Details Page
- [ ] Recipe loads from URL parameter
- [ ] All recipe metadata displays correctly
- [ ] Recipe image loads (with fallback)
- [ ] Difficulty badge shows correct color
- [ ] Tabs switch content correctly
- [ ] Only one tab active at a time
- [ ] Ingredients list formats from multiline string
- [ ] Instructions list formats and numbers correctly
- [ ] All comments load for recipe
- [ ] Comment timestamps format relatively
- [ ] Comment form validates fields
- [ ] New comment submits to API
- [ ] New comment appears immediately
- [ ] Comment deletes from API
- [ ] Comments list updates after deletion
- [ ] Delete recipe button shows confirmation
- [ ] Recipe and all comments delete together
- [ ] Redirects to recipes page after deletion
- [ ] Loading state shows during fetch
- [ ] Error handling for missing recipe
- [ ] Page is responsive on mobile

---

## 💡 Implementation Tips

### API Best Practices
```javascript
// Always use try-catch for API calls
async function getRecipes() {
  try {
    const res = await fetch('http://localhost:3002/recipes');
    if (!res.ok) throw new Error('Failed to fetch');
    return await res.json();
  } catch (err) {
    console.error('Error:', err);
    return [];
  }
}
```

### Debouncing Search
```javascript
function debounce(func, wait) {
  let timeout;
  return function(...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

// Use it
const debouncedSearch = debounce((query) => {
  filterRecipes(query);
}, 300);

// Debouncing is a technique that delays function execution until user stops typing
// This reduces API calls and improves performance
```

### Formatting Dates
```javascript
function formatDate(dateString) {
  const date = new Date(dateString);
  const now = new Date();
  const days = Math.floor((now - date) / (1000 * 60 * 60 * 24));
  
  if (days === 0) return 'Today';
  if (days === 1) return 'Yesterday';
  if (days < 7) return `${days} days ago`;
  if (days < 30) return `${Math.floor(days / 7)} weeks ago`;
  return date.toLocaleDateString();
}
```


## 🚀 Advanced Features (Optional Enhancements)

- [ ] User authentication system
- [ ] User profiles with saved recipes
- [ ] Edit existing recipes
- [ ] Recipe ratings (star system)
- [ ] Image upload functionality
- [ ] Print recipe functionality
- [ ] Share recipe on social media
- [ ] Recipe collections/categories by user
- [ ] Search by ingredients
- [ ] Cooking timer integration
- [ ] Nutritional information
- [ ] Recipe difficulty calculator

---



## ✅ Submission Checklist

- [ ] All files organized in correct folders
- [ ] Code is properly formatted and commented
- [ ] No console errors in browser
- [ ] JSON Server runs without errors
- [ ] All features tested and working
- [ ] Responsive on mobile devices 
- [ ] All forms validate correctly
- [ ] All API calls have error handling
- [ ] Toast notifications appear for user actions
- [ ] Loading states show during async operations
- [ ] Confirmation dialogs work before destructive actions

---

## 📜 License

Educational use only - Tecvision Frontend Cohort 2025

---
