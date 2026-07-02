# LLM Code Generation Prompts - Bento Grid Portfolio

Use these prompts with an AI assistant to generate or customize the components and styles of your bento-grid portfolio website.

---

## 1. Bento Grid Layout and Base Card

**System/Context:** React + Vite + Tailwind CSS v3 + Framer Motion.

**Prompt:**
```text
Create a responsive Bento Grid layout in React using Tailwind CSS and Framer Motion.
Requirements:
1. Create a `BentoGrid` container component that establishes a grid. On mobile it should stack vertically (1 column), and on desktop (screens larger than `sm`), it should be an 8-column by 5-row grid. Set a fixed height on desktop (e.g., 770px) and allow it to adjust dynamically on mobile.
2. Create a `BentoCard` wrapper component. It should accept a `drag` boolean prop. If true, use Framer Motion to make the card draggable. Use elastic constraints (dragConstraints={ left: 0, right: 0, top: 0, bottom: 0 } and dragElastic={0.2}) so it snaps back to its grid position when released.
3. The cards should have a glassmorphism look in dark mode: a dark border (`border-dark-3`), rounded corners (`rounded-xl`), and an inset box shadow (`[box-shadow:0_0px_60px_-20px_#ffffff1f_inset]`). In light mode, swap it to a light background with an inset shadow (`dark:[box-shadow:3px_3px_40px_5px_#c6c6c635_inset]`).
4. Include a subtle hover overlay effect using absolute positioning and Tailwind classes (`group-hover:bg-neutral-800/10` and custom transition duration).
```

---

## 2. Background Shaders & Ellipse Grids

**Prompt:**
```text
Create a React background component that replicates the "Cloud Shader" look from modern minimal portfolios.
Requirements:
1. The background should consist of a repeating SVG grid pattern that is skewed slightly (`skew-y-12`) and masked using a radial gradient so it fades out toward the edges of the screen.
2. For the light theme, add multiple absolute-positioned blurred cloud vectors (`filter:blur(180px)`) that blend into the background using blend modes (`mix-blend-mode:plus-lighter`).
3. For the dark theme, keep a dark background color (`bg-dark-1`) with a subtle grid pattern and a radial glow in the center.
4. Ensure it has a z-index of `-10` so it sits behind the entire portfolio layout, and is fully responsive.
```

---

## 3. Profile Card with Theme Toggle

**Prompt:**
```text
Create a `ProfileCard` component for the Bento Grid.
Requirements:
1. It should occupy columns 3 to 6 and rows 1 to 2 on a desktop grid.
2. Left side: Display a rounded profile avatar (size-16, rounded-3xl), Name, and Handle.
3. Right side: A circular theme toggle button that switches between Dark and Light mode. On toggle, add/remove the `dark` class from the `document.documentElement` and swap the toggle icon (Sun/Moon).
4. Content: A header (e.g. "Automation Engineer") and a short bio paragraph.
5. Bottom Left: Add a small, italicized quote or joke in a monospace font (visible only on desktop).
6. Bottom Right: A pulsing green dot next to the text "Available for work".
7. Styling should adapt seamlessly to light and dark modes (bg, border, text).
```

---

## 4. Interactive Projects Card (Ripple Animation)

**Prompt:**
```text
Create a `ProjectsCard` component that acts as a giant link to a projects page.
Requirements:
1. It should occupy columns 7 to 8 and rows 2 to 3 on desktop.
2. Styling: Deep purple background on dark mode, bright blue on light mode.
3. Center element: A rotating Settings/Cog icon (`animate-spin-slow` in CSS/Tailwind) that stands out visually.
4. Hover effect: When the user hovers over the card, scale it slightly (`hover:scale-105`) and transition smoothly.
5. Ripple animation: Underneath the content, render 6-8 concentric circles that animate outwards continuously. Implement the ripple keyframe animation: scale from 1 to 1.5, fade out, and set staggered animation delays for each circle.
6. Bottom Right: Add decorative Unicode symbols or kanji (e.g., "工芸") in a bold sans-serif font.
```

---

## 5. Daily Tool Stack (Floating Dock)

**Prompt:**
```text
Create a `ToolsCard` component for the Bento Grid.
Requirements:
1. It should occupy columns 3 to 6 and rows 3 to 5 on desktop.
2. It should have a split layout:
   - Left side: A floating vertical dock of tool icons (VS Code, Figma, etc.). The dock should have a glassmorphic blurred background, and each icon wrapper should scale up on hover (`hover:scale-125`).
   - Middle: A bold typographic title: "DAILY Tool STACK."
   - Right side: A bordered panel with a monospace loading text ("Fetching from NASA..." or similar status) mimicking an API fetch.
3. Keep the layout responsive, shifting to a row alignment for the floating icons on mobile.
```

---

## 6. Horizontal Projects Carousel

**Prompt:**
```text
Create a horizontal scrolling `Projects` page layout.
Requirements:
1. It should have a back navigation button (arrow icon) on the top left.
2. On the top right, add two circular navigation buttons (Left/Right arrows) to manually scroll the projects container.
3. The main content is a horizontal list of project cards (`flex flex-row overflow-x-scroll scroll-smooth`). Hide scrollbars via Tailwind (`[scrollbar-width:none]`).
4. Each project card should be a large vertical rectangle (e.g. w-64 h-[20rem] on mobile, w-[26rem] h-[35rem] on desktop) with:
   - A blurred background project image that transitions to sharp on hover.
   - Text overlays: Category, Title, and Tags at the bottom (Nextjs, Tailwind, etc.).
   - A Github icon + link that slides in from the left and scales up (`group-hover:translate-x-0 opacity-100`) when hovering over the card.
5. Animate the initial load of the project cards using Framer Motion (sliding up and fading in sequentially).
```
