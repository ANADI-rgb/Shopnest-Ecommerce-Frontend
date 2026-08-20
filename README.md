# 🛍️ ShopNest — Modern E-Commerce Frontend

<div align="center">

### A modern, responsive, production-style e-commerce web application built with React.js, Vite and Tailwind CSS.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Visit%20Website-6366f1?style=for-the-badge&logo=vercel)](http://localhost:5173/)
[![GitHub](https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge&logo=github)](https://github.com/ANADI-rgb/Shopnest-Ecommerce-Frontend))

</div>

---

## 📌 Overview

**ShopNest** is a modern e-commerce frontend application designed to provide a realistic online shopping experience.

The project focuses on building a scalable and maintainable React frontend with reusable components, client-side state management, responsive UI, routing, local persistence, and a backend-ready API architecture.

It was developed as a portfolio project to demonstrate practical frontend development skills and real-world application architecture.

---

## ✨ Features

### 🏠 Homepage

- Modern responsive navigation
- Hero section
- Featured categories
- Trending products
- Best-selling products
- New arrivals
- Special offers
- Customer reviews
- Newsletter section
- Professional footer

### 🛍️ Product Management

- Product listing
- Product details
- Product image gallery
- Product ratings
- Product reviews
- Product descriptions
- Product specifications
- Related products
- Stock availability

### 🔎 Search & Discovery

- Global product search
- Search by product name
- Search by category
- Search by brand
- No-results state
- Product filtering
- Product sorting

### 🎯 Product Filters

Users can filter products by:

- Category
- Brand
- Price range
- Rating
- Availability

Sorting options include:

- Price — Low to High
- Price — High to Low
- Rating
- Popularity
- Newest

### 🛒 Shopping Cart

- Add products to cart
- Remove products
- Increase/decrease quantity
- Automatic subtotal calculation
- Discount calculation
- Shipping calculation
- Tax calculation
- Grand total
- Coupon support
- Persistent cart using LocalStorage

### ❤️ Wishlist

- Add products to wishlist
- Remove products
- Move wishlist products to cart
- Persistent wishlist using LocalStorage

### 🔐 Authentication

Frontend authentication UI includes:

- User registration
- Login
- Logout
- Password validation
- Confirm password validation
- Remember-me option
- User profile
- LocalStorage-based authentication

> Authentication is currently simulated on the frontend and is structured so that a real backend/JWT authentication system can be integrated later.

### 💳 Checkout

Multi-step checkout experience:

1. Customer information
2. Shipping address
3. Payment method
4. Order confirmation

Supported payment UI:

- Credit/Debit Card
- UPI
- Cash on Delivery

> Payments are simulated. No real financial transactions are processed.

### 📦 Orders

- Create orders
- Order ID
- Order date
- Ordered products
- Total amount
- Payment status
- Delivery status
- Order history
- LocalStorage persistence

### 📱 Responsive Design

Designed to work across:

- Desktop
- Laptop
- Tablet
- Mobile

The interface uses responsive Tailwind CSS breakpoints and includes a mobile-friendly navigation menu.

---

# 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| **React.js** | UI development |
| **Vite** | Development server and build tool |
| **JavaScript ES6+** | Application logic |
| **Tailwind CSS** | Styling and responsive design |
| **React Router DOM** | Client-side routing |
| **Axios** | API communication layer |
| **Context API** | Global state management |
| **Lucide React** | UI icons |
| **LocalStorage** | Client-side persistence |

---

# 🏗️ Project Architecture

```text
Shopnest-Ecommerce-Frontend/
│
├── public/
│
├── src/
│   │
│   ├── components/
│   │   ├── common/
│   │   │   ├── Rating.jsx
│   │   │   └── Toast.jsx
│   │   │
│   │   ├── footer/
│   │   │   └── Footer.jsx
│   │   │
│   │   ├── navbar/
│   │   │   └── Navbar.jsx
│   │   │
│   │   └── product/
│   │       └── ProductCard.jsx
│   │
│   ├── context/
│   │   ├── AuthContext.jsx
│   │   └── CartContext.jsx
│   │
│   ├── data/
│   │   └── products.js
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Products.jsx
│   │   ├── ProductDetails.jsx
│   │   ├── Cart.jsx
│   │   ├── Wishlist.jsx
│   │   ├── Checkout.jsx
│   │   ├── Auth.jsx
│   │   ├── Profile.jsx
│   │   ├── Orders.jsx
│   │   └── NotFound.jsx
│   │
│   ├── services/
│   │   └── api.js
│   │
│   ├── utils/
│   │   └── helpers.js
│   │
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
└── README.md
