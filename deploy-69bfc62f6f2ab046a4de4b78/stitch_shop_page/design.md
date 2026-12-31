# Editorial Design System: The Artisanal Digital Patisserie

## 1. Overview & Creative North Star
The Creative North Star for this design system is **"The Sensory Boutique."** 

Unlike standard e-commerce templates that prioritize utility over emotion, this system treats the interface as a physical, high-end pastry box. We move away from the rigid, "app-like" grid in favor of an **Editorial Layout**—one that mimics the flow of a luxury lifestyle magazine or a curated Instagram gallery. 

By utilizing intentional asymmetry, overlapping elements (e.g., an image bleeding into a text container), and a drastic typographic scale, we transform a simple transaction into a "craveable" experience. Every interaction should feel soft, intentional, and expensive.

---

## 2. Color & Surface Philosophy
The palette is rooted in warmth and softness, moving away from harsh pure whites (#FFFFFF) to a layered cream ecosystem.

### The "No-Line" Rule
**Prohibit all 1px solid borders for sectioning.** Structural separation must be achieved exclusively through background color shifts or tonal transitions. Use `surface-container-low` (#f7f3e8) against the `background` (#fdf9ee) to define areas.

### Surface Hierarchy & Nesting
Treat the UI as a series of stacked, fine papers. 
- **Base Layer:** `surface` (#fdf9ee)
- **Secondary Sectioning:** `surface-container-low` (#f7f3e8)
- **Interactive Cards:** `surface-container-lowest` (#ffffff) sitting atop a tinted section.
- **Active Overlays:** `surface-bright` (#fdf9ee) with a backdrop blur.

### The Glass & Gradient Rule
To prevent a "flat" feel, use **Glassmorphism** for floating headers or navigation bars. Use the `surface` color at 80% opacity with a `backdrop-filter: blur(20px)`. 
For high-impact CTAs, apply a **Signature Glow**: a subtle linear gradient from `primary` (#82505c) to `primary-container` (#f8b8c6) at a 135-degree angle.

---

## 3. Typography
The typography is a dialogue between the "Hand-Crafted" (Serif) and the "Precision-Made" (Sans-Serif).

*   **Display & Headlines (Noto Serif):** Used for storytelling and product titles. Use `display-lg` (3.5rem) for hero statements to create an "Instagram Editorial" look. The serif weight conveys the artisanal heritage of the patisserie.
*   **Body & Labels (Plus Jakarta Sans):** A modern, geometric sans-serif that ensures high readability at smaller scales. Use `body-md` (0.875rem) for product descriptions and `label-sm` (0.6875rem) for nutritional or metadata info.
*   **The Contrast Rule:** Always pair a `headline-lg` with a `body-md`. The significant jump in scale creates the "premium" feel found in high-end print media.

---

## 4. Elevation & Depth
We reject traditional "Material" shadows. Depth is achieved through **Tonal Layering** and **Ambient Light simulation.**

### The Layering Principle
Instead of shadows, stack surface tiers. A `surface-container-highest` (#e6e2d8) button on a `surface` (#fdf9ee) background provides enough contrast to be interactive without adding visual "noise."

### Ambient Shadows
If a "floating" effect is required (e.g., a "Quick Add" modal), use an **Ambient Glow**:
- **Color:** `on-surface` (#1c1c15) at 6% opacity.
- **Blur:** 40px to 60px.
- **Spread:** -10px (to keep the shadow "tucked" under the element).

### The "Ghost Border" Fallback
If accessibility requires a container boundary, use a **Ghost Border**: `outline-variant` (#d5c2c5) at 15% opacity. Never use 100% opacity for lines.

---

## 5. Components & Elements

### Buttons
*   **Primary:** Background: `primary` (#82505c); Text: `on-primary` (#ffffff); Radius: `full` (9999px). Use a subtle inner shadow for a "pressed" look.
*   **Secondary:** Background: `primary-container` (#f8b8c6); Text: `on-primary-container` (#764652); Radius: `xl` (3rem).
*   **Tertiary/Ghost:** No background. `label-md` uppercase with 1px letter spacing.

### Cards & Product Grids
**Strict Rule: No dividers.** 
- Use the **Spacing Scale `8` (2.75rem)** to separate items. 
- Use `roundedness-lg` (2rem) for all product imagery.
- Product titles should use `title-lg` and be placed with an asymmetrical offset (e.g., slightly overlapping the image) to break the "grid" feel.

### Chips (Flavors & Categories)
- **Selection Chips:** Use `secondary-container` (#fed0c1) with `on-secondary-container` (#79574c).
- **Shape:** Always `full` (pill-shaped) to mimic the roundness of a macaron.

### Input Fields
- **Style:** Minimalist underline or soft-tinted box. 
- **Background:** `surface-container-lowest` (#ffffff).
- **Radius:** `md` (1.5rem).
- **State:** On focus, the border transitions to a `primary` (#82505c) "Ghost Border" (20% opacity).

---

## 6. Do’s and Don’ts

### Do:
*   **Embrace Whitespace:** Use `spacing-16` or `spacing-20` between major sections to let the food photography breathe.
*   **Asymmetrical Compositions:** Place a large product image on the left and a small text block on the bottom right to create a "scrolled gallery" feel.
*   **Micro-animations:** Buttons should "grow" slightly (scale 1.02) on hover with a soft spring transition.

### Don't:
*   **Don't use hard black (#000000):** Use `on-surface` (#1c1c15) for text to maintain the soft, organic aesthetic.
*   **Don't use sharp corners:** Even "small" components must use at least `roundedness-sm` (0.5rem).
*   **Don't use standard icons:** Use "Thin" or "Light" weight icons with rounded caps to match the `plusJakartaSans` font weight.
*   **Don't use dividers:** If you feel the need to use a line, you haven't used enough white space. Use the `spacing` scale instead.