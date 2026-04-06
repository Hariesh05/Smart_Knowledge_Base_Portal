# Deployment Guide

## Smart Knowledge Base Portal - Production Deployment

This guide covers deploying your full-stack application to production on Render (backend) and Vercel (frontend).

---

## Backend Deployment (Render)

### Step 1: Prepare Repository

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/yourusername/smart-knowledge-base-portal.git
git push -u origin main
```

### Step 2: Create Render Account

1. Go to https://render.com
2. Sign up with GitHub
3. Authorize Render to access your repositories

### Step 3: Deploy Backend Service

1. Click "New" → "Web Service"
2. Select your repository
3. Configure:
   - **Name:** smart-knowledge-base-backend
   - **Environment:** Node
   - **Build Command:** `npm install`
   - **Start Command:** `npm run dev`
   - **Plan:** Free (or Starter)

4. Set Environment Variables:
   ```
   NODE_ENV=production
   PORT=3000
   JWT_SECRET=your-production-secret-key-here
   GOOGLE_CLIENT_ID=your-google-client-id
   GOOGLE_CLIENT_SECRET=your-google-client-secret
   DB_HOST=your-database-host
   DB_USER=your-db-user
   DB_PASSWORD=your-db-password
   DB_NAME=knowledge_base_prod
   ```

5. Click "Create Web Service"
6. Wait for deployment (5-10 minutes)
7. Note your Render backend URL: `https://your-app.onrender.com`

### Step 4: Update CORS for Render

In `server.ts`, update CORS to allow your frontend domain:

```typescript
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));
```

---

## Frontend Deployment (Vercel)

### Step 1: Push Frontend to GitHub

Ensure your code is pushed to GitHub's main branch.

### Step 2: Create Vercel Account

1. Go to https://vercel.com
2. Sign up with GitHub
3. Authorize Vercel

### Step 3: Deploy Frontend

1. Click "Add New" → "Project"
2. Import your repository
3. Configure:
   - **Framework Preset:** Vite
   - **Project Name:** smart-knowledge-base-frontend
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`

4. Set Environment Variables:
   ```
   VITE_API_URL=https://your-app.onrender.com/api
   ```

5. Click "Deploy"
6. Wait for deployment (2-5 minutes)
7. Your frontend is live at: `https://your-project.vercel.app`

---

## Post-Deployment Setup

### Update OAuth Redirect URIs

Go to Google Cloud Console:

**OAuth Authorized Redirect URIs:**
```
https://your-app.onrender.com/api/auth/google/callback
https://your-project.vercel.app/login
```

### Database Setup on Render

Option 1: Use SQLite (built-in, no setup needed)

Option 2: Add PostgreSQL/MySQL:
```bash
# In Render dashboard, add a database service
# Copy connection string to .env
```

### Initialize Database

After first deployment:
```bash
# SSH into Render
render logs -s your-service-id

# Or run seed via API (if exposed):
curl https://your-app.onrender.com/api/seed
```

---

## Monitoring & Maintenance

### Check Logs

**Render:**
```bash
# View real-time logs
render logs -s your-service-id -f
```

**Vercel:**
- Dashboard → Your Project → Deployments → Logs

### Monitor Performance

- Render Analytics: https://dashboard.render.com
- Vercel Analytics: https://vercel.com/dashboard

### Update Dependencies

```bash
npm update
git commit -am "Update dependencies"
git push origin main
```

Both platforms auto-redeploy on push to main.

---

## Troubleshooting

### Backend not accessible

1. Check Render service status
2. Verify environment variables
3. Check logs: `render logs -s service-id`

### Frontend build fails

1. Ensure Node 18+ specified
2. Check build logs in Vercel dashboard
3. Run locally: `npm run build`

### Database connection error

1. Verify DB credentials in .env
2. Check if database service is running
3. Test connection locally first

### CORS errors

1. Update CORS origin in `server.ts`
2. Verify frontend URL in environment variables
3. Rebuild and redeploy

---

## Performance Tips

1. **Enable Caching:**
   - Render: Free tier has limited caching
   - Vercel: Automatic ISR and edge caching

2. **Database Optimization:**
   - Add indexes (already in code)
   - Use pagination (implemented)
   - Monitor slow queries

3. **Frontend Optimization:**
   - Built-in with Vite
   - Lazy loading (implemented)
   - Image optimization

4. **API Rate Limiting:**
   - Configured at 200 requests/15min
   - Adjust in `server.ts` if needed

---

## Security Checklist

- ✅ JWT_SECRET is strong and unique
- ✅ CORS configured properly
- ✅ HTTPS enforced (automatic on Render/Vercel)
- ✅ Environment variables not in code
- ✅ Database credentials secured
- ✅ Google OAuth credentials valid
- ✅ Helmet security headers enabled
- ✅ Rate limiting enabled
- ✅ Input validation active

---

## Custom Domain

### Add Domain to Vercel

1. Dashboard → Project Settings → Domains
2. Add your domain
3. Update DNS records (Vercel provides instructions)

### Add Domain to Render

1. Dashboard → Service Settings → Custom Domains
2. Add your domain
3. Update DNS records

---

## Rollback

### Rollback on Render

1. Go to Deployments
2. Click previous deployment
3. Click "Redeploy"

### Rollback on Vercel

1. Go to Deployments
2. Find previous deployment
3. Click "Promote to Production"

---

## CI/CD Pipeline (Optional)

Add GitHub Actions for automated testing/deployment:

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm install
      - run: npm test
      - run: npm run build

  deploy:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - run: echo "Deploying to production..."
      # Render and Vercel auto-deploy on main push
```

---

## Support

For issues:
1. Check deployment logs
2. Test locally: `npm run dev`
3. Verify environment variables
4. Check Render/Vercel community forums
