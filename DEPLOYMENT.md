# Vercel Deployment Guide

This Next.js application is optimized for Vercel, ensuring high-performance global delivery and Server-Side Rendering (SSR) capabilities right out of the box.

## Prerequisite Setup

1. Create a GitHub, GitLab, or Bitbucket account if you don't already have one.
2. Ensure `git` is initialized in your project:
   ```bash
   git init
   git add .
   git commit -m "Initial commit of Finance Portfolio"
   ```
3. Push your repository to your remote Git provider.

## Deploying on Vercel

The easiest way to deploy this application is using the [Vercel Platform](https://vercel.com/new).

1. Go to [vercel.com/new](https://vercel.com/new).
2. Connect your Git provider (GitHub, GitLab, or Bitbucket) and authorize Vercel.
3. Select your `finance-portfolio` repository to import.
4. **Project Settings:**
   - **Framework Preset**: Next.js (This will be auto-detected).
   - **Build Command**: `next build` (Leave default)
   - **Output Directory**: `.next` (Leave default)
5. Click **Deploy**.

Vercel will automatically build the React Server Components, bundle the CSS, and deploy the application to a live URL.

## Automatic Deployments

Once deployed, every time you push code changes to the `main` branch, Vercel will trigger a new deployment automatically. Commits pushed to other branches will automatically generate isolated Preview Deployments.

## Custom Domains

To add a custom domain to your portfolio:
1. Navigate to your project dashboard on Vercel.
2. Go to **Settings > Domains**.
3. Enter your domain name and follow the DNS configuration instructions provided by Vercel.
