# Borrowly Landing (React + Vite + Tailwind)

Single-page landing recreated from the provided design, split into exactly 6 components and styled with Tailwind CSS.

## Stack
- React (Vite)
- Tailwind CSS (PostCSS/Autoprefixer)

## Getting Started
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the dev server:
   ```bash
   npm run dev
   ```
3. Open the printed local URL in your browser.

## Project Structure
```
src/
  components/
    ApplyCard.jsx          # Component 4
    ComparisonTable.jsx    # Component 5
    FeesTable.jsx          # Component 6
    HowToChoose.jsx        # Component 3
    InterestRates.jsx      # Component 1
    LendersWidget.jsx      # Component 2
  App.jsx                  # Composes all 6 components into one page
  index.css                # Tailwind entry + design tokens
  main.jsx
tailwind.config.js
postcss.config.js
```

## Notes
- Typography uses the Inter font via Google Fonts.
- Tailwind is configured to scan `index.html` and all files under `src/`.

