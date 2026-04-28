Live Demo Overview
A fully responsive web application that dynamically renders a multi-category product catalog from JSON data, with category-specific property display and dedicated item detail pages.

 Assignment Requirements Met
 Home Screen (Category Overview)
Clean, organized grid layout of all categories (Cars, Bikes, Phones, Computers)

Each category section shows preview cards of items within

Visual separation between categories using distinct sections and borders

At-a-glance distinction with category headers and badges

 Item Detail Page
Click any product → navigates to dedicated detail page

Dynamic Rendering: Iterates through itemprops array for each category

Displays ALL attributes regardless of category (RPM for cars, Lens Type for phones, etc.)

Shows item name, category label, and product image

 Technical Constraints
Uses provided JSON format exactly as given

Fully responsive (mobile, tablet, desktop)

Built with Next.js + React + TypeScript

Styling: Tailwind CSS

State Management: React hooks (useState, useEffect, useMemo)

 Tools & Technologies Used
Technology	Purpose
Next.js 14	React framework with App Router for navigation
React 18	UI component library
TypeScript	Type safety and better DX
Tailwind CSS	Utility-first styling, responsive design
Lucide React	Icons for UI elements
JSON	Data storage as provided
⏱ Time Taken to Complete
Total: 3 hours (including write-up)

Task	Time
Project setup & data structure	20 min
Home page with category sections	45 min
Product cards & responsiveness	30 min
Dynamic detail page (itemprops mapping)	40 min
Navigation & routing	20 min
Styling polish & mobile optimization	35 min
Testing & bug fixes	20 min
 Implementation Approach & Thinking
1. Data-First Architecture
I started by analyzing the JSON structure. Since categories have different properties, I knew the detail page couldn't be hardcoded. The solution: render itemprops dynamically using .map() for any category.

2. Component Reusability
Created a reusable ItemCard component used on both home page and category pages

Same card component appears everywhere → consistent UX, less code

3. Dynamic Routing
Used Next.js App Router with [slug] pattern:

/product/kia-sonet - clean, SEO-friendly URLs

Product lookup by slug generated from itemname

4. Responsive Strategy
Mobile-first approach with Tailwind breakpoints:

Mobile: 1 column grid

Tablet: 2 columns

Desktop: 3-4 columns

5. Key Challenge Solved
Problem: Different categories have completely different properties (Cars have RPM, Phones have Lens Type)
Solution: Instead of hardcoding fields, I loop through itemprops array and render whatever properties exist. This works for ANY category without code changes.

javascript
// Dynamic property rendering - works for Cars, Bikes, Phones, Computers, ANY category
{item.itemprops.map((prop, idx) => (
  <div key={idx}>
    <span>{prop.label}:</span>
    <span>{prop.value}</span>
  </div>
))}
6. State Management Strategy
Minimal global state - only what's necessary

useState for local UI (search, filters)

useMemo for derived data (filtered products)

No Redux needed for this scale - keeps code simple

7. Design Philosophy
Clean, modern gradient (Indigo to Purple) for brand identity

Card hover effects for interactivity

Visual separation between categories (borders, spacing, headers)

Consistent spacing using 4px/8px base system

 Key Features Implemented
Home Page
 Category sections with headers

 Product preview cards (image, name, 2 key specs)

 Visual distinction between categories

 Responsive grid layout

Detail Page
 Dynamic property rendering from itemprops

 Works for ALL categories (Cars, Bikes, Phones, Computers)

 Breadcrumb navigation

 Related products from same category

 Add to cart simulation

Navigation
 Header with Home, Categories, About, Contact

 Breadcrumb trail on detail pages

 Back buttons for easy navigation

Responsive Design
 Mobile: 1 column, hamburger menu

 Tablet: 2 columns

 Desktop: 3-4 columns

 Touch-friendly buttons and cards

 How to Run
bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open http://localhost:3000
 Data Compatibility
The application works with any JSON structure matching:

json
{
  "products": [
    {
      "itemname": "Product Name",
      "category": "Category",
      "image": "image-url",
      "itemprops": [
        { "label": "Property 1", "value": "Value 1" },
        { "label": "Property 2", "value": "Value 2" }
      ]
    }
  ]
}
No code changes needed for new categories or properties!

