# Portfolio Website Builder

A no-code **Personal Portfolio Website Builder** where anyone can create, customize, preview in real time, and download their own responsive portfolio website in 2 minutes.

## Live Demo

- **Live Demo:** [View Live Demo](#) *(replace `#` with your GitHub Pages URL after deploying)*

## Features

- **Top Yellow Edit Panel ("Create Your Portfolio in 2 Minutes"):** Simple, plain-English form inputs with helper text under every field—no HTML or CSS knowledge required.
- **Instant Live Preview:** Every change to your Name, Role / Title, About Me, Email, LinkedIn, GitHub, Skills, and Projects updates the purple-and-white portfolio preview immediately as you type.
- **Sample Portfolio Starter:** Automatically displays a sample portfolio (**Rachita Basu — Aspiring Data Analyst & Software Developer**) before you start typing so the preview never looks empty, plus a **Load Sample Example into Inputs** button if you want to edit the sample directly.
- **Dynamic Skills Manager:** Add skills as pills (`+ Add Skill` or press `Enter`) and remove individual skills anytime.
- **Unlimited Projects Manager:** Add as many projects as you want (Project Name, Description, Tech Used, Live Demo Link, GitHub Link) and delete any project with one click.
- **Working Contact Section:** Includes your clickable email address and a contact form that validates inputs and shows a `"Thank you!"` confirmation message on submit.
- **Auto-Save in Browser:** All edits automatically save to `localStorage` so your work stays intact if you refresh the page.
- **One-Click Portfolio Export:** Click **Download My Portfolio** to download a complete, standalone `.html` file ready to open locally or host on GitHub Pages.
- **Reset / Start Fresh:** Clear all saved inputs with one click whenever you want to start over.
- **Mobile-Friendly Design:** Responsive layout tailored for both desktop and mobile screens.

## How to Use

1. **Open the Builder:** Open `index.html` in your browser (or visit your hosted GitHub Pages URL).
2. **Fill In Your Details (Top Yellow Edit Panel):**
   - Enter **Your Name**, **Your Role / Title**, **Your About**, **Your Email**, **Your LinkedIn Link**, and **Your GitHub Link**.
   - Type each skill in **Your Skills** and click **+ Add Skill** (or press `Enter`).
   - Add each project in **Your Projects** and click **+ Add Project**.
3. **Review the Live Preview (Bottom Section):** Scroll down or click **Jump to Live Preview** to inspect your purple-and-white portfolio and test the contact form.
4. **Download & Deploy:** Click **Download My Portfolio** to save your standalone HTML portfolio file. To host it on GitHub Pages, rename the downloaded file to `index.html` and upload it to a GitHub repository with GitHub Pages enabled.

## Project Structure

```text
├── index.html      # Edit Panel (top) + Live Portfolio Preview (bottom)
├── css/
│   └── style.css   # Yellow editor panel & purple/white responsive portfolio styles
├── js/
│   └── script.js   # Live preview rendering, localStorage auto-save, and HTML export
└── README.md       # Project documentation
```

## Built With

- **HTML** — Semantic structure for the editor panel and live portfolio preview
- **CSS** — Responsive Flexbox/Grid layouts, yellow editor theme, and purple + white portfolio styling
- **JavaScript** — Instant DOM updates, `localStorage` persistence, form validation, and standalone `.html` file export
