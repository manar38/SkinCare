---
name: beauty-care-store
description: Comprehensive reference guide for the Mile Cosmo (formerly Beauty Care) Egyptian e-commerce skincare store. Covers MVVM architecture, complete file tree, design system tokens, all components and their APIs, routing, state management, coupon system, admin dashboard, product data model, responsive design, and coding conventions.
---

# Mile Cosmo — E-Commerce Beauty Store Reference Guide

## 1. Project Overview

**Mile Cosmo** is a fully responsive React-based e-commerce web application for an Egyptian beauty store. The brand slogan is *"It starts with a step. We'll walk the mile with you."*

It sells skincare, hair care, body care, kids products, Korean beauty (K-Beauty), makeup, and curated bundles. The app follows **MVVM architecture** and persists data using **localStorage** with initial seeding from a static JSON API (`/products.json`).

### Target Market
| Attribute      | Value                                              |
|----------------|-----------------------------------------------------|
| **Country**    | Egypt 🇪🇬                                            |
| **Currency**   | Egyptian Pound — `ج.م` (EGP)                        |
| **Audience**   | Young Egyptian women interested in beauty & skincare |
| **Language**   | English UI with Egyptian Arabic content/labels       |
| **Brand Name** | Mile Cosmo                                          |

### Deployment
- **Platform**: Vercel (SPA rewrite in `vercel.json`)
- **Build**: `tsc && vite build`
- **Dev**: `vite` (port auto-assigned)

---

## 2. Tech Stack

| Layer           | Technology                              |
|-----------------|-----------------------------------------|
| **Framework**   | React 19 (via Vite 8)                   |
| **Bundler**     | Vite with `@vitejs/plugin-react`        |
| **Routing**     | `react-router-dom` v7                   |
| **Icons**       | `lucide-react` v1.47+                   |
| **State**       | React Context API (MVVM ViewModels)     |
| **Persistence** | `localStorage` (seeded from JSON API)   |
| **UUID**        | `uuid` v14 (`uuidv4`)                   |
| **Fonts**       | Google Fonts: Outfit, Playfair Display, Alex Brush |
| **Styling**     | Vanilla CSS with CSS custom properties  |
| **TypeScript**  | Present in config but components are `.jsx` |

---

## 3. Complete File Tree

```
f:\SkinCare\
├── .agents/skills/beauty-care/SKILL.md   # This reference guide
├── public/
│   ├── _redirects                        # Netlify SPA redirect
│   ├── products.json                     # Static product catalog (~45KB, 100+ products)
│   ├── images/                           # Product images (PNG/JPG)
│   ├── hero.jpg                          # Hero banner image
│   ├── cat-skincare.jpg                  # Category circle images
│   ├── cat-bodycare.jpg
│   ├── cat-haircare.jpg
│   ├── cat-kids.jpg
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── main.jsx                          # Entry point — renders <App />
│   ├── App.jsx                           # Root: Providers + Router + Layout
│   ├── index.css                         # Global design system (~1567 lines)
│   ├── models/                           # Data layer (localStorage CRUD)
│   │   ├── ProductModel.js               # Product storage & retrieval
│   │   ├── CartModel.js                  # Cart storage & retrieval
│   │   └── WishlistModel.js              # Wishlist storage & retrieval
│   ├── viewmodels/                       # Business logic (React Context providers)
│   │   ├── ProductContext.jsx            # Product state & actions
│   │   ├── CartContext.jsx               # Cart state, coupon system
│   │   ├── WishlistContext.jsx           # Wishlist state + toast notifications
│   │   └── QuickViewContext.jsx          # Quick view modal state
│   └── views/                            # UI Components
│       ├── Navbar.jsx                    # Sticky top navigation + search + mobile drawer
│       ├── Footer.jsx                    # Brand footer with newsletter
│       ├── Home.jsx                      # Landing page (hero slider, categories, new arrivals, bundles CTA)
│       ├── ProductList.jsx               # All products grid with filtering & sorting
│       ├── ProductDetail.jsx             # Single product page with reviews system
│       ├── Cart.jsx                      # Shopping cart with order summary
│       ├── Checkout.jsx                  # Checkout with coupon system + payment methods
│       ├── Wishlist.jsx                  # Favorites page with "Add all to cart"
│       ├── Bundles.jsx                   # Bundles & routines category page
│       ├── Offers.jsx                    # Special offers page (placeholder)
│       ├── Routines.jsx                  # Skincare routines (Coming Soon placeholder)
│       ├── About.jsx                     # About Mile Cosmo page
│       ├── Contact.jsx                   # Contact form page
│       ├── components/
│       │   ├── ProductSideActions.jsx     # 3-icon hover bar (Cart, Wishlist, QuickView)
│       │   └── QuickViewModal.jsx         # Product quick view overlay modal
│       └── admin/
│           ├── AdminLayout.jsx           # Admin sidebar + login gate
│           ├── ProductManager.jsx        # Product CRUD table (list, delete)
│           ├── AddProduct.jsx            # Add new product form
│           └── EditProduct.jsx           # Edit existing product form
├── index.html                            # HTML shell
├── package.json
├── vite.config.js
├── tsconfig.json
├── vercel.json                           # SPA rewrite for Vercel
└── scratch/                              # Utility/processing scripts (not part of app)
```

