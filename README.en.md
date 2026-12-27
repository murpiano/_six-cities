# Six Cities

[Русский](README.md)&emsp;English

<img src="docs/screenshot.jpg" width="100%" alt="Six Cities learning project in the browser">

---

Six Cities is an HTML Academy training project for the browser: compare places to stay in six European cities, explore their locations, and save favourites. Kept in my portfolio as an example of my early web development work.

[![CI](https://github.com/murpiano/_six-cities/actions/workflows/check.yml/badge.svg)](https://github.com/murpiano/_six-cities/actions/workflows/check.yml)

[Demo](https://murpiano.github.io/_six-cities/)

[What you can do](#what-you-can-do)&emsp;[How it works](#how-it-works)&emsp;[Install](#install)&emsp;[Testing](#testing)&emsp;[Rough edges](#rough-edges)

## What you can do

- Switch between six cities and compare offers on an interactive map.
- Sort places by price or rating, and open photos, amenities, host details, and nearby offers.
- Sign in to the local demonstration and keep a list of favourites.
- Write a review with a star rating; favourites and reviews survive a page reload.

## How it works

### Learning background

This is the third of three projects I built at HTML Academy in 2024, written from July to September on the course [React. Complex client application development](https://htmlacademy.ru/intensive/react). Mentor [Arthur Litovko](https://htmlacademy.ru/profile/id6927) reviewed the pull requests. HTML Academy supplied the markup, styles, and image assets; I implemented the application.

The reviewed original is preserved in [htmlacademy-react/2483435-six-cities-16](https://github.com/htmlacademy-react/2483435-six-cities-16). This portfolio copy includes maintenance fixes and an independent demo. The demo builds from this repository's current `main` branch.

### Offers, maps, and saved places

React and TypeScript render the pages. Redux Toolkit holds offers, the current city, favourites, and user state; Axios connects the data layer. Leaflet displays OpenStreetMap tiles. The demo bundles 24 fictional offers using the original image assets. A local API adapter stores favourites and reviews in browser storage.

The demonstration works without the training API. Its notice identifies the sample data. Add `?source=api` before the URL's `#` to use the original academy API instead; its availability is outside this project's control. Hash routes keep internal pages working when refreshed on GitHub Pages.

## Install

### For users

[Demo](https://murpiano.github.io/_six-cities/)

Choose a city, open a place, or sign in with `guest@example.com` and `demo123` to try favourites and reviews. The interface is in English. No real account or reservation is created.

### For developers

Use Node.js 22 and npm. The existing React 18 and Vite toolchain is retained.

```bash
git clone https://github.com/murpiano/_six-cities.git
cd _six-cities
npm ci
npm start
```

Open `http://localhost:5173/_six-cities/`. To build and preview:

```bash
npm run build
npm run preview
```

The production output is `dist/`.

## Testing

```bash
npm run lint
npm test -- --run --threads false
npm run build
```

GitHub Actions runs lint, tests, and build for pull requests and publishes successful builds from `main` to GitHub Pages. After a successful publication it removes obsolete deployment records, keeping only the current demo.

Automated tests cover local favourites, reviews, validation, and storage write failures. Browser checks cover city selection, offer pages, login, favourites, review submission, and reload persistence.

## Rough edges

- Listings, hosts, and reviews in the demo are examples, not real rental availability. No accommodation can be booked.
- Map tiles require an internet connection. The original layout is designed for desktop browsers.
- Saved demo data belongs to this browser and is lost when its site storage is cleared. Storage must be enabled to save changes.
- The original toolchain contains legacy dependencies. This is a learning project, not a production service.

---

<a href="https://github.com/murpiano"><img src="resources/murpiano-signature.gif" alt="Authored by murpiano" height="95"></a>
