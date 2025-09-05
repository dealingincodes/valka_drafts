# Deployment Guide for Render

This guide will help you deploy the Valka Esports Tournament website to Render.

## Prerequisites

1. A GitHub account
2. A Render account (free tier available)
3. Your code pushed to a GitHub repository

## Deployment Steps

### 1. Prepare Your Repository

1. Make sure all your code is committed and pushed to GitHub
2. Ensure your `package.json` has the correct scripts:
   - `build`: `next build`
   - `start`: `next start`

### 2. Deploy on Render

1. Go to [Render Dashboard](https://dashboard.render.com/)
2. Click "New +" and select "Web Service"
3. Connect your GitHub repository
4. Configure the service:
   - **Name**: `valka-esports-tournament`
   - **Environment**: `Node`
   - **Build Command**: `npm ci && npm run build`
   - **Start Command**: `npm start`
   - **Plan**: Free

### 3. Environment Variables

Set these environment variables in Render dashboard:

- `NODE_ENV`: `production`
- `NEXT_PUBLIC_APP_URL`: `https://your-app-name.onrender.com` (replace with your actual URL)

### 4. Deploy

1. Click "Create Web Service"
2. Render will automatically build and deploy your application
3. The deployment process typically takes 5-10 minutes

## Important Notes

- The free tier on Render may spin down your service after 15 minutes of inactivity
- First request after spin-down may take 30-60 seconds to respond
- For production use, consider upgrading to a paid plan

## Troubleshooting

### Build Failures
- Check that all dependencies are listed in `package.json`
- Ensure Node.js version compatibility (>=18.0.0)

### Runtime Errors
- Check the Render logs for detailed error messages
- Verify environment variables are set correctly
- Ensure API routes are working properly

### Performance
- Images are set to `unoptimized: true` for better compatibility
- Consider using a CDN for static assets in production

## Support

If you encounter issues:
1. Check the Render deployment logs
2. Verify your local build works with `npm run build && npm start`
3. Review the environment variables configuration