---

## 4. MVVM Architecture

```
┌──────────────────────────────────────────────────────┐
│  MODELS (Data Layer)                                  │
│  localStorage CRUD + JSON API seeding                 │
│  ProductModel.js │ CartModel.js │ WishlistModel.js    │
└────────────────────────┬─────────────────────────────┘
                         │ imported by
┌────────────────────────▼─────────────────────────────┐
│  VIEWMODELS (Business Logic)                          │
│  React Context Providers wrapping entire app          │
│  ProductContext │ CartContext │ WishlistContext        │
│  QuickViewContext                                     │
└────────────────────────┬─────────────────────────────┘
                         │ consumed by (useContext)
┌────────────────────────▼─────────────────────────────┐
│  VIEWS (UI Layer)                                     │
│  React components rendering the storefront & admin    │
│  Navbar │ Home │ ProductList │ ProductDetail │ etc.   │
└──────────────────────────────────────────────────────┘
```

### Provider Hierarchy (in App.jsx)
```
<ProductProvider>            ← loads all products on mount
  <CartProvider>             ← cart state + coupon system
    <WishlistProvider>       ← wishlist IDs + toast
      <QuickViewProvider>    ← QuickViewModal rendered here
        <Router>
          <ScrollToTop />
          <Navbar />
          <main><Routes /></main>
          <Footer />
        </Router>
      </QuickViewProvider>
    </WishlistProvider>
  </CartProvider>
</ProductProvider>
```

---

## 5. Models (Data Layer)

### ProductModel.js
- **Storage key**: `skincare_products_v28`
- **Seeding**: Fetches from `/products.json?t={timestamp}` on first load or if data is stale (missing 'Bundles' category or < 100 products)
- **Methods** (all `static async`):
  - `fetchFromAPI()` → `Product[]`
  - `getAllProducts()` → `Product[]` (localStorage with API fallback)
  - `getProductById(id)` → `Product | undefined`
  - `addProduct(productData)` → `Product` (generates UUID)
  - `updateProduct(id, updatedData)` → `Product | null`
  - `deleteProduct(id)` → `Product[]`

### CartModel.js
- **Storage key**: `skincare_cart`
- **Methods** (all `static`, synchronous):
  - `getCart()` → `CartItem[]`
  - `saveCart(cart)` → `void`

### WishlistModel.js
- **Storage key**: `skincare_wishlist`
- **Methods** (all `static`, synchronous):
  - `getWishlist()` → `string[]` (array of product IDs)
  - `saveWishlist(wishlistIds)` → `void`

---

## 6. ViewModels (Context Providers)

### ProductContext
Provides: `{ products, addProduct, updateProduct, deleteProduct, getProductById }`

- Shows a loading spinner until products are fetched
- `getProductById(id)` is synchronous (reads from state)

