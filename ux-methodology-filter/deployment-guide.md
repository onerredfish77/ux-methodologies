# Deployment Guide

## Static Hosting (Recommended)
This application is client-side only and can be deployed to any static hosting service.

### Netlify Deployment
1. Connect your GitHub repository to Netlify
2. Set build command: (leave empty)
3. Set publish directory: `/` (root)
4. Deploy

### Vercel Deployment
1. Import project from GitHub
2. No build configuration needed
3. Deploy

### GitHub Pages
1. Enable GitHub Pages in repository settings
2. Select source branch (main/master)
3. Site will be available at `https://username.github.io/repository-name`

## Local Development
1. Clone repository
2. Open `index.html` in browser, or
3. Use local server: `python -m http.server 8000` or `npx serve`

## File Structure
```
/
├── index.html
├── src/
│   ├── data/
│   │   ├── methodologies.js
│   │   └── filterConfig.js
│   ├── js/
│   │   └── main.js
│   └── styles/
│       └── main.css
├── testing-checklist.md
├── user-testing-script.md
└── deployment-guide.md
```
