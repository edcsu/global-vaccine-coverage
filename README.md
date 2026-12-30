# Global Vaccine Coverage

A small web app that shows COVID-19 vaccine doses worldwide, with a map of cases by country.

## Features

- Total vaccine doses given worldwide
- World map with a bubble per country, sized by total cases. Hover for details
- Light and dark themes (follows your system until you pick one)
- Works on phones
- Refreshes every 10 minutes, with a Retry button if loading fails

## Data

Data comes from [disease.sh](https://disease.sh).

Its vaccine figures stop at 21 July 2025. Daily and per-person figures are now 0, so the app hides them.

## Built with

Vue 3, Vuetify 4, Highcharts 13, TypeScript, Vite and Vitest.

## Getting started

You need Node 22.12 or newer.

```
npm install
npm run dev
```

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the local dev server |
| `npm run build` | Type check, then build into `dist/` |
| `npm run preview` | Serve the built app |
| `npm run type-check` | Check types only |
| `npm run test` | Run the tests |
| `npm run lint` | Check code style |

## Project layout

```
src/
  api/          calls to disease.sh
  components/   header, stats, map and footer
  composables/  loading and refreshing data
  plugins/      Vuetify setup and themes
  styles/       fonts and global styles
  utils/        formatting helpers
```

## Licence note

Highcharts is free for non-commercial use only. See [Highcharts licensing](https://www.highcharts.com/license).