### CartContext
Provides: `{ cart, addToCart, removeFromCart, updateQuantity, clearCart, cartTotal, cartItemCount, appliedCoupon, applyCoupon, removeCoupon, discountAmount, finalTotal, availableCoupons }`

- Cart items structure: `{ product: Product, quantity: number }`
- Syncs to localStorage via `useEffect`
- Includes full **coupon/discount system** (see Section 11)

### WishlistContext
Provides: `{ wishlist, isWishlisted, toggleWishlist, removeFromWishlist, clearWishlist, wishlistCount, toastMessage }`

- Wishlist stores string IDs (not full product objects)
- `toggleWishlist(productId, productName)` — adds/removes + shows toast
- Toast auto-hides after 2.4 seconds
- Renders `<div className="wishlist-toast-notification">` at provider level

### QuickViewContext
Provides: `{ quickViewProduct, isOpen, openQuickView, closeQuickView }`

- Custom hook: `useQuickView()` (throws if used outside provider)
- Renders `<QuickViewModal>` at provider level
- Modal closes with 200ms delay for animation
- Locks background scrolling when open (`document.body.style.overflow`)

---

## 7. Product Data Structure (Firebase & Local)

```json
{
  "id": "mc-prod-001",
  "legacyId": "1",
  "name": "Clary Hair Mask with Procapil 300ml",
  "nameAr": "ماسك كلاري للشعر التالف والمجهد مع البروكابيل لتغذية مكثفة ولمعان فائق",
  "category": "Hair Care",
  "price": 380,
  "oldPrice": 456,
  "badge": "Sale 🔥",
  "isOffer": true,
  "isNewArrival": true,
  "image": "/images/clary_hair_mask.png",
  "images": ["/images/clary_hair_mask.png"],
  "description": "ماسك كلاري للشعر التالف والمجهد مع البروكابيل لتغذية مكثفة ولمعان فائق.",
  "stock": 25,
  "inStock": true,
  "rating": 4.6,
  "reviewsCount": 12,
  "createdAt": "2026-10-12T18:17:19.698Z"
}
```

### Standard Categories
| Category      | Arabic Label       | Emoji | Product Count |
|---------------|--------------------|-------|---------------|
| Skin Care     | العناية بالبشرة     | —     | 11            |
| Body Care     | العناية بالجسم      | —     | 4             |
| Hair Care     | العناية بالشعر      | —     | 26            |
| Kids          | الأطفال            | 👶    | 13            |
| Korean        | كوري               | ✨    | 10            |
| Makeup        | مكياج              | 💄    | 47            |
| Bundles       | باقات              | 🎁    | 10            |
| **Total**     | **المجموع**        |       | **121**       |

---

## 8. Routes

| Path               | Component        | Description                           |
|--------------------|------------------|---------------------------------------|
| `/`                | Home             | Landing page with hero slider         |
| `/products`        | ProductList      | All products grid + filtering         |
| `/products?cat=X`  | ProductList      | Filtered by category                  |
| `/products?search=X` | ProductList   | Search results                        |
| `/product/:id`     | ProductDetail    | Full product page with reviews        |
| `/cart`            | Cart             | Shopping cart + order summary          |
| `/checkout`        | Checkout         | Shipping form + payment + coupons     |
| `/wishlist`        | Wishlist         | Favorites grid                        |
| `/bundles`         | Bundles          | Bundle products grid                  |
| `/routines`        | Bundles          | Redirects to Bundles (same component) |
| `/offers`          | Offers           | Special offers (placeholder)          |
| `/about`           | About            | Brand story                           |
| `/contact`         | Contact          | Contact form                          |
| `/admin`           | AdminLayout      | Admin login gate → ProductManager     |
| `/admin/add`       | AdminLayout      | Add product form                      |
| `/admin/edit/:id`  | AdminLayout      | Edit product form                     |

---

## 9. Component Reference

