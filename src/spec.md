# Specification

## Summary
**Goal:** Build a cohesive, modern, mobile-first multi-page marketing website for “Kashmir Vibes Tour & Travel Co” with a premium Kashmir-inspired theme, detailed tour packages, and an inquiry flow that persists inquiries on-chain.

**Planned changes:**
- Create responsive site structure with consistent header/nav and footer across: Home, About Us, Tour Packages, Custom Tour Planner, Gallery, Testimonials, Contact Us.
- Apply a consistent Kashmir-inspired visual theme (Tailwind styling + subtle lightweight animations) across all pages.
- Implement Tour Packages with categorized package cards and details (duration, places, inclusions, highlights, INR price) and per-package “Enquire Now/Book Now” CTAs driven by a single editable frontend data/config file.
- Build inquiry flow: validated contact form (name, phone, email, travel dates, message), CTA prefill context, WhatsApp click-to-chat with prefilled message, mailto link to geva41460@gmail.com, and Google Maps embed for the provided address.
- Add backend Motoko canister persistence for inquiries (including createdAt timestamp and optional context) plus a query method to list inquiries.
- Implement Custom Tour Planner guided form (travelers, dates, budget, interests/preferred locations) that generates a summary and routes into inquiry submission (form + WhatsApp + mailto) without losing entered info.
- Create Gallery (grid + modal/lightbox viewing) and Testimonials (cards with names, review text, optional rating) and add “trust badge” style elements across relevant pages.
- Add SEO/performance/accessibility basics: semantic headings, per-page titles/meta descriptions, lazy-loaded/optimized images, keyboard focus states and aria labels where needed.
- Add prominent CTAs site-wide and ensure business contact details (address, email, both phone numbers) are clearly visible and clickable.
- Generate and use custom static visual assets stored under `frontend/public/assets/generated`, including a Home hero visual and gallery images if real photos are not provided.

**User-visible outcome:** Visitors can browse a polished travel agency website, explore detailed Kashmir tour packages, view gallery/testimonials, plan a custom trip, and send inquiries via form/WhatsApp/email (with package/planner context), while inquiries are stored in the canister for later review.
