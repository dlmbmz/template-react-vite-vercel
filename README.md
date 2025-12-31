# React + Vite + TypeScript (Template for Vercel)

This repository is a **template** for a React Single Page App (SPA) using Vite + TypeScript.
It is intended for quick experiments and fast deployments on Vercel.

## After using this template (first 5 minutes)
When you create a new project from this template, do the following:

1) **Rename the project**
- GitHub repository name: set during “Use this template”
- `package.json` → change `"name"` to your new project name

2) **Update documentation**
- Replace this README with your project’s purpose:
  - **Purpose** (what it does)
  - **Non-goals** (what it explicitly won’t do)
  - Any links or notes

3) **Set environment variables (optional)**
- If you need env vars:
  - create `.env` locally (not committed)
  - document required vars in `.env.example`

## Where to start coding
- **UI / App logic:** `src/App.tsx`  
  This is the main component you’ll usually edit first.
- **App bootstrap (normally rarely changed):** `src/main.tsx`  
  Only adjust this if you add routing/providers (e.g., Router, state, theming).
- **Global styles:** `src/styles.css`

## Scripts
Install dependencies:
```bash
npm install
```
Run locally:
```bash
npm run dev
```
Build:
```bash
npm run build
```
Preview production build locally:
```bash
npm run preview
```

## Deployment (Vercel)
- Import the GitHub repository in Vercel
- Vercel auto-detects Vite and builds/deploys automatically
- Build output is in dist/

## Notes / Guardrails
- Keep dependencies minimal (add libraries only when needed).
- If you introduce lient-side routing (e.g., React Router), you may need SPA rewrites on Vercel (see optional vercel.json)

### Your question: “starting point main.tsx?”
For adding **content/features**, your starting point is almost always:

- **`src/App.tsx`** ✅ (main UI)
- `src/main.tsx` is the **bootstrap** (providers, router, strict mode). You usually touch it only when you add things like:
  - React Router
  - Context providers
  - global state libs
  - theming setup

So yes: `main.tsx` is the entry, but **App.tsx is where you build**.
