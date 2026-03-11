# Portfolio Website

A modern, responsive personal portfolio website built with HTML, CSS, and JavaScript.

This project presents professional profile sections for:
- Hero and social links
- About Me
- Projects (with preview + modal details)
- Contact

It supports both light and dark themes with a persistent theme toggle.

## Live Design Highlights

- Clean, modern visual style
- Fully responsive layout (desktop, tablet, mobile)
- Animated hero background and gradient name text
- Project cards with inline `... more` interaction
- Modal popup for full project descriptions
- Accessible, icon-based contact and social actions

## Tech Stack

- HTML5
- CSS3 (custom properties, gradients, animations, responsive media queries)
- Vanilla JavaScript (menu toggle, theme persistence, modal logic)
- [Boxicons](https://boxicons.com/) for icons
- Google Fonts (`Sora`, `Space Grotesk`)

## Project Structure

```text
Portfolio-Website/
├── index.html
├── css/
│   └── style.css
└── js/
    └── script.js
```

## Getting Started

1. Clone this repository:
   ```bash
   git clone https://github.com/<your-username>/Portfolio-Website.git
   ```
2. Open the project folder.
3. Run `index.html` in your browser (or use VS Code Live Server).

## Key Functionality

- Mobile navigation menu toggle
- Theme switcher with `localStorage` persistence
- Project "more" buttons opening a modal with complete details
- Modal close by:
  - close button
  - clicking outside modal content
  - pressing `Esc`

## Customize

- Update personal details in `index.html`:
  - Name, title, about text
  - Social and contact links
  - Project titles and descriptions
- Adjust visual theme in `css/style.css`:
  - color variables in `:root` and `[data-theme="dark"]`
  - spacing, typography, animations

## Current Links

- GitHub: https://github.com/Benjie-gtb
- LinkedIn: https://www.linkedin.com/in/BenjieAgravante
- Email: agravantebenjie656@gmail.com

## License

This project is open for personal use and portfolio inspiration.