### Navbar (`views/Navbar.jsx`)
- **Sticky** positioned with `backdrop-filter: blur(14px)`
- Two-row layout: Logo + Search + Action Icons (top) → Category Ribbon (bottom)
- **Search**: URL-based — navigates to `/products?search=...`
- **Categories ribbon**: Horizontal scrollable nav links
- **Action buttons**: Wishlist (with count badge), Account (→ /admin), Shopping Bag (with count badge)
- **Mobile**: Hamburger drawer with full navigation + search
- **Mobile breakpoint**: 900px (hides desktop search & ribbon, shows hamburger + mobile search)

### Home (`views/Home.jsx`)
- **Hero Slider**: 3 slides, auto-advances every 5s, fade transition, dot indicators, prev/next arrows
- **Categories Section**: 6 circular category images with hover effect
- **New Arrivals**: First 8 products in a 4-column grid
- **Bundles CTA**: Split-screen image + text banner

### ProductList (`views/ProductList.jsx`)
- **Hero section**: Only shown on "All Products" (no category/search filter)
- **Filtering**: By category (via URL `?cat=X`) and search text (via URL `?search=X`)
- **Sorting**: Featured (default), Price Low→High, Price High→Low, Name A→Z
- **Grid**: 4 columns (desktop), 2 columns (tablet), 1 column (mobile)
- **Empty state**: Icon + "No products found" + "Browse All Products" button

### ProductDetail (`views/ProductDetail.jsx`)
- Two-column layout: Image (left) + Details (right)
- **Wishlist heart** floating on product image
- **Category badge**, star rating, price in EGP
- **Trust badges**: Fast delivery, 100% authentic
- **Add to Cart** + **Favorite** buttons
- **Reviews system**: Category-specific curated reviews (Arabic + English)
  - Rating summary bar with average and star display
  - "Add review" form with name, rating (1-5), text
  - Review cards show author avatar (initial), verified badge, date, rating, helpful count

### Cart (`views/Cart.jsx`)
- 3-column layout: Items list (span 2) + Order Summary (sticky sidebar)
- Quantity controls (±) per item, delete button
- Shows coupon discount if applied
- "Add/modify coupon at checkout" reminder badge
- Free shipping always

### Checkout (`views/Checkout.jsx`)
- **Shipping form**: First/Last name, phone, address, city, governorate (Egyptian governorates dropdown)
- **Payment methods**: Cash on Delivery (COD) or Credit/Debit Card
- Card form (number, expiry, CVC) shown only when card selected
- **Coupon system** (full): Input field + Apply button, quick-apply suggestion chips, applied coupon display with remove
- **Order summary**: Item list, subtotal, discount, shipping (free), final total
- **Success page**: Confirmation with order summary snapshot

### Wishlist (`views/Wishlist.jsx`)
- Empty state with heart icon + CTA buttons
- Header with wishlist count + "Add all to cart" + "Clear all" buttons
- 4-column product grid with ProductSideActions
- Each card shows product description excerpt

### Bundles (`views/Bundles.jsx`)
- Filters products where `category === 'Bundles' || category === 'Routines'`
- 4-column grid, same card style as ProductList
- Route `/routines` also maps to this component

### ProductSideActions (`views/components/ProductSideActions.jsx`)
**Reusable 3-icon vertical hover bar** that appears on product card images.
```jsx
<ProductSideActions
  product={product}       // Product object
  isFav={boolean}         // Is wishlisted?
  isAdded={boolean}       // Was just added to cart?
  onAddToCart={fn}        // (event, product) => void
  onToggleWishlist={fn}   // (event, product) => void
  onQuickView={fn}        // optional — defaults to openQuickView
/>
```
- **Button 1**: Shopping Bag (quick add) — shows Check icon when added
- **Button 2**: Heart (wishlist toggle) — filled red when active
- **Button 3**: Eye (quick view) — opens QuickViewModal via context

### QuickViewModal (`views/components/QuickViewModal.jsx`)
- Overlay with centered modal
- Product image + category badge + discount badge
- Star rating, price, old price, description
- Trust perks: In stock, 100% authentic, Egypt-wide delivery
- Quantity controls + Add to Cart + Wishlist toggle
- Link to full product page
- Closes on Escape key, backdrop click, or close button
- Locks body scroll when open

