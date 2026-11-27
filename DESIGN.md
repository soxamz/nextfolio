# Design System Document: The Terminal Editorial

## 1. Overview & Creative North Star
**Creative North Star: "The Precise Architect"**

This design system is a rejection of the "template" web. It moves away from soft, rounded consumer interfaces toward a high-fidelity, developer-native aesthetic that mirrors the precision of a code editor but carries the weight of a high-end editorial magazine. 

We achieve a signature look through **Brutalist Precision**: a world of 0px radii, razor-sharp edges, and aggressive typographic scales. The "template" look is broken by using intentional asymmetry—where content might be pushed to the far right of a wide grid—and by treating whitespace as a structural element rather than "empty" space. The system balances the coldness of a terminal with the sophistication of premium digital craftsmanship.

---

## 2. Colors
The palette is rooted in a "Deep Dark" philosophy. We use high-contrast accents against a near-black foundation to guide the eye with surgical intent.

*   **Foundation:** The core is `surface` (#131313) and `surface_container_lowest` (#0e0e0e). This provides a depth that feels bottomless and expensive.
*   **The Accent:** `primary_fixed` (#baf600) is our "Acid Green." It is to be used sparingly—like a syntax highlighter—to draw attention to interactive elements and critical data points.

### The "No-Line" Rule
Prohibit the use of 1px solid borders for sectioning. Traditionally, developers use borders to separate the "Header" from the "Hero." In this system, boundaries are defined strictly through background shifts. A `surface_container_low` (#1c1b1b) section should sit directly against a `surface` (#131313) background. The shift in tone is the boundary.

### Surface Hierarchy & Nesting
Treat the UI as a series of nested "Silicon Wafers." 
*   **Base:** `surface_dim`
*   **Primary Content Area:** `surface_container`
*   **Elevated Components (Cards/Modals):** `surface_container_highest`

### The "Glass & Gradient" Rule
While the user requested "no heavy gradients," we utilize **Tonal Vapor Gradients**. Use a subtle linear gradient from `primary` to `primary_container` only on primary CTAs to give them a "lit from within" appearance. For floating overlays, use **Glassmorphism**: a background of `surface_variant` at 60% opacity with a `20px` backdrop-blur.

---

## 3. Typography
We use a high-contrast typographic pairing to bridge the gap between "Design" and "Code."

*   **Display & Headlines (Space Grotesk):** This is our "Editorial" voice. Used at `display-lg` (3.5rem), it should feel authoritative and slightly oversized. Use it to break the grid—let headings bleed into margins.
*   **Body & Labels (Inter):** This is our "Functional" voice. It provides a clean, neutral balance to the aggressive display type. 
*   **Developer Aesthetic:** For technical details or metadata (e.g., commit hashes, tech stacks), use `label-md` but apply a `letter-spacing` of `0.05rem` to mimic a monospace feel, emphasizing the developer-native identity.

---

## 4. Elevation & Depth
In this system, elevation is not about "distance from the page" but "density of the material."

*   **The Layering Principle:** Avoid shadows for standard components. Depth is achieved by "stacking." A `surface_container_highest` (#353534) card placed on a `surface_container_lowest` (#0e0e0e) background creates an immediate, sharp hierarchy without the "fuzziness" of a shadow.
*   **Ambient Shadows:** If a floating element (like a dropdown) requires separation, use an ultra-diffused shadow: `box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5)`. Never use grey; the shadow must be a darker tint of the background.
*   **The "Ghost Border" Fallback:** Where a border is required for accessibility (e.g., input fields), use a "Ghost Border." Apply `outline_variant` (#434933) at **20% opacity**. It should be felt, not seen.
*   **0% Roundedness:** All containers, buttons, and inputs must have a `0px` border-radius. Any rounding compromises the "Precise Architect" aesthetic.

---

## 5. Components

### Buttons
*   **Primary:** Background `primary_fixed` (#baf600), text `on_primary_fixed` (#151f00). Sharp corners. Hover state: Shift background to `primary_fixed_dim`.
*   **Secondary:** Ghost style. Transparent background, "Ghost Border" (outline_variant @ 20%). On hover, background becomes `surface_container_high`.
*   **Tertiary:** Text-only. Use `label-md` in `primary_fixed`. Underline on hover with a 2px offset.

### Input Fields
*   **Default:** `surface_container_lowest` background with a bottom-only "Ghost Border."
*   **Focus:** The bottom border transitions to 100% opacity `primary_fixed`. No "glow" or outer rings.

### Cards & Lists
*   **The No-Divider Rule:** Never use `<hr>` or border-bottoms to separate list items. Use the **Spacing Scale** `spacing-6` (2rem) to create separation through "Air."
*   **Hover State:** Cards should not lift or grow. On hover, the background should simply shift from `surface_container` to `surface_container_high`.

### Additional Component: "The Syntax Badge"
For tech stacks (React, TypeScript), use a `surface_container_highest` background with `on_surface_variant` text. Include a small `2px` square of `primary_fixed` to the left of the text to mimic a "status: active" indicator in a terminal.

---

## 6. Do's and Don'ts

### Do:
*   **Embrace Asymmetry:** Align your "Display" headings to the left and your body copy to a 60% width column on the right.
*   **Use Mono-Spacing for Numbers:** Any numerical data (dates, project counts) should be styled with `Inter` but set to `font-variant-numeric: tabular-nums` for that "Code Editor" precision.
*   **Respect the "Acid":** Use the `primary_fixed` color only for things that are clickable or indicate status.

### Don't:
*   **No Border Radius:** Never use a border-radius. Even a 2px radius breaks the "Sharp" requirement of the system.
*   **No Soft Shadows:** Avoid traditional Material Design shadows. They feel too "consumer" and "friendly" for this professional developer portfolio.
*   **No Standard Grids:** Avoid simple 12-column centered layouts. Try 4-column layouts with large "Dead Zones" (intentional empty columns) to create a premium, gallery-like feel.