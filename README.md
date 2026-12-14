# Carbide Cutters - High-Speed Precision Milling

A responsive e-commerce web application for the **MK Tooling** Carbide Cutters & Precision CNC Milling catalog.

## Features

- **Visual Fidelity**:
  - Exact promotional announcement bar with discount banner.
  - Custom vector SVG rendition of the **MK TOOLING** geometric hex logo.
  - Studio 3D pedestal category slider with authentic metallic endmills and ballnose cutters.
  - Custom double-line rounded photo frames matching industrial tool photography.
  - Comprehensive trust badges section (GST Input Credit, 7-Day Return, Lowest Prices, Highest Quality).
  - Authentic footer with app store badges, social channels, and 14 payment gateway badges.

- **Interactive E-Commerce Functionality**:
  - **Dynamic Slide-out Cart Drawer**: Real-time item count, quantity increment/decrement, dynamic free-shipping progress meter towards ₹999, subtotal calculations, and checkout button.
  - **Quick View Modal**: Modal with enlarged preview, technical specifications table (material, hardness, flutes, coating, delivery), and instant cart addition.
  - **Smart Filtering & Sorting**: Dual-handle interactive price range slider with numeric inputs, brand checkboxes with counts, product type toggles, and sorting options.
  - **Animated Live Search**: Search bar with rotating keyword placeholder animation and instant live search filtering.
  - **Wishlist & Toast Notifications**: Interactive wishlist hearts and toast alerts.
  - **Floating WhatsApp Widget**: Direct WhatsApp chat integration.

- **Responsive Design**:
  - Fully responsive across desktop (>1200px), tablet (900px - 1200px), and mobile (<900px).
  - Touch-friendly slide-out mobile drawer menu with hamburger toggle.

## Tech Stack

- **Next.js (App Router)** & **React**: Dynamic product catalog, category filtering, search, cart drawer, and checkout flows.
- **TypeScript**: Strongly typed product catalog (`lib/catalog-data.ts`) and company/category metadata (`lib/mk-tooling-data.ts`).
- **Tailwind CSS v4**: Theme tokens and responsive styling in `app/globals.css`.

## Getting Started

Run the development server:

```bash
npm run dev
```

Then visit `http://localhost:3000` in your browser.
