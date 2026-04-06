# Deployment Guide - Government Scheme Finder

Complete guide to deploy the application to production.

---

## 🌍 Architecture Overview

```
┌─────────────────┐
│   Frontend      │  ← React App on Vercel
│  (localhost:    │
│   3000)         │
└────────┬────────┘
         │ HTTPS
         │
┌────────▼────────┐
│   Backend       │  ← Node API on Render
│  (localhost:    │
│   5000)         │
└────────┬────────┘
         │
┌────────▼────────┐
│   MongoDB       │  ← Database on Atlas
│   Atlas Cloud   │
└─────────────────┘
```

---

## 📋 Deployment Checklist

- [ ] MongoDB Atlas cluster created
- [ ] Backend deployed to Render
- [ ] Frontend deployed to Vercel
- [ ] Environment variables configured
- [ ] CORS settings updated
- [ ] Domain configured (optional)
- [ ] SSL certificates active
- [ ] Testing completed

---

## 1️⃣ Database Setup (MongoDB Atlas)

### Step 1: Create MongoDB Atlas Account

1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Click "Sign Up"
3. Create account with email
4. Verify email and sign in

### Step 2: Create Cluster

1. Click "Create" button
2. Choose **Free Tier** (M0)
3. Select cloud provider (AWS recommended)
4. Choose region close to your users
5. Click "Create Cluster"
6. Wait 5-10 minutes for cluster to be ready

### Step 3: Configure Access

1. Click "Network Access" in left menu
2. Click "Add IP Address"
3. Select "Allow access from anywhere" (0.0.0.0/0)
4. Click "Confirm"

### Step 4: Create Database User

1. Click "Database Access"
2. Click "Add New Database User"
3. Username: `govschemes-user`
4. Password: Generate secure password (save this!)
5. Click "Add User"

### Step 5: Get Connection String

1. Click "Clusters"
2. Click "Connect" on your cluster
3. Choose "Connect your application"
4. Copy the connection string
5. Replace `<password>` with your password
6. Replace `myFirstDatabase` with `gov-scheme-finder`

Example:
```
mongodb+srv://govschemes-user:PASSWORD@cluster0.xxxxx.mongodb.net/gov-scheme-finder?retryWrites=true&w=majority
```

---

## 2️⃣ Backend Deployment (Render.com)

### Step 1: Prepare Backend

```bash
# In server directory
# Ensure seedDatabase.js works locally
npm run seed
```

### Step 2: Create Git Repository

```bash
cd "Government Scheme Finder/server"
git init
git add .
git commit -m "Initial commit - Backend"
```

### Step 3: Push to GitHub

