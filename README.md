# Mintlify Starter Kit

Use the starter kit to get your docs deployed and ready to customize.

Click the green **Use this template** button at the top of this repo to copy the Mintlify starter kit. The starter kit contains examples with

- Guide pages
- Navigation
- Customizations
- API reference pages
- Use of popular components

**[Follow the full quickstart guide](https://starter.mintlify.com/quickstart)**

## Development

Install the [Mintlify CLI](https://www.npmjs.com/package/mint) to preview your documentation changes locally. To install, use the following command:

```
npm i -g mint
```

Run the following command at the root of your documentation, where your `docs.json` is located:

```
mint dev
```

View your local preview at `http://localhost:3000`.

## Publishing changes

Install our GitHub app from your [dashboard](https://dashboard.mintlify.com/settings/organization/github-app) to propagate changes from your repo to your deployment. Changes are deployed to production automatically after pushing to the default branch.

## Need help?

### Troubleshooting

- If your dev environment isn't running: Run `mint update` to ensure you have the most recent version of the CLI.
- If a page loads as a 404: Make sure you are running in a folder with a valid `docs.json`.

### Resources
- [Mintlify documentation](https://mintlify.com/docs)

---

# AUBG Homepage Clone

This repository also contains a **Next.js clone of the AUBG homepage** in the `/aubg` directory.

## Quick Start for AUBG Project

```bash
# Navigate to the project
cd aubg

# Install dependencies (first time only)
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the AUBG homepage.

## AUBG Project Details

- **Framework**: Next.js 15 with TypeScript
- **Styling**: Tailwind CSS
- **Features**: Fully responsive, accessible, production-ready
- **Documentation**: See `/aubg/README.md` and `/AUBG_PROJECT.md`

### Key Commands

```bash
# Development
cd aubg && npm run dev          # Start dev server

# Production
cd aubg && npm run build        # Build for production
cd aubg && npm start            # Start production server

# Type checking
cd aubg && npm run lint         # Run ESLint
```

### Project Structure

```
aubg/
├── app/                # Next.js App Router
│   ├── layout.tsx     # Root layout
│   ├── page.tsx       # Homepage
│   └── globals.css    # Global styles
├── components/        # React components
│   ├── Header.tsx
│   ├── Hero.tsx
│   ├── ImageCTA.tsx
│   ├── Academics.tsx
│   ├── AUBGToday.tsx
│   └── Footer.tsx
└── public/           # Static assets
```

For complete documentation, see:
- `/aubg/README.md` - Project README
- `/AUBG_PROJECT.md` - Detailed documentation
- `/aubg/PROJECT_SUMMARY.md` - Implementation summary
