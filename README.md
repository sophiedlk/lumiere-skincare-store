
# LUMIÈRE — Premium Skincare E-commerce Website

A modern, elegant, and responsive e-commerce experience for a premium skincare brand.

**Live Demo:** [View Website](https://lumiere-skincare-five.vercel.app/)

**GitHub Repository:** [Source Code](https://github.com/sophiedlk/lumiere-skincare-store)

---

## Overview

LUMIÈRE is a frontend e-commerce project designed and developed for a fictional luxury skincare brand.

The project focuses on building a polished online shopping experience, from product discovery to cart management and a demo checkout flow.

## Features

### Shopping Experience
- Responsive homepage.
- Product catalog with search functionality.
- Product filtering, sorting, and pagination.
- Individual product pages and image galleries.
- Shopping cart with quantity management.
- Shipping options and order summary.
- Demo checkout flow.

### User Interaction
- Add and remove products from the wishlist.
- Wishlist persistence using localStorage.
- Customer review submission form.
- Star ratings and review display.
- Account and order-related interfaces.
- Client-side data persistence.

### Design & Responsiveness
- Premium skincare-inspired visual identity.
- Responsive desktop and mobile layouts.
- Consistent typography, spacing, and color system.
- Reusable React components.

## Tech Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS 4
- HTML5
- CSS3
- localStorage
- Git & GitHub
- Vercel

## Project Structure

```text
lumiere-skincare-store/
├── public/
│   └── img/
├── src/
│   ├── App.tsx
│   ├── Home.tsx
│   ├── Shop.tsx
│   ├── Product.tsx
│   ├── CartPages.tsx
│   ├── WishlistPage.tsx
│   ├── AccountPage.tsx
│   ├── shared.tsx
│   ├── cart.tsx
│   ├── wishlist.tsx
│   ├── account.ts
│   └── searchProducts.ts
├── index.html
├── package.json
├── vite.config.ts
└── README.md
```

*This is a simplified overview of the main project files.*

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

1. Clone the repository:

```bash
git clone https://github.com/sophiedlk/lumiere-skincare-store.git
```

2. Navigate to the project directory:

```bash
cd lumiere-skincare-store
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the local URL provided by Vite.

### Production Build

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

## Design System

LUMIÈRE uses a warm, minimal visual identity inspired by premium skincare brands.

### Color Palette

| Color | Hex |
|---|---|
| Ivory | `#F8F5F0` |
| Sand | `#E8DED2` |
| Taupe | `#8B7565` |
| Ink | `#292725` |
| Rose | `#C99D98` |

### Typography

- **Inter** — Interface text and readability.
- **Playfair Display** — Editorial headings and brand identity.

## Implementation Notes

- Wishlist and review data are stored locally using browser localStorage.
- Checkout is a frontend demonstration and does not process real payments.
- Account and order-related interfaces are not connected to a production backend.
- Real authentication and payment processing are not implemented.

## Deployment

The project is deployed on Vercel.

**Live Website:** https://lumiere-skincare-five.vercel.app/

## Future Improvements

- Backend and database integration.
- Secure user authentication.
- Real payment gateway integration.
- Admin dashboard.
- Automated testing and accessibility improvements.
- API-based product and review management.

## Author

**Sophia Delkash**

Computer Engineering Student | Frontend Developer

[GitHub Profile](https://github.com/sophiedlk)

---

*LUMIÈRE is a portfolio project created to demonstrate frontend development, responsive interface design, and interactive e-commerce functionality.*