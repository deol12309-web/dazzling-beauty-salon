# Deploy Dazzling Beauty Salon (GitHub + Vercel + Render)

## Step 1 — Upload to GitHub

### Option A: GitHub website (no Git install needed)

1. Go to [https://github.com/new](https://github.com/new)
2. Repository name: `dazzling-beauty-salon`
3. Choose **Public**
4. Click **Create repository**
5. Click **Add file** → **Upload files**
6. Drag these folders/files from your project (do **not** upload `node_modules` or `.next`):
   - `src/`
   - `public/`
   - `package.json`
   - `package-lock.json`
   - `next.config.ts`
   - `tsconfig.json`
   - `postcss.config.mjs`
   - `eslint.config.mjs`
   - `next-env.d.ts`
   - `vercel.json`
   - `render.yaml`
   - `README.md`
   - `.gitignore`
7. Click **Commit changes**

### Option B: Git commands (if Git is installed)

```powershell
cd "C:\path\to\dazzling-beauty-salon"
git init
git add .
git commit -m "Initial commit: Dazzling Beauty Salon website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/dazzling-beauty-salon.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username.

---

## Step 2 — Deploy on Vercel (recommended for Next.js)

1. Go to [https://vercel.com/signup](https://vercel.com/signup) and sign in with **GitHub**
2. Click **Add New** → **Project**
3. Import your `dazzling-beauty-salon` repository
4. Vercel auto-detects **Next.js** — leave settings as default:
   - **Framework Preset:** Next.js
   - **Build Command:** `npm run build`
   - **Output Directory:** (auto)
   - **Install Command:** `npm install`
5. Click **Deploy**
6. Wait ~2 minutes. Your live URL will be like:
   `https://dazzling-beauty-salon.vercel.app`

Every push to GitHub `main` branch redeploys automatically.

---

## Step 3 — Deploy on Render

1. Go to [https://render.com](https://render.com) and sign up with **GitHub**
2. Click **New +** → **Blueprint** (uses `render.yaml`)  
   **OR** **New +** → **Web Service** (manual setup)
3. Connect your GitHub account and select `dazzling-beauty-salon`

### Manual Web Service settings (if not using Blueprint)

| Setting | Value |
|---------|-------|
| **Name** | dazzling-beauty-salon |
| **Region** | Singapore (or nearest) |
| **Branch** | main |
| **Runtime** | Node |
| **Build Command** | `npm install && npm run build` |
| **Start Command** | `npm start` |
| **Plan** | Free |

4. Click **Create Web Service**
5. Wait ~5–10 minutes for first build
6. Live URL will be like:
   `https://dazzling-beauty-salon.onrender.com`

> **Note:** Render free tier spins down after inactivity. First visit may take 30–60 seconds to wake up.

---

## Local development

```powershell
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Troubleshooting

| Problem | Fix |
|---------|-----|
| Build fails on Render | Set **Node version** to 20 in Environment → `NODE_VERSION=20` |
| 3D hero not showing | Normal on very old browsers; works on Chrome, Edge, Firefox |
| Vercel build error | Ensure `package-lock.json` is committed to GitHub |
| Render slow first load | Free tier cold start — upgrade or use Vercel for faster response |