### Admin System

#### AdminLayout (`views/admin/AdminLayout.jsx`)
- **Login gate**: Email + password form (session-based via `sessionStorage`)
- **Credentials**: `admin@milecosmetics.com` / `admin123`
- **Layout**: 4-column grid — sidebar (nav links) + content area (Outlet)
- Sidebar links: Products List, Add Product, Logout

#### ProductManager (`views/admin/ProductManager.jsx`)
- Table with columns: Product (image + name), Category (badge), Price, Actions (Edit + Delete)
- Delete with `window.confirm` dialog

#### AddProduct (`views/admin/AddProduct.jsx`)
- Form: Name, Price, Category (dropdown), Image URL, Description
- Category options: Cleanser, Toner, Serum, Moisturizer, Sunscreen, Mask
- Success state with redirect to `/admin` after 1.5s

#### EditProduct (`views/admin/EditProduct.jsx`)
- Same form as AddProduct, pre-filled with product data
- Category options: Skin Care, Hair Care, Body Care, Korean, Makeup, Kids
- Uses `getProductById` + `updateProduct` from context

---

## 10. Design System

### Fonts (Google Fonts)
| Font              | Usage                                 | Weights      |
|-------------------|---------------------------------------|-------------|
| `Outfit`          | Body text, buttons, UI labels         | 300–600     |
| `Playfair Display`| Headings (h1–h6), `.font-serif`       | 400–700, italic |
| `Alex Brush`      | Brand signature (`.brand-signature`)  | Regular     |

### Color Palette (CSS Custom Properties)
| Token              | Value                     | Usage                              |
|--------------------|---------------------------|------------------------------------|
| `--bg-color`       | `#FAF9F6`                 | Page background (warm cream)       |
| `--bg-secondary`   | `#F0EFE9`                 | Section backgrounds                |
| `--text-dark`      | `#1A211D`                 | Headings, primary text, buttons    |
| `--text-body`      | `#546059`                 | Body text, descriptions            |
| `--primary-light`  | `#E4EBE5`                 | Light backgrounds, card fills      |
| `--primary-base`   | `#C5D1C9`                 | Borders, dividers                  |
| `--primary-dark`   | `#435A4B`                 | Accents, hover states, active      |
| `--accent-gold`    | `#C29B62`                 | Gold accent, star ratings, logo    |
| `--white`          | `#FFFFFF`                 | Card backgrounds, inputs           |
| `--border-light`   | `rgba(67, 90, 75, 0.1)`  | Subtle borders                     |
| `--danger`         | (inline) `#e53935`        | Delete buttons, wishlist hearts    |

### Shadows
| Token          | Value                                |
|----------------|--------------------------------------|
| `--shadow-sm`  | `0 4px 12px rgba(0,0,0,0.03)`       |
| `--shadow-md`  | `0 12px 24px rgba(0,0,0,0.06)`      |
| `--shadow-lg`  | `0 24px 48px rgba(0,0,0,0.08)`      |

### Border Radii
| Token            | Value    |
|------------------|----------|
| `--radius-sm`    | `4px`    |
| `--radius-md`    | `8px`    |
| `--radius-lg`    | `16px`   |
| `--radius-full`  | `9999px` |

### Transition
```css
--transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
```

### CSS Utility Classes
| Class              | Effect                                    |
|--------------------|-------------------------------------------|
| `.flex`            | `display: flex`                           |
| `.flex-col`        | `flex-direction: column`                  |
| `.flex-wrap`       | `flex-wrap: wrap`                         |
| `.items-center`    | `align-items: center`                     |
| `.justify-between` | `justify-content: space-between`          |
| `.justify-center`  | `justify-content: center`                 |
| `.text-center`     | `text-align: center`                      |
| `.gap-2/4/6/8`     | `gap: 0.5/1/1.5/2rem`                    |
| `.grid`            | `display: grid`                           |
| `.grid-cols-2/3/4/5` | Grid column templates                  |
| `.container`       | `max-width: 1400px; margin: 0 auto; padding: 0 2rem` |
| `.animate-fade-in` | Fade-in + slide-up animation              |
| `.hide-on-mobile`  | Hidden below 900px                        |

