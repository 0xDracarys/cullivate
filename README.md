# CulliNovate (cullivate)

A recipe search app: find real recipes from the Forkify API, open one for ingredients and servings, and save favourites in your browser.

![CulliNovate screenshot](docs/screenshot.png)

## Stack

- React 18 (Create React App) + React Router
- Tailwind CSS
- Forkify API (`forkify-api.herokuapp.com`) for live recipe data
- Favourites persisted in `localStorage`

## Run it

```bash
npm install
npm start
```

The home page loads a starting set of pasta recipes so it is never an empty shell; search from the bar at the top for anything else.
