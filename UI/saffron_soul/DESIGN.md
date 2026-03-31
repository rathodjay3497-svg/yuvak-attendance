# Design System Document

## 1. Overview & Creative North Star: "The Digital Sanctuary"

This design system moves away from the sterile, "spreadsheet-style" management systems of the past. Our Creative North Star is **"The Digital Sanctuary."** The goal is to balance the high-utility requirements of data entry and reporting with a sense of calm, reverence, and service.

The interface rejects the "boxy" nature of standard SaaS platforms. Instead, it utilizes **Editorial Asymmetry**—where large typographic headlines create a strong anchor point, and content cards float with generous breathing room. By layering surfaces rather than boxing them in, we create a mobile-first experience that feels like a premium digital publication rather than a heavy database.

---

## 2. Colors & Tonal Depth

The palette is rooted in the spiritual significance of Saffron (`primary: #a83900`) and the calm stability of Devotional Blue (`secondary: #005faf`).

### The "No-Line" Rule
Standard UI relies on borders to separate content. In this system, **1px solid borders are prohibited for sectioning.** 
- Boundaries must be defined through background color shifts.
- Use `surface-container-low` for secondary content areas sitting on a `surface` background.
- This creates a seamless, "liquid" flow that reduces cognitive load during heavy data entry.

### Surface Hierarchy & Nesting
Treat the UI as physical layers of fine paper. 
- **Base Layer:** `surface` (#faf8ff)
- **Primary Content Areas:** `surface_container_low` (#f2f3fd)
- **Interactive Cards:** `surface_container_lowest` (#ffffff) for maximum "pop" and legibility.
- **Deep Nesting:** Use `surface_container_high` (#e7e7f1) only for inset utility panels (like a sidebar or a mobile bottom sheet handle).

### The "Glass & Gradient" Rule
To add "soul" to the functional reporting tools:
- **Floating Navigation:** Use `surface` at 80% opacity with a `backdrop-blur` of 20px.
- **Hero State Transitions:** Use a subtle linear gradient from `primary` (#a83900) to `primary_container` (#ff966e) for high-level summary cards (e.g., total attendance) to provide a professional, warm glow.

---

## 3. Typography: The Editorial Voice

We pair **Manrope** (modern, geometric, authoritative) for displays with **Public Sans** (neutral, highly legible) for utility.

*   **Display & Headlines (Manrope):** Use `display-md` for landing screens and `headline-sm` for section headers. These should be set with tight letter-spacing (-0.02em) to feel "custom."
*   **Titles & Body (Public Sans):** `title-md` is the workhorse for card headings. `body-md` is the standard for data entry.
*   **The Accessibility Hierarchy:** Large headlines provide a clear "landmark" for the user, while the high-contrast `on_surface_variant` (#554336) ensures that labels are readable even in bright outdoor environments (common for community service events).

---

## 4. Elevation & Depth: Tonal Layering

We convey hierarchy through **Tonal Layering** rather than shadows.

*   **The Layering Principle:** Place a `surface_container_lowest` card on a `surface_container_low` background. This creates a natural "lift" without the "muddy" look of traditional drop shadows.
*   **Ambient Shadows:** For floating action buttons or critical "Add" modals, use an extra-diffused shadow: `box-shadow: 0 12px 32px rgba(25, 27, 34, 0.06)`. Note the low 6% opacity—it should feel like ambient light, not a dark glow.
*   **The "Ghost Border":** If a border is required for input field clarity, use `outline_variant` (#dbc2b0) at **20% opacity**. It should be a suggestion of a line, not a hard barrier.

---

## 5. Components

### Buttons & Chips
*   **Primary Action:** `primary` (#a83900) background with `on_primary` (#ffffff) text. Use `xl` (0.75rem) roundedness.
*   **Selection Chips:** Use `secondary_fixed` (#d4e3ff) for unselected states and `secondary` (#005faf) with `on_secondary` (#ffffff) for active states. This clearly distinguishes "Filter" actions from "Commit" actions.

### Data Entry (Input Fields)
*   **The "Soft Input":** Inputs should use `surface_container_low` backgrounds. Focus states shift to `surface_container_lowest` with a 2px `secondary` (#005faf) bottom-bar only. No full-box focus rings.
*   **Error States:** Use `error` (#ba1a1a) for helper text and `error_container` as a very subtle background tint for the field.

### Cards & Reporting
*   **No Dividers:** Forbid the use of line dividers in lists. Use `spacing.8` (1.75rem) of vertical white space to separate list items, or alternating tonal shifts between `surface_container_low` and `surface`.
*   **The Progress Ring:** For reporting goals (e.g., service hours), use `tertiary` (#795900) to represent "Sacred Growth"—a color that stands apart from the functional blue and saffron.

### Contextual Components
*   **The "Seva" Counter:** A custom floating component for quick-entry attendance. Use a Glassmorphic container (`surface` at 70% opacity) pinned to the bottom right.

---

## 6. Do’s and Don’ts

### Do
*   **Do** use `spacing.20` and `spacing.24` for top-level padding to give the data "room to breathe."
*   **Do** use `manrope` for numbers in reports—it has a sophisticated, modern feel for data.
*   **Do** use iconography with a "Light" or "Thin" weight to maintain the high-end editorial aesthetic.

### Don’t
*   **Don’t** use pure black (#000000) for text. Always use `on_surface` (#191b22) to keep the contrast soft and professional.
*   **Don’t** use standard `0.25rem` (sm) rounding for everything. Use `xl` (0.75rem) for main containers and `full` for buttons to evoke a friendlier, more modern "service-oriented" feel.
*   **Don’t** use "Alert Red" for everything—reserve `error` for critical data failures. Use `tertiary` for warnings or pending status to keep the mood calm.