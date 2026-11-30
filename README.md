# Sumeer Dhiman — Portfolio

Editorial portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, **shadcn/ui**, and **Motion**.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Quality Checks

```bash
npx tsc --noEmit
npm run lint
npm run build
```

## Deploy to Vercel

### Option 1: GitHub + Vercel Dashboard (Recommended)
1. Push this repository to GitHub:
   ```bash
   git add .
   git commit -m "Deploy portfolio"
   git push -u origin main
   ```
2. Import the repository in [Vercel](https://vercel.com/new).
3. Vercel automatically detects **Next.js** and uses `npm run build` (`next build`). No extra environment variables are required.

### Option 2: Vercel CLI
```bash
npx vercel --prod
```
