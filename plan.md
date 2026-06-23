# Implementation Plan - King Farm (Agricultural Marketplace)

Developing a comprehensive agricultural marketplace "King Farm" with client, breeder (seller), and administrator interfaces. This version will focus on a high-fidelity frontend prototype with client-side state management, adhering to the project's premium agricultural aesthetic (Dark Green, White, Gold).

## Scope Summary
- **Client Interface:** Product browsing, categories (Rabbits, Chickens, Quails, etc.), product details, shopping cart, checkout (simulation), and user profile.
- **Breeder Interface:** Dashboard, product management (CRUD), farm profile, and sales tracking.
- **Admin Interface:** Global dashboard, user/seller validation, order overview, and content management (breeding tips).
- **Core Features:** Multi-category filtering, WhatsApp integration, reservation system simulation, and multi-vendor architecture readiness.
- **Non-Goals:** Real-time database persistence (Firebase), production payment gateway integration (simulated only), and push notifications.

## Assumptions & Open Questions
- **Assumption:** Since Supabase/Firebase is out of scope for this session, all data will be managed via local state/localStorage.
- **Assumption:** The app is a "mobile-first" web application using React + Tailwind CSS.
- **Question:** Are there specific preferred fonts for the "Agricultural Premium" look? (Defaulting to elegant Sans-serif with serif accents for headings).

## Affected Areas
- **UI/Components:** Navigation (bottom bar for mobile), product cards, interactive dashboards, forms for product entry.
- **State Management:** React Context or a robust local store to handle the cart, user sessions (Client/Breeder/Admin), and product listings.
- **Assets:** Thematic images for livestock and agricultural products.

## Ordered Phases

### Phase 1: Foundation & Design System
- Define the color palette (Dark Green, Gold, White) in `tailwind.config.js` or `index.css`.
- Set up shared UI components (Buttons, Inputs, Cards, Layout containers).
- **Owner:** `frontend_engineer`

### Phase 2: Client Interface (The Marketplace)
- Implement Home screen with banners and featured products.
- Create Category navigation and Product Listing pages with filters (Race, Price, etc.).
- Build the Product Detail page (multi-photo display, livestock specs).
- **Owner:** `frontend_engineer`

### Phase 3: Transactional Flow
- Shopping cart management (add/remove/quantities).
- Checkout flow including shipping info and payment method selection (Orange, MTN, Wave, etc.).
- Reservation system UI (partial payment/deposit simulation).
- **Owner:** `frontend_engineer`

### Phase 4: Breeder & Admin Dashboards
- Breeder portal: Product management forms, farm profile editor, and sales stats.
- Admin portal: Global overview, seller approval queue, and "Conseils d'élevage" (CMS) section.
- **Owner:** `frontend_engineer`

### Phase 5: Final Polishing & Local State
- Integrate all sections with a unified state provider.
- Add the floating WhatsApp button and final UX refinements.
- **Owner:** `quick_fix_engineer`

## Execution Handoff

**Plan status:** ready

**Dispatch order:**
1. frontend_engineer — Build the core UI, routing, and all three interfaces (Client/Breeder/Admin).
2. quick_fix_engineer — Final styling tweaks and WhatsApp integration.

**Per-agent instructions:**

### 1. frontend_engineer
- **Phases:** 1, 2, 3, 4
- **Scope:** Create a multi-role React application.
- **Files:** `src/App.tsx`, `src/components/*`, `src/pages/*`, `src/context/*`.
- **Depends on:** none
- **Acceptance criteria:** 
    - Functional routing between Client, Breeder, and Admin sections.
    - Working shopping cart (state-based).
    - Responsive "Agricultural Premium" design using `#064e3b` (Dark Green) and `#d4af37` (Gold).
    - Forms for adding livestock with specific fields (Race, Age, Weight).

### 2. quick_fix_engineer
- **Phases:** 5
- **Scope:** Add the floating WhatsApp button (0716386010), refine CSS transitions, and fix any layout issues.
- **Files:** `src/index.css`, `src/components/FloatingWhatsApp.tsx`.
- **Depends on:** frontend_engineer
- **Acceptance criteria:** 
    - WhatsApp button is visible on all client pages.
    - UI colors strictly match the "King Farm" brand guidelines.
