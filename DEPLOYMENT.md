# Deployment Guide: MediSlot on Vercel

This guide explains how to deploy the MediSlot Next.js landing page to Vercel for production.

## 🚀 Option 1: Vercel Dashboard (Recommended)

The easiest way to deploy is by connecting your GitHub repository to Vercel.

1.  **Push your code to GitHub:**
    ```bash
    git add .
    git commit -m "Prepare for deployment"
    git push origin main
    ```
2.  **Import to Vercel:**
    - Go to [vercel.com/new](https://vercel.com/new).
    - Connect your GitHub account.
    - Select the `medislot-next` repository.
3.  **Configure Project:**
    - **Framework Preset**: Next.js (automatically detected).
    - **Root Directory**: `./` (or `medislot-next` if in a monorepo).
    - **Build Command**: `npm run build`
    - **Output Directory**: `.next`
4.  **Deploy**: Click **Deploy**. Vercel will provide a production URL (e.g., `medislot.vercel.app`).

## 💻 Option 2: Vercel CLI

If you prefer the command line:

1.  **Install Vercel CLI**: `npm i -g vercel`
2.  **Login**: `vercel login`
3.  **Deploy**:
    ```bash
    vercel
    ```
4.  **Production Deploy**:
    ```bash
    vercel --prod
    ```

## 🛠 Features Enabled for Production

- **Automatic SEO**: `robots.txt` and `sitemap.xml` are automatically generated on every build.
- **Optimized Images**: Next.js will optimize images (including `og-image.png`) for faster loading.
- **Bilingual Support**: All translations are bundled and ready for fast client-side switching.

## 📝 Important Notes
- Ensure your `next.config.ts` (or `.js`) is correctly configured for your production domain.
- If you add a custom domain (e.g., `medislot.tnxbd.com`), update the `baseUrl` in `src/app/sitemap.ts` and `src/app/robots.ts`.

---
*Provided by TNXBD IT Solution*
