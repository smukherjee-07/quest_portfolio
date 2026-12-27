# 🌲 Forest Quest Portfolio

A retro-modern portfolio where projects are levels and skills are power-ups.

**[Live demo](https://soumallaya-mukherjee.embarko.app)** · **[Showcase page](https://embarko.ai/showcase/app/soumallaya-mukherjee)** · **[Resume](https://soumallaya-mukherjee.embarko.app/resume.pdf)**

## Features

- **Quest map:** tap a project level and a pixel explorer moves to it.
- **Skill power-ups:** collect skill cards and track your progress.
- **Recruiter View:** a clean, minimal page with the same content and direct links.
- **Light and dark modes** with a warm, earthy palette.
- **Pixel-art forest backdrop** and scroll animations that respect reduced-motion settings.
- **Responsive layout** for phones, tablets and desktops.

## Tech Stack

React, Vite, CSS and custom SVG pixel icons. Built with Antigravity and deployed on Embarko.

## Getting Started

You need Node.js and npm.

```bash
npm install
npm run dev      # start the local server
npm run build    # create a production build in dist/
npm run lint     # check code quality
```

## Customising

All text, links, projects and skills are in `src/data/portfolioContent.js`.

- Photo: add it to `public/images/` and update `images.profilePhoto`.
- Resume: replace `public/resume.pdf` (leave out private details, such as your phone number).

## Project Structure

```
public/            images and resume
src/
  components/      quest map, power-ups, Recruiter View, backdrop
  data/            portfolioContent.js
  hooks/           scroll animation hook
  App.jsx
  index.css
```

## Author

**Soumallaya Mukherjee**, B.Tech CSE (AI & ML), VIT Bhopal

[GitHub](https://github.com/smukherjee-07) · [LinkedIn](https://www.linkedin.com/in/soumallaya-mukherjee/)