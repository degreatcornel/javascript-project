
# RecipeHub - Recipe Sharing Platform

A full-featured recipe sharing platform with a professional landing page, comprehensive UI components, and complete CRUD functionality.

## 🌟 Features

### Landing Page (`index.html`)
- **Hero Section** with call-to-action buttons
- **Features Section** showcasing platform benefits
- **Carousel Component** displaying featured recipes (auto-rotating + manual controls)
- **Statistics Section** with animated counters
- **FAQ Section** with accordion component
- **Newsletter Subscription** with backend integration
- **Responsive Navigation** with smooth scrolling

### Recipes Page (`recipes.html`)
- **Search Functionality** with live filtering
- **Category Filters** (Breakfast, Lunch, Dinner, etc.)
- **Sorting Dropdown** (Newest, Oldest, Name A-Z, Name Z-A)
- **Recipe Cards Grid** with hover effects
- **Add Recipe Modal** with complete form validation
- **Toast Notifications** for user feedback
- **Empty State** when no recipes found

### Recipe Details Page (`recipe-details.html`)
- **Full Recipe Display** with image, ingredients, instructions
- **Tabs Component** (Ingredients, Instructions, Comments)
- **Comments System** (add, view, delete comments)
- **Related Recipes** suggestion
- **Delete Recipe** with confirmation modal
- **Difficulty Badge** (Easy, Medium, Hard)

### UI Components
✅ **Carousel** - Auto-rotating with manual controls
✅ **Accordion** - Expandable FAQ items
✅ **Modal** - Add recipe & delete confirmation
✅ **Toast Notifications** - Success, error, info messages
✅ **Tabs** - Switch between content sections
✅ **Dropdown** - Sort options menu
✅ **Animated Counters** - Statistics on scroll
✅ **Loading Spinner** - During data fetching
✅ **Empty States** - User-friendly no-data messages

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

## 🛠️ Prerequisites

- **Node.js** (v12 or higher)
- **npm** (comes with Node.js)
- **JSON Server** (for backend API)

---

## 📦 Installation & Setup

### Step 1: Install JSON Server

```bash
npm install -g json-server
```

### Step 2: Start JSON Server

Navigate to the project directory and run:

```bash
json-server --watch db.json --port 3000
```

You should see:
```
Resources
http://localhost:3000/recipes
http://localhost:3000/comments
http://localhost:3000/newsletter
```

**Keep this terminal running!**

### Step 3: Open the Website

**Using Live Server (Recommended)**
1. Install "Live Server" extension in VS Code
2. Right-click `index.html`
3. Select "Open with Live Server"
---

## 📖 How to Use

### 1. Landing Page
- Navigate through sections using the navbar
- Scroll through featured recipes in the carousel
- Read FAQs in the accordion
- Subscribe to newsletter

### 2. Adding a Recipe
1. Click "View All Recipes" or "Explore Recipes"
2. Click "Add Recipe" button
3. Fill in all required fields:
   - Recipe name
   - Category (dropdown)
   - Difficulty level
   - Prep time (in minutes)
   - Servings
   - Ingredients (one per line)
   - Instructions (one step per line)
   - Image URL (use unsplash.com)
4. Click "Add Recipe"

### 3. Browsing Recipes
- Use search bar to find recipes by name
- Click category filter buttons
- Use sort dropdown to organize recipes
- Click any recipe card to view details

### 4. Recipe Details
- **Ingredients Tab**: View all ingredients
- **Instructions Tab**: Follow step-by-step instructions
- **Comments Tab**: Read and add comments
- View related recipes from the same category
- Delete recipe if needed (with confirmation)

### 5. Comments
1. Go to Comments tab on recipe details
2. Enter your name
3. Write your comment
4. Click "Post Comment"
5. Delete comments with the delete button

---

## 🎨 Technologies Used

### Frontend
- **HTML5** - Semantic markup
- **CSS3** - Flexbox, Grid, CSS Variables, Animations
- **JavaScript (ES6+)** - Async/Await, Fetch API, DOM Manipulation

### Backend
- **JSON Server** - REST API mock server

### UI Components
- Custom-built carousel
- Custom accordion
- Custom modal system
- Toast notifications
- Tabs component
- Dropdown menu
- Loading states

---

## 🔧 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/recipes` | Get all recipes |
| GET | `/recipes/:id` | Get specific recipe |
| POST | `/recipes` | Create new recipe |
| PATCH | `/recipes/:id` | Update recipe |
| DELETE | `/recipes/:id` | Delete recipe |
| GET | `/comments?recipeId=:id` | Get comments for recipe |
| POST | `/comments` | Create comment |
| DELETE | `/comments/:id` | Delete comment |
| POST | `/newsletter` | Subscribe to newsletter |

---

## 📝 Sample Data Structure

### Recipe Object
```json
{
  "id": 1,
  "name": "Classic Pancakes",
  "category": "breakfast",
  "difficulty": "easy",
  "prepTime": 20,
  "servings": 4,
  "ingredients": "2 cups flour\n1 cup milk\n2 eggs",
  "instructions": "1. Mix ingredients\n2. Cook on griddle",
  "imageUrl": "https://images.unsplash.com/...",
  "createdAt": "2024-12-22T10:00:00Z"
}
```

### Comment Object
```json
{
  "id": 1,
  "recipeId": 1,
  "author": "John Doe",
  "text": "Amazing recipe!",
  "createdAt": "2024-12-22T11:00:00Z"
}
```

---

## ✨ Key Learning Concepts

### HTML/CSS
- Semantic HTML5 elements
- CSS Grid and Flexbox layouts
- CSS Variables (Custom Properties)
- Responsive design with media queries
- CSS animations and transitions

### JavaScript
- Async/Await patterns
- Fetch API for HTTP requests
- DOM manipulation
- Event listeners and event delegation
- Modular code organization
- Error handling with try-catch
- Array methods (filter, map, sort, etc.)
- Template literals
- Intersection Observer API

### Web Development Best Practices
- Separation of concerns
- DRY (Don't Repeat Yourself) principle
- Responsive first approach
- User feedback (loading states, toasts)
- Form validation
- RESTful API design

---

## 📱 Browser Compatibility

- ✅ Chrome (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Mobile browsers

---

## 🚀 Future Enhancements (Optional Projects)

- Add user authentication
- Implement rating system
- Add recipe favorites/bookmarks
- Image upload functionality
- Print recipe feature
- Share to social media
- Advanced search with filters
- Recipe categories page
- User profiles

---

## 👥 Credits

Built as a comprehensive frontend learning project for web development students.

**Technologies**: HTML5, CSS3, JavaScript ES6+, JSON Server

---

## 📄 License

This project is open source and available for educational purposes.

---

**Tecvison frontend cohort 2025 - Group C🍳**