1. Create GitHub account at [github.com](https://github.com)
2. Create new repository `gov-scheme-finder-backend`
3. Push your code:

```bash
git remote add origin https://github.com/YOUR_USERNAME/gov-scheme-finder-backend.git
git branch -M main
git push -u origin main
```

### Step 4: Create Render Account

1. Go to [render.com](https://render.com)
2. Sign up with GitHub
3. Authorize GitHub access

### Step 5: Deploy to Render

1. Click "New +" button
2. Select "Web Service"
3. Choose your GitHub repository
4. Set settings:
   - **Name**: `gov-scheme-finder-api`
   - **Runtime**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm run dev`
   - **Region**: Any (pick closest to users)
   - **Plan**: Free tier OK

5. Click "Create Web Service"

### Step 6: Set Environment Variables

1. Go to "Environment" tab
2. Add variables:
   ```
   MONGODB_URI=mongodb+srv://govschemes-user:PASSWORD@cluster0.xxxxx.mongodb.net/gov-scheme-finder?retryWrites=true&w=majority
   NODE_ENV=production
   PORT=5000
   FRONTEND_URL=https://YOUR_VERCEL_URL.vercel.app
   ```
3. Click "Save"

### Step 7: Seed Database on Production

1. Wait for deployment to complete
2. In Render, click "Shell" tab
3. Run:
   ```bash
   npm run seed
   ```
4. Confirm 50 schemes inserted

### Step 8: Verify Backend

Visit your backend URL (shown in Render dashboard):
```
https://gov-scheme-finder-api-xxxxx.onrender.com/api/health
```

Should return:
```json
{ "status": "Server running ✓" }
```

✅ **Backend is live!**

---

## 3️⃣ Frontend Deployment (Vercel)

### Step 1: Prepare Frontend

```bash
cd "Government Scheme Finder/client"
npm run build
```

### Step 2: Create Git Repository

```bash
git init
git add .
git commit -m "Initial commit - Frontend"
```

### Step 3: Push to GitHub

```bash
git remote add origin https://github.com/YOUR_USERNAME/gov-scheme-finder-frontend.git
git branch -M main
git push -u origin main
```

### Step 4: Create Vercel Account

1. Go to [vercel.com](https://vercel.com)
2. Click "Sign Up"
3. Choose "Sign up with GitHub"
4. Authorize GitHub

### Step 5: Deploy to Vercel

1. Click "New Project"
2. Import your frontend GitHub repository
3. Click "Import"
4. Set project name: `gov-scheme-finder`
5. Set framework: `Create React App`
6. Click "Deploy"

### Step 6: Set Environment Variables

1. Go to Project > Settings > Environment Variables
2. Add variable:
   ```
   REACT_APP_API_URL=https://gov-scheme-finder-api-xxxxx.onrender.com/api
   ```
3. Click "Save"
4. Redeploy: Go to Deployments > Click latest > Click "Redeploy"

### Step 7: Verify Frontend

Visit your Vercel URL (something like):
```
https://gov-scheme-finder-xxxxx.vercel.app
```

✅ **Frontend is live!**

---

## 4️⃣ Update CORS Settings

Go back to backend on Render:

1. In `server/index.js`, update CORS:
   ```javascript
   app.use(cors({
     origin: 'https://gov-scheme-finder-xxxxx.vercel.app',
     credentials: true
   }));
   ```

2. Push changes to GitHub
3. Render will auto-redeploy

OR use environment variable:
```javascript
origin: process.env.FRONTEND_URL
```

---

## 5️⃣ Test Full Application

### Test Flow

1. Open frontend: `https://gov-scheme-finder-xxxxx.vercel.app`
2. Fill eligibility form
3. Submit form
4. Verify schemes load from backend API
5. Test "Save to Favorites" feature
6. Test scheme details modal

### Debug Issues

**API errors in browser console?**
```javascript
// Check Network tab in DevTools
// Verify REACT_APP_API_URL matches backend URL
```

**No schemes showing?**
```bash
# SSH into Render and verify database
# Run: npm run seed
```

**CORS error?**
```javascript
// Backend CORS setting incorrect
// Update FRONTEND_URL environment variable
```

---

## 6️⃣ Custom Domain (Optional)

### On Vercel

1. Go to Settings > Domains
2. Enter your domain
3. Update DNS records at domain provider
4. Follow Vercel instructions

### Example

Purchase domain from:
- GoDaddy
- Namecheap
- Google Domains

Then point to Vercel.

---

## 📊 Monitoring & Maintenance

### View Logs

**Render Backend Logs:**
- Go to Render dashboard
- Click your service
- View logs in "Runtime"

**Vercel Frontend Logs:**
- Go to Vercel dashboard
- Click your project
- View logs in "Functions" tab

### Monitor Performance

**Render:**
- Check response times
- Monitor memory usage
- Alert on errors

**Vercel:**
- Check build times
- Monitor edge network
- View analytics

---

## 💾 Backup Strategy

### Database Backup

MongoDB Atlas automatically backs up:
- Daily snapshots (free tier)
- Continuous backups (paid tier)

To export data:
```bash
mongodump --uri "your-connection-string"
tar czf backup.tar.gz dump/
```

### Code Backup

GitHub automatically stores your code.
For extra safety:
```bash
git push origin main
```

---

## 🔄 Continuous Deployment

### Auto-Deploy on GitHub Push

**Render:**
- Auto-deploys on `main` branch push
- No additional configuration needed

**Vercel:**
- Auto-deploys on `main` branch push
- No additional configuration needed

---

## 🚨 Troubleshooting Production Issues

### Issue: 502 Bad Gateway on Render

**Solution:**
```bash
# Check backend logs
# Verify MONGODB_URI is correct
# Run: npm run seed
# Restart service
```

### Issue: Blank Page on Vercel

**Solution:**
```bash
# Check browser console for errors
# Verify REACT_APP_API_URL is set
# Check Network tab - API calls failing?
```

### Issue: Schemes Not Loading

**Solution:**
```bash
# Check MongoDB is seeded
# Verify MONGODB_URI in backend
# Check API health: /api/health
# Verify CORS headers
```

### Issue: Favorites Not Saving

**Solution:**
```bash
# Check browser localStorage
# Verify device ID is being stored
# Check /api/favorites endpoints work
```

---

## 📈 Performance Optimization

### Frontend (Vercel)
- ✅ Automatic code splitting
- ✅ Image optimization
- ✅ Edge caching enabled
- ✅ Instant previews on PRs

### Backend (Render)
- ✅ Keep alive enabled
- ✅ Autoscaling available (paid)
- ✅ Monitoring enabled
- ✅ CI/CD integrated

### Database (MongoDB)
- ✅ Connection pooling
- ✅ Automatic indexing
- ✅ Query optimization
- ✅ Backup enabled

---

## 💰 Cost Estimates (Monthly)

| Service | Tier | Cost |
|---------|------|------|
| MongoDB Atlas | Free M0 | $0 |
| Render (Backend) | Free | $0 |
| Vercel (Frontend) | Free | $0 |
| Custom Domain | Optional | $8-15 |
| **Total** | | **$0-15** |

---

## 📱 Post-Deployment Checklist

- [ ] Frontend loads at custom/Vercel URL
- [ ] Backend API responds at its URL
- [ ] Can find schemes on frontend
- [ ] Favorites save and persist
- [ ] All 50 schemes are in database
- [ ] Mobile view works perfectly
- [ ] No console errors
- [ ] No CORS errors
- [ ] API response times acceptable (<1s)
- [ ] Database has data backed up

---

## 🎉 Deployment Complete!

Your Government Scheme Finder is now live on the internet!

**Share your app:**
```
Frontend: https://your-domain.vercel.app
```

---

## 📞 Support

For deployment issues:
1. Check Render/Vercel dashboards
2. View logs for errors
3. Verify environment variables
4. Test locally first
5. Check documentation links

Good luck! 🚀
