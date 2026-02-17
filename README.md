# Intelligent Trip Planning Platform

A fully client-side trip planner that generates personalized itineraries. No backend, no API keys—runs entirely in the browser and deploys as static files.

## Features

- AI-powered itinerary generation (simulated logic)
- Paris, Tokyo, New York, Rome destinations
- Budget optimization, travel styles, interest matching
- Budget breakdown charts
- Works offline after first load

## Run Locally

```bash
npm install
npm run dev
```

Open http://localhost:8080

## Build for Production

```bash
npm run build
```

Output is in the `out/` folder (static HTML/JS/CSS).

## Deploy to AWS Amplify

1. Push this repo to GitHub
2. In [AWS Amplify Console](https://console.aws.amazon.com/amplify), create app → Connect GitHub
3. Select this repository and `main` branch
4. Build settings are in `amplify.yml` (output: `out`)
5. Deploy

## Project Structure

```
├── app/
│   ├── page.tsx          # Home / form
│   ├── itinerary/page.tsx # Itinerary view
│   └── layout.tsx
├── lib/
│   ├── mockData.ts       # Activities, hotels, transport
│   └── itineraryLogic.ts # Generation logic
├── amplify.yml           # Amplify build config
└── package.json
```
