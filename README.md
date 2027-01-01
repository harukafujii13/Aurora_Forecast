# 💫 Aurora Forecast

Search for a place and see the current chance of an aurora there.

**Live site:** https://aurora-forecast.vercel.app/

## Features

- Search for any city or region with Mapbox
- See the latest aurora forecast for that location, using NOAA data
- View the result as a percentage and a progress bar
- Keeps your last location after a page reload

## Built with

- React 19
- Redux Toolkit
- Tailwind CSS 4
- Vite 8
- Mapbox Geocoding API
- NOAA SWPC aurora data
- Vercel

## Why I built it

I built this project in 2023 to learn how to fetch data from an API in React and manage state with Redux.

## Challenges

**Matching two coordinate systems.** Mapbox uses longitudes from -180 to 180, but the NOAA data uses 0 to 359. My first version converted western longitudes incorrectly, so places in Canada and the US showed the forecast for a different location. I found and fixed this when I updated the project in 2027.

## Run it locally

Requires Node.js 24.

```bash
npm install
npm run dev
```
