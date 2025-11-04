# Valorant Pros with Tier 1 Counter-Strike Pedigree

This project highlights Valorant professionals who previously competed at Counter-Strike's highest level—Majors, Intel Grand Slam circuits, and premier LANs. It is built with **Next.js 14**, **TypeScript**, and **Tailwind CSS** and is ready to deploy on Vercel.

## Getting Started

```bash
npm install
npm run dev
```

The site will be available at `http://localhost:3000`.

### Useful Scripts

- `npm run dev` – start the local development server
- `npm run build` – create an optimized production build
- `npm run start` – run the production server
- `npm run lint` – check the codebase with ESLint

## Project Structure

```
src/
├── app/
│   ├── globals.css      # Global styles & font imports
│   ├── layout.tsx       # Root layout component
│   └── page.tsx         # Main page rendering all player cards
├── components/
│   └── PlayerCard.tsx   # Presentational component for each player profile
└── data/
    └── players.ts       # Curated data set of Valorant players with tier 1 CS histories
```

## Deployment

The project is configured for Vercel. After running a production build locally (`npm run build`), deploy with:

```bash
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-28d3d0f5
```

Once the deployment finishes, verify it with:

```bash
curl https://agentic-28d3d0f5.vercel.app
```

## License

Licensed under the MIT License.