### Component CSS Classes
| Class                     | Description                                         |
|---------------------------|-----------------------------------------------------|
| `.btn`                    | Base button (uppercase, letter-spacing, 0 radius)   |
| `.btn-primary`            | Dark background, white text                         |
| `.btn-outline`            | Transparent with border, fills on hover             |
| `.btn-icon`               | Icon-only button (transparent)                      |
| `.card`                   | White card with border + shadow + padding           |
| `.badge`                  | Small status/category label                         |
| `.input-field`            | Form input/textarea/select styling                  |
| `.input-group`            | Label + input wrapper                               |
| `.product-card`           | Product card container with hover lift              |
| `.luxury-store-card`      | Extended product card styling                       |
| `.product-image-container`| 1:1 aspect ratio image wrapper with hover zoom      |
| `.product-badge`          | Category label on product image                     |
| `.product-side-actions`   | Vertical 3-icon hover bar on product images         |
| `.side-action-btn`        | Individual action button in side bar                |
| `.quick-view-overlay`     | Full-screen modal overlay                           |
| `.quick-view-modal`       | Modal content container                             |
| `.navbar-luxury`          | Sticky navbar with glass blur effect                |
| `.ribbon-link`            | Category navigation link                            |
| `.section-title`          | Large serif heading (3rem)                          |
| `.section-subtitle`       | Muted description under section title               |
| `.brand-signature`        | Alex Brush cursive signature                        |
| `.wishlist-toast-notification` | Toast popup for wishlist actions               |
| `.collection-hero-section`| Full-width hero for product collection page         |

---

## 11. Coupon / Discount System

Defined in `CartContext.jsx` via `AVAILABLE_COUPONS`:

| Code       | Type      | Value | Arabic Label                          |
|------------|-----------|-------|---------------------------------------|
| `KGLOW15`  | `percent` | 15    | خصم 15% على جميع المنتجات             |
| `BEAUTY20` | `percent` | 20    | خصم 20% لفترة محدودة                  |
| `GLOW10`   | `percent` | 10    | خصم 10% على العناية بالبشرة            |
| `SAVE50`   | `fixed`   | 50    | خصم 50 ج.م على إجمالي الطلب            |
| `MILE10`   | `percent` | 10    | خصم 10% كود ترحيبي مايل كوزمو          |
| `FIRSTBUY` | `percent` | 15    | خصم 15% للطلب الأول                    |

### API:
- `applyCoupon(rawCode)` → `{ success: boolean, message: string, coupon? }`
- `removeCoupon()` — clears applied coupon
- Discount calculation: `percent` → `Math.round(total * value / 100)`, `fixed` → `Math.min(total, value)`
- `finalTotal = Math.max(0, cartTotal - discountAmount)`

---

## 12. Responsive Breakpoints

| Breakpoint    | Behavior                                                     |
|---------------|--------------------------------------------------------------|
| `> 1024px`    | Full desktop layout (4-col grids, full navbar)               |
| `≤ 1024px`    | `lg-grid-cols-3` → 2 columns                                |
| `≤ 900px`     | Mobile navbar: hamburger + mobile search, hide ribbon        |
| `≤ 768px`     | `md-grid-cols-2/3` → 1 col, `md-grid-cols-4/5` → 2 cols    |
| `≤ 480px`     | `sm-grid-cols-2` → 1 col, all grids collapse to single col  |

---

## 13. Review System

Reviews are **curated per-category**, defined statically in `ProductDetail.jsx` via `reviewDatabase`. Each product's reviews come from its category bucket.

### Review Structure:
```json
{
  "author": "سارة ممدوح",
  "rating": 5,
  "date": "منذ 4 أيام",
  "text": "Arabic review text...",
  "verified": true,
  "helpful": 18
}
```

- Users can submit new reviews via an inline form (name, rating 1-5, text)
- New reviews prepend to the list (ephemeral, not persisted)
- Average rating calculated dynamically
- "98% of customers recommend" static badge

