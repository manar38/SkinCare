---
name: beauty-care-store
description: Reference guide for the Beauty Care Egyptian e-commerce skincare store built with React + Vite. Covers architecture (MVVM), design system, components, and conventions.
---

# Beauty Care Store - Reference Guide

## Project Overview
A responsive React e-commerce application for an Egyptian beauty store selling skincare, hair care, body care, kids, Korean skincare, and makeup products. Built with Vite + React, following MVVM architecture, and persisting data with localStorage.

## Target Market
- **Country**: Egypt
- **Currency**: Egyptian Pound (ج.م / EGP)
- **Audience**: Young Egyptian women interested in beauty and skincare
- **Language**: English with Egyptian market awareness

## Tech Stack
- **Framework**: React (via Vite)
- **Routing**: react-router-dom
- **Icons**: lucide-react
- **State**: React Context API (MVVM ViewModels)
- **Persistence**: localStorage
- **Styling**: Vanilla CSS with CSS custom properties

## MVVM Architecture
```
src/
├── models/          # Data layer - localStorage CRUD operations
│   ├── ProductModel.js    # Product storage & retrieval
│   └── CartModel.js       # Cart storage & retrieval
├── viewmodels/      # Business logic - React Context providers
│   ├── ProductContext.jsx # Product state & actions (add, delete, get)
│   └── CartContext.jsx    # Cart state & actions (add, remove, update, clear)
├── views/           # UI Components
│   ├── Navbar.jsx         # Sticky top navigation with cart badge
│   ├── Footer.jsx         # Site footer with links & newsletter
│   ├── Home.jsx           # Landing page (hero slider, categories, featured, offers)
│   ├── ProductList.jsx    # All products grid with filtering
│   ├── ProductDetail.jsx  # Single product page
│   ├── Cart.jsx           # Shopping cart
│   ├── Checkout.jsx       # Checkout with multiple payment methods
│   └── admin/
│       ├── AdminLayout.jsx    # Admin sidebar layout
│       ├── ProductManager.jsx # Product CRUD table
│       └── AddProduct.jsx     # Add new product form
├── App.jsx          # Root component with routing
├── main.jsx         # Entry point
└── index.css        # Global design system
```

## Design System

### Color Palette (Feminine Baby Green + Rose Gold)
| Token              | Value     | Usage                        |
|--------------------|-----------|------------------------------|
| --primary-light    | #e8f5e9   | Light backgrounds, cards     |
| --primary-base     | #c8e6c9   | Borders, dividers            |
| --primary-dark     | #81c784   | Buttons, badges, accents     |
| --accent-rose      | #f8bbd0   | Feminine accent, highlights  |
| --accent-gold      | #d4a574   | Egyptian gold accent         |
| --text-dark        | #2e4a32   | Headings, primary text       |
| --text-body        | #5a7d5e   | Body text, descriptions      |
| --bg-color         | #fdfcfb   | Page background              |
| --white            | #ffffff   | Card backgrounds             |
| --danger           | #e57373   | Delete buttons, errors       |

### Typography
- **Font**: 'Outfit' from Google Fonts
- **Headings**: 600-700 weight, dark green
- **Body**: 400 weight, muted green

### Components
- `.btn` `.btn-primary` `.btn-outline` `.btn-danger` `.btn-icon` - Button variants
- `.card` - Card with hover lift effect and green border
- `.badge` - Small category/status label
- `.input-field` `.input-group` - Form elements
- `.container` - Max-width 1200px centered
- `.category-circle` - Round category image with overlay text

### Animations
- `fadeIn` - Slide up + fade for page transitions
- `slideIn` - Horizontal slide for slider
- Hover transforms on cards and buttons

## Product Categories
1. **Skin Care** (العناية بالبشرة) - Cleansers, serums, moisturizers
2. **Body Care** (العناية بالجسم) - Body lotions, scrubs, oils
3. **Hair Care** (العناية بالشعر) - Shampoos, conditioners, treatments
4. **Kids** (الأطفال) - Gentle baby skincare
5. **Korean** (كوري) - K-beauty products
6. **Makeup** (مكياج) - Foundation, lipstick, mascara

## Routes
| Path              | Component       | Description               |
|-------------------|-----------------|---------------------------|
| `/`               | Home            | Landing page              |
| `/products`       | ProductList     | All products grid         |
| `/product/:id`    | ProductDetail   | Product details           |
| `/cart`           | Cart            | Shopping cart              |
| `/checkout`       | Checkout        | Payment & shipping        |
| `/admin`          | AdminLayout     | Admin product manager     |
| `/admin/add`      | AdminLayout     | Add new product form      |

## Payment Methods
- **Credit Card** - Card number, expiry, CVC
- **Cash on Delivery** - No card details needed

## Key Conventions
1. All prices displayed in **ج.م** (Egyptian Pounds)
2. Product images stored in `/public/` or as external URLs
3. Navbar is **sticky** (fixed top on scroll)
4. Mobile-first responsive design
5. All interactive elements have hover/transition effects
6. Admin dashboard accessible via shield icon in navbar
