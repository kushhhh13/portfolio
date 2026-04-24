# Kushpreet Singh — Portfolio

A React Router portfolio built for **Assignment 4**. Two pages, deployed to GitHub Pages.

Live site → _add link after deploy_
GitHub repo → _add link after pushing_

## Tech

- **React 18** + **React Router 6** (`HashRouter`, required for GitHub Pages)
- Create React App (`react-scripts`)
- Custom CSS — no UI framework
- Fonts: Fraunces (display), Inter Tight (body), JetBrains Mono (labels) — via Google Fonts
- `gh-pages` for one-command deploys

## Getting started

```bash
# install dependencies
npm install

# run locally at http://localhost:3000
npm start

# production build
npm run build
```

## Before you deploy — three things to change

1. **Your GitHub username** — in `package.json`, change:
   ```json
   "homepage": "https://your-username.github.io/portfolio"
   ```
   to your actual username (e.g. `https://kushpreetsingh.github.io/portfolio`).

2. **Your GitHub repo links** — in `src/pages/Projects.js`, find the two `github:` fields inside the `projects` array and replace the placeholder URLs with your real repository links.

3. **(Optional) Profile photo** — `src/components/Monogram.js` renders a designed monogram card as the profile picture. If you want to use a real photo instead, drop it into `public/` and replace `<Monogram />` in `src/pages/Home.js` with:
   ```jsx
   <img src={`${process.env.PUBLIC_URL}/photo.jpg`} alt="Kushpreet Singh" className="monogram" />
   ```

## Deploy to GitHub Pages (the assignment steps, spelled out)

### 1. Create the repo

1. Open [github.com/new](https://github.com/new).
2. Name it **`portfolio`**.
3. Keep it **Public**. Don't tick "Add a README" — this project already has one.
4. Create.

### 2. Push the code

From inside this folder:

```bash
git init
git add .
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/portfolio.git
git push -u origin main
```

Confirm the files show up on GitHub before moving on.

### 3. Deploy

```bash
npm run deploy
```

This runs `npm run build`, then pushes the build output to a `gh-pages` branch.

### 4. Enable GitHub Pages

1. On GitHub, open the repo → **Settings** → **Pages**.
2. Under **Source**, choose the **`gh-pages`** branch, folder **`/ (root)`**, and save.
3. Wait ~1 minute. Your site will go live at:
   ```
   https://YOUR-USERNAME.github.io/portfolio
   ```

### Re-deploying after changes

Every time you change something:

```bash
git add .
git commit -m "update"
git push
npm run deploy
```

The `git push` updates your source on `main`; `npm run deploy` publishes the new build to the live site.

## Project structure

```
portfolio/
├── public/
│   ├── index.html
│   ├── favicon.svg         ← custom monogram favicon
│   └── manifest.json
├── src/
│   ├── index.js            ← React entry
│   ├── index.css           ← design tokens, reset, paper texture
│   ├── App.js              ← HashRouter + routes
│   ├── App.css
│   ├── components/
│   │   ├── Nav.js          ← top nav, uses NavLink (assignment req #2)
│   │   ├── Nav.css
│   │   ├── Footer.js
│   │   ├── Footer.css
│   │   └── Monogram.js     ← SVG profile placeholder
│   └── pages/
│       ├── Home.js         ← about, interests, details, skills, outside work
│       ├── Home.css
│       ├── Projects.js     ← 2 projects w/ GitHub links (assignment req)
│       └── Projects.css
├── package.json
├── .gitignore
└── README.md
```

## What matches the assignment checklist

| Requirement                    | Where                                             |
| ------------------------------ | ------------------------------------------------- |
| Home page                      | `src/pages/Home.js`                               |
| — About Me                     | Home → §01 About section                          |
| — Research Interests           | Home → §02 Research Interests                     |
| — Personal Details             | Home → §03 Particulars                            |
| — Profile Picture              | Home → hero, via `<Monogram />`                   |
| Projects page                  | `src/pages/Projects.js`                           |
| — Projects linked to GitHub    | "View on GitHub" button on each project          |
| NavLink for routing            | `src/components/Nav.js`                           |
| Name, phone, emails, skills    | Home → §03 & §04                                  |
| ≥ 2 projects                   | Projects page — 2 projects                        |
| CSS styling                    | Every `*.css` file                                |
| Deployable via GitHub Pages    | `HashRouter`, `homepage`, `predeploy`, `deploy`   |

## Notes on design

The portfolio is styled as a small editorial magazine — warm paper background, serif display headings (Fraunces), numbered sections, asymmetric grid. Everything is hand-written CSS; no Tailwind, no component library.

The subtle grain you see across the background is an SVG turbulence filter applied via a fixed-position pseudo-element; it gives the page a paper-like feel without weighing anything down.