---

## 14. Admin Dashboard

### Access
- **Login**: `admin@milecosmetics.com` / `admin123`
- **Session**: `sessionStorage.adminLoggedIn`
- **Route**: `/admin` (icon in navbar labeled "Account")

### Features
- **Product List**: Table view with image, name, category badge, price, edit/delete actions
- **Add Product**: Form with name, price, category (Cleanser, Toner, Serum, Moisturizer, Sunscreen, Mask), image URL, description
- **Edit Product**: Pre-populated form, category options (Skin Care, Hair Care, Body Care, Korean, Makeup, Kids)
- **Delete**: Confirmation dialog → removes from localStorage

---

## 15. Key Conventions & Patterns

1. **Currency**: Always display prices as `{price} ج.م` (Egyptian Pounds)
2. **Images**: Stored in `/public/images/` (local) or external URLs
3. **Navbar**: Sticky with `position: sticky; top: 0` and glass blur (`backdrop-filter`)
4. **Page transitions**: All pages use `.animate-fade-in` class
5. **Scroll to top**: `<ScrollToTop />` component resets scroll on route change
6. **Product cards**: Always use `<ProductSideActions>` for hover interaction bar
7. **Quick add feedback**: Show ✓ Check icon for 1.8s, then revert
8. **Wishlist toasts**: Auto-dismiss after 2.4s, rendered at context level
9. **Mobile-first**: Responsive via CSS utility grid classes (not media queries in JSX)
10. **Empty states**: All lists (cart, wishlist, products) have styled empty state components
11. **Arabic + English**: UI labels often bilingual e.g. "إتمام الشراء (Checkout)"
12. **Free shipping**: Always free, displayed in cart and checkout
13. **Button style**: Sharp edges (0 radius), uppercase text, letter-spacing
14. **Heading font**: Playfair Display serif for all headings
15. **Body font**: Outfit sans-serif for body text and UI
16. **No Tailwind**: All styling via vanilla CSS custom properties in `index.css`
17. **Link-based filtering**: Category filters use URL params (`?cat=X`, `?search=X`)
18. **Product ID**: UUID v4 strings (generated by `uuid` package)
19. **localStorage versioning**: Product storage key includes version (`skincare_products_v28`) — increment when schema changes
20. **Context consumption**: Components use `useContext(XContext)` directly, no custom hooks (except `useQuickView`)

---

## 16. Static Assets

### Category Circle Images
| File                 | Category   |
|----------------------|------------|
| `/cat-skincare.jpg`  | Skin Care  |
| `/cat-bodycare.jpg`  | Body Care  |
| `/cat-haircare.jpg`  | Hair Care  |
| `/cat-kids.jpg`      | Kids       |
| External Unsplash    | Korean     |
| External Unsplash    | Makeup     |

### Hero Slider Images
1. `/hero.jpg` — "Discover Your True Glow"
2. External Slides Carnival URL — "The Korean Beauty Secret"
3. External Vecteezy URL — "Flawless Everyday Makeup"

---

## 17. Development Commands

```bash
npm run dev      # Start Vite dev server
npm run build    # TypeScript check + Vite production build
npm run preview  # Preview production build locally
```

---

## 18. Adding a New Feature Checklist

When adding new functionality to this project:

1. **Data**: Create/update Model in `src/models/` for localStorage operations
2. **State**: Create/update Context in `src/viewmodels/` for state management
3. **Provider**: Add provider in `App.jsx` within the correct nesting order
4. **Views**: Create view components in `src/views/`
5. **Routes**: Add route in `App.jsx` `<Routes>`
6. **Nav**: Add navigation link in `Navbar.jsx` (both `navCategories` and `mobile-menu-links`)
7. **CSS**: Add styles in `src/index.css` using existing design tokens
8. **Responsive**: Use grid utility classes (`grid-cols-X`, `md-grid-cols-X`, `sm-grid-cols-X`)
9. **Currency**: Always use `ج.م` for prices
10. **Animation**: Apply `.animate-fade-in` to page wrapper
