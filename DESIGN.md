# Design System Strategy: The Organic Curator

## 1. Overview & Creative North Star
This design system is built upon the "Organic Curator" philosophy. Unlike the cluttered, high-velocity feel of typical e-commerce, this system treats grocery shopping as a serene, editorial experience. It draws inspiration from high-end culinary journals—prioritizing white space, breathable layouts, and tactile depth.

The system intentionally breaks the rigid "box-and-line" template of traditional web design. We replace mechanical borders with **Tonal Layering** and **Asymmetric Breathing Room**, ensuring the digital interface feels as fresh and premium as the produce it represents.

---

## 2. Colors: Tonal Atmosphere
The palette is rooted in soft greens and warm neutrals to evoke nature and reliability. We move away from flat surfaces by utilizing a sophisticated hierarchy of containers.

### The "No-Line" Rule
**Strict Mandate:** Designers are prohibited from using 1px solid borders to define sections. Layout boundaries must be established through:
*   **Background Shifts:** Placing a `surface-container-low` (#f3f4e9) element against a `surface` (#fafaf1) background.
*   **Negative Space:** Using the spacing scale (e.g., `spacing-16` or `spacing-20`) to define group boundaries.

### Surface Hierarchy & Nesting
Treat the UI as physical layers of fine paper. 
*   **Lowest Layer:** `surface-container-lowest` (#ffffff) for floating high-priority cards.
*   **Base Layer:** `surface` (#fafaf1) for general page backgrounds.
*   **Secondary Layer:** `surface-container` (#edefe2) for sidebar or footer backgrounds.

### Glass & Gradient Soul
To avoid a "flat" feel, use **Glassmorphism** for navigation bars and sticky headers. Use `surface` at 80% opacity with a `backdrop-filter: blur(12px)`. For Primary CTAs, apply a subtle linear gradient from `primary` (#386948) to `primary_dim` (#2b5d3c) at a 145-degree angle to add a "signature" polish.

---

## 3. Typography: Editorial Authority
We utilize a pairing of **Plus Jakarta Sans** for structure and **Manrope** for warmth.

*   **Display & Headlines (Plus Jakarta Sans):** These are our "Voice." Use `display-lg` (3.5rem) for hero statements with a tight `-0.02em` letter spacing. This conveys a modern, curated authority.
*   **Title & Body (Manrope):** These are our "Information." Manrope’s geometric but friendly curves make product descriptions legible and inviting.
*   **Hierarchy Tip:** Use `on_surface_variant` (#5c6155) for secondary body text to reduce visual noise while maintaining high readability.

---

## 4. Elevation & Depth: The Layering Principle
We reject the standard "Drop Shadow" in favor of natural light physics.

*   **Tonal Layering:** Depth is achieved by "stacking." Place a `primary_container` (#b9efc5) card on a `surface` background to create a soft, natural lift.
*   **Ambient Shadows:** For floating elements (like a "Cart Preview"), use a shadow with a 24px blur and 4% opacity, using the `on_surface` color (#30342a) as the shadow tint. This mimics soft sunlight rather than a digital effect.
*   **The "Ghost Border" Fallback:** If an edge must be defined for accessibility, use `outline_variant` (#b0b4a5) at **15% opacity**. This creates a "suggestion" of a line without cutting through the visual flow.

---

## 5. Component Guidelines

### Buttons: Tactile Interaction
*   **Primary:** Uses the `primary` (#386948) fill with `on_primary` (#e8ffe9) text. Corner radius: `xl` (1.5rem). The high roundness makes the action feel "soft" and approachable.
*   **Secondary:** No fill. Use a `surface-container-high` (#e7e9dc) background on hover.

### Cards: The Product Showcase
*   **The Rule:** Forbid divider lines within cards.
*   **Structure:** Use a `surface-container-lowest` (#ffffff) base. Group information using the spacing scale (e.g., `3.5` for title-to-price gap). Images must use `rounded-lg` (1rem) to maintain the friendly aesthetic.

### Input Fields: Clean & Minimal
*   **Styling:** Use `surface-container-low` (#f3f4e9) as the fill. On focus, transition the background to `surface-container-highest` (#e1e4d5). 
*   **Errors:** Use `error` (#a83836) for text and a `10% opacity error` tint for the background fill.

### Bespoke Components for This System
*   **The "Freshness Badge":** A soft-pill chip using `secondary_container` (#dce9ae) background and `on_secondary_container` (#4b5629) text, placed overlapping the corner of product images.
*   **Floating Cart Summary:** A glassmorphic panel anchored to the bottom-right using `surface-container-lowest` at 90% opacity.

---

## 6. Do’s and Don’ts

### Do:
*   **Do** use asymmetrical spacing in hero sections (e.g., more padding on the left than the right) to create an editorial feel.
*   **Do** prioritize high-quality, "lifestyle" imagery (e.g., ingredients on a wooden table) over isolated studio shots.
*   **Do** use the `rounded-full` (9999px) token for interactive elements like search bars and chips to emphasize the "friendly" store personality.

### Don’t:
*   **Don’t** use a 100% opaque `outline` (#787c70) for any container; it breaks the organic flow.
*   **Don’t** use pure black (#000000) for text. Always use `on_surface` (#30342a) to maintain the soft, warm aesthetic.
*   **Don’t** crowd the layout. If you feel a section needs a divider, first try increasing the vertical spacing to `spacing-12` or `spacing-16`.

### Responsive Note
On mobile, the Tonal Layering becomes even more vital. Use `surface-container-low` for the main feed background and `surface-container-lowest` for product cards to ensure elements "pop" without the need for heavy, screen-cluttering borders.