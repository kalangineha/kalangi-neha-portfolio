# Kalangi Neha — Developer Portfolio

A modern, responsive dark-theme developer portfolio built with **React.js**, **Vite**, **HTML**, **CSS**, and **JavaScript**.

## Tech Stack

- React.js (`^19.3.1`)
- Vite (`^8.3.4`)
- Custom CSS (dark navy theme, blue/purple gradients, glassmorphism, CSS animations, responsive grid/flexbox)

## Project Structure

```text
kalangi-neha-portfolio/
├── index.html
├── package.json
├── vite.config.js
├── eslint.config.js
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── App.css
    ├── index.css
    ├── data/
    │   └── portfolioData.js
    ├── hooks/
    │   ├── useScrollReveal.js
    │   └── useTypewriter.js
    └── components/
        ├── Navbar.jsx
        ├── Hero.jsx
        ├── About.jsx
        ├── Skills.jsx
        ├── Education.jsx
        ├── Learning.jsx
        ├── Projects.jsx
        ├── Contact.jsx
        ├── Footer.jsx
        └── Icons.jsx
```

## Running in VS Code

1. Open the `kalangi-neha-portfolio` folder in **VS Code** (`File -> Open Folder...`).
2. Open the integrated terminal (`Ctrl + \``).
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Open the `http://localhost:5173` URL printed in the terminal.

## Updating Projects & Resume

- **Projects**: Add entries to the `projects` array in `src/data/portfolioData.js`.
- **Resume**: Place your PDF at `public/resume.pdf` and set `resumeUrl: "/resume.pdf"` in `src/data/portfolioData.js` to display the downloadable resume button.
