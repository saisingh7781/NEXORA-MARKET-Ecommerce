# 🛒 NEXORA MARKET
### Discover Technology. Redefine Your Shopping Experience.

A futuristic, responsive and interactive e-commerce marketplace built
entirely using HTML5, CSS3 and Vanilla JavaScript.

NEXORA MARKET combines modern marketplace design with dynamic product
discovery, intelligent cart management, personalized collections and
persistent browser storage — without relying on frontend frameworks.

![NEXORA MARKET Homepage](screenshots/homepage.png)

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white">
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black">
  <img src="https://img.shields.io/badge/LocalStorage-4CAF50?style=for-the-badge">
  <img src="https://img.shields.io/badge/Responsive-Design-8A2BE2?style=for-the-badge">
</p>

---

## 🔗 Live Demo

**Website:** [Explore NEXORA MARKET](https://saisingh7781.github.io/NEXORA-MARKET-Ecommerce/)

**Repository:** [View Source Code](https://github.com/saisingh7781/NEXORA-MARKET-Ecommerce)

---

## 📌 Project Overview

NEXORA MARKET is a frontend e-commerce simulation designed to replicate
the core functionalities of a modern online marketplace.

The platform features 90 illustrative products across 10 technology
categories, with interactive product discovery, shopping cart
management, wishlist functionality, dynamic pricing and a
responsive user interface.

The primary objective of this project is to demonstrate how a
feature-rich e-commerce application can be developed using core
web technologies without external frameworks or backend services.

This project was developed as **Project 5 – Full Stack Web
Development Internship at InternCircle**.

---

## ✨ Key Features

### 🏪 Dynamic Marketplace

- 90 illustrative product listings
- 10 technology-focused product categories
- Dynamically generated product cards
- Trending product collections
- Best-selling products based on illustrative popularity data
- Daily rotating product spotlight
- Recently viewed product history

### 🔍 Product Discovery

- Live product search
- Category-based filtering
- Dynamic sorting options
- Interactive category collection tiles
- Product quick-view interface
- Accessory and product suggestions

### 🛒 Smart Shopping Cart

- Add and remove products
- Increase or decrease product quantities
- Dynamic subtotal calculation
- Automatic discount calculation
- Conditional delivery charges
- Free-delivery eligibility
- Persistent shopping cart using LocalStorage

### ❤️ Wishlist Management

- Save favorite products
- Remove saved products
- Persistent wishlist data
- Interactive wishlist filtering

### 🎟️ Coupon System

- Coupon validation
- Minimum purchase eligibility
- Automatic percentage-based discounts
- Real-time order total updates

### 🎨 Modern User Interface

- Futuristic marketplace-inspired design
- Responsive desktop and mobile layouts
- Dark and light themes
- Gradient-based visual styling
- Interactive product cards
- Smooth reveal animations
- Reduced-motion accessibility support

### ⚡ Additional Functionality

- Daily spotlight countdown timer
- Dynamic collection product counts
- Demo checkout interface
- Demo newsletter subscription
- INR currency formatting
- Browser-based state persistence

---

## 🖼️ Application Preview

### Homepage

![Homepage](screenshots/homepage.png)

### Product Collections

![Collections](screenshots/collections.png)

### Trending Products

![Trending Products](screenshots/trending-products.png)

### Best Sellers

![Best Sellers](screenshots/best-sellers.png)

### Product Quick View

![Quick View](screenshots/product-quick-view.png)

### Shopping Cart

![Shopping Cart](screenshots/shopping-cart.png)

### Wishlist

![Wishlist](screenshots/wishlist.png)

### Coupon Applied

![Coupon](screenshots/coupon-applied.png)

### Checkout

![Checkout](screenshots/checkout.png)

### Responsive Mobile Interface

![Mobile View](screenshots/mobile-view.png)

---

## 🗂️ Product Categories

| Category | Description |
|---|---|
| Audio & Entertainment | Headphones, speakers and audio devices |
| Gaming Accessories | Gaming peripherals and equipment |
| Smart Home | Connected home technology |
| Mobile Accessories | Smartphone accessories |
| Power & Charging | Chargers and power banks |
| Computer & Productivity | Workspace and computer equipment |
| Wearables | Smartwatches and fitness devices |
| Storage & Connectivity | Storage and networking accessories |
| Travel & Lifestyle Gadgets | Portable lifestyle technology |
| Creator & Streaming Equipment | Content creation and streaming tools |

---

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Application structure and semantic markup |
| CSS3 | Styling, responsive layouts and animations |
| Vanilla JavaScript | Application logic and DOM manipulation |
| LocalStorage API | Persistent client-side data |
| Intersection Observer API | Scroll-based reveal animations |
| MatchMedia API | Reduced-motion preference detection |
| Unsplash | Product photography |

---

## 🧠 Application Architecture

NEXORA MARKET follows a modular frontend architecture by separating
the application structure, styling, shopping functionality and
homepage-specific interactions.

```text
                USER INTERFACE
                       │
                       ▼
               index.html
                       │
          ┌────────────┴────────────┐
          ▼                         ▼
       app.js                    home.js
          │                         │
          ▼                         ▼
  Product Catalog          Homepage Collections
  Cart Management          Trending Products
  Wishlist                 Best Sellers
  Search & Filters         Daily Spotlight
  Checkout Logic           Countdown Timer
          │                         │
          └────────────┬────────────┘
                       ▼
                 DOM Updates
                       │
                       ▼
                Browser Storage
```

### Core JavaScript Concepts

- DOM manipulation
- Event-driven programming
- Array filtering, mapping and sorting
- Reusable product rendering functions
- Dynamic HTML generation
- Client-side state management
- Browser storage
- Event delegation
- Custom event handling
- Date and time calculations
- Responsive user interactions

---

## 📁 Project Structure

```text
NEXORA-MARKET-Ecommerce/
│
├── index.html
├── style.css
├── home.css
├── app.js
├── home.js
├── README.md
│
└── screenshots/
    ├── homepage.png
    ├── collections.png
    ├── trending-products.png
    ├── best-sellers.png
    ├── product-quick-view.png
    ├── shopping-cart.png
    ├── wishlist.png
    ├── coupon-applied.png
    ├── checkout.png
    └── mobile-view.png
```

---

## 💰 E-Commerce Business Logic

### Coupon Configuration

| Property | Value |
|---|---|
| Coupon Code | `NEXORA10` |
| Discount | 10% |
| Minimum Cart Value | ₹2,000 |

### Delivery Charges

| Cart Subtotal | Delivery Charge |
|---|---|
| Below ₹1,500 | ₹49 |
| ₹1,500 and above | Free |

### Order Calculation

```text
Subtotal = Σ(Product Price × Quantity)

Discount = Subtotal × 10%
           if eligible coupon is applied

Delivery = ₹0 if Subtotal ≥ ₹1,500
           ₹49 otherwise

Final Total = Subtotal - Discount + Delivery
```

### Example Order

| Item | Amount |
|---|---:|
| Cart Subtotal | ₹2,499.00 |
| Coupon Discount | −₹249.90 |
| Delivery Charge | ₹0.00 |
| **Final Total** | **₹2,249.10** |

All prices and offers are illustrative.

---

## 🔄 Application Workflow

```text
Browse Products
       ↓
Search / Filter / Sort
       ↓
View Product Details
       ↓
Add to Cart / Wishlist
       ↓
Update Product Quantity
       ↓
Apply Coupon
       ↓
Calculate Order Total
       ↓
Preview Checkout
```

---

## 💾 LocalStorage Persistence

The application uses the browser's LocalStorage API to preserve
selected user preferences and shopping data.

| Data | Persistence |
|---|---|
| Shopping Cart | Saved across browser sessions |
| Wishlist | Saved across browser sessions |
| Theme Preference | Saved across browser sessions |
| Recently Viewed | Browser-based product history |

This allows the application to maintain a personalized shopping
experience without requiring a database or user authentication.

---

## 🚀 Getting Started

### Prerequisites

- Any modern web browser
- VS Code
- Live Server extension (recommended)

### Installation

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_LINK
```

Navigate to the project directory:

```bash
cd NEXORA-MARKET-Ecommerce
```

Open the project in VS Code:

```bash
code .
```

### Running the Application

1. Open `index.html`.
2. Right-click inside VS Code.
3. Select **Open with Live Server**.
4. Explore the marketplace.

No package installation, build process or external JavaScript
framework is required.

Internet connectivity is required for externally hosted images.

---

## 🧪 Testing Checklist

- [x] Dynamic product rendering
- [x] Product search
- [x] Category filtering
- [x] Product sorting
- [x] Add to cart
- [x] Remove from cart
- [x] Quantity updates
- [x] Wishlist management
- [x] Coupon validation
- [x] Delivery charge calculation
- [x] LocalStorage persistence
- [x] Theme switching
- [x] Responsive layout
- [x] Daily spotlight rotation
- [x] Checkout simulation

> Mark a feature as tested only after verifying it in your browser.

---

## 📈 Future Enhancements

- User authentication
- Backend API integration
- MongoDB or PostgreSQL database
- Product inventory management
- Advanced product recommendations
- Product ratings and reviews
- Order tracking system
- Payment gateway integration
- Admin dashboard
- AI-powered shopping assistant
- Progressive Web App support

---

## 🎯 Learning Outcomes

Through this project, I strengthened my understanding of:

- Building complete frontend applications
- Managing client-side application state
- Developing reusable rendering logic
- Implementing e-commerce business rules
- Designing responsive user interfaces
- Managing persistent browser data
- Creating modular JavaScript applications
- Translating real-world shopping workflows into code

---

## ⚠️ Disclaimer

NEXORA MARKET is an educational frontend demonstration.

- Product names and prices are illustrative.
- Recognizable product names are used for demonstration only.
- Product photography is representative.
- No real orders or payments are processed.
- No real email subscriptions are created.
- Product availability and offers are not live.

---

## 👨‍💻 Developer

**Sairathnam J**

Electronics and Communication Engineering Student  
Madras Institute of Technology, Anna University

Aspiring Software, AI and Semiconductor Engineer

- GitHub: [@saisingh7781](https://github.com/saisingh7781)
- LinkedIn: [Sairathnam J](https://www.linkedin.com/in/sairathnam-j-101202372)

---

## 📄 License

This project was developed for educational and internship purposes.

---

<p align="center">
  Built with ❤️ using HTML, CSS and JavaScript.
</p>

<p align="center">
  <strong>NEXORA MARKET — Discover Technology. Shop Smarter.</strong>
</p>
