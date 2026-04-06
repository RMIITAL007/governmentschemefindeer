# Government Scheme Finder - Complete Installation & Setup Guide

A full-stack web application to help Indian citizens discover and apply for government schemes they are eligible for.

## 📋 Table of Contents

1. [Project Structure](#project-structure)
2. [Prerequisites](#prerequisites)
3. [Backend Setup](#backend-setup)
4. [Frontend Setup](#frontend-setup)
5. [Database Setup](#database-setup)
6. [Running Locally](#running-locally)
7. [API Documentation](#api-documentation)
8. [Deployment](#deployment)
9. [Troubleshooting](#troubleshooting)

---

## 🗂️ Project Structure

```
Government Scheme Finder/
├── server/                          # Node.js Backend
│   ├── models/                      # MongoDB Schemas
│   │   ├── Scheme.js               # Scheme model
│   │   ├── User.js                 # User profile model
│   │   └── Favorite.js             # Favorites model
│   ├── controllers/                 # Business logic
│   │   ├── schemeController.js     # Scheme operations
│   │   └── favoriteController.js   # Favorite operations
│   ├── routes/                      # API routes
│   │   ├── schemeRoutes.js         # Scheme endpoints
│   │   └── favoriteRoutes.js       # Favorite endpoints
│   ├── utils/                       # Utility functions
│   │   └── eligibilityMatcher.js   # Matching algorithm
│   ├── config/
│   │   └── database.js             # DB connection
│   ├── schemes.json                # Sample schemes data
│   ├── seedDatabase.js             # Data seeding script
│   ├── index.js                    # Server entry point
│   ├── package.json
│   └── .env.example
│
├── client/                          # React Frontend
│   ├── src/
│   │   ├── components/             # Reusable components
│   │   │   ├── EligibilityForm.jsx
│   │   │   ├── SchemeCard.jsx
│   │   │   ├── SchemeDetailsModal.jsx
│   │   │   ├── Header.jsx
│   │   │   └── Footer.jsx
│   │   ├── pages/                  # Page components
│   │   │   ├── HomePage.jsx
│   │   │   ├── ResultsPage.jsx
│   │   │   └── FavoritesPage.jsx
│   │   ├── services/               # API calls
│   │   │   ├── api.js
│   │   │   └── schemeService.js
│   │   ├── context/                # Context API
│   │   │   └── FavoritesContext.jsx
│   │   ├── App.jsx
│   │   ├── index.jsx
│   │   └── index.css
│   ├── public/
│   │   ├── index.html
│   │   └── manifest.json
│   ├── package.json
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── .env.example
│   └── .gitignore
│
└── README.md (this file)
```

---

## 📦 Prerequisites

### Required Software
- **Node.js** (v16 or higher) - [Download](https://nodejs.org)
- **npm** (comes with Node.js)
- **MongoDB** (v4.4+) - [Download](https://www.mongodb.com/try/download/community)
- **Git** (optional) - [Download](https://git-scm.com)

### System Requirements
- **RAM**: 4GB minimum
- **Disk Space**: 2GB
- **OS**: Windows, macOS, or Linux

---

## 🚀 Backend Setup

### Step 1: Navigate to Server Directory

```bash
cd "Government Scheme Finder/server"
```

### Step 2: Install Dependencies

```bash
npm install
```

This installs all required packages:
- `express` - Web framework
- `mongoose` - MongoDB ODM
- `cors` - Cross-origin support
- `dotenv` - Environment variables
- `axios` - HTTP client

### Step 3: Configure Environment Variables

Create a `.env` file in the server directory:

```bash
cp .env.example .env
```

Edit `.env` with your settings:

```env
MONGODB_URI=mongodb://localhost:27017/gov-scheme-finder
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

### Step 4: Seed Database (Load Schemes)

Before running the server, load the sample schemes:

```bash
npm run seed
```

Expected output:
```
✓ Connected to MongoDB
✓ Cleared existing schemes
✓ Successfully inserted 50 schemes into database
```

### Step 5: Start Backend Server

```bash
npm run dev
```

Expected output:
```
✓ MongoDB connected
🚀 Server running on http://localhost:5000
📊 API Health: http://localhost:5000/api/health
```

✅ **Backend is ready!** You should see the health check at `http://localhost:5000/api/health`

---

## 🎨 Frontend Setup

### Step 1: Open New Terminal & Navigate to Client

```bash
cd "Government Scheme Finder/client"
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Configure Environment Variables

```bash
cp .env.example .env
```

The default `.env` settings should work:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

### Step 4: Start Frontend Dev Server

```bash
npm start
```

The application will automatically open at `http://localhost:3000`

Expected output:
```
Compiled successfully!

You can now view gov-scheme-finder-client in the browser.

  Local:            http://localhost:3000
  On Your Network:  http://192.168.x.x:3000
```

✅ **FrontEnd is ready!** Application is now running at `http://localhost:3000`

---

## 💾 Database Setup

### MongoDB on macOS (via Homebrew)

```bash
# Install MongoDB
brew install mongodb-community

# Start MongoDB
brew services start mongodb-community

# Verify connection
mongo --eval "db.serverStatus()"
```

### MongoDB on Windows

1. Download the MSI installer from [mongodb.com](https://www.mongodb.com/try/download/community)
2. Run the installer and complete setup
3. MongoDB should start automatically as a service

### MongoDB on Linux (Ubuntu)

```bash
# Install MongoDB
sudo apt-get install -y mongodb

# Start MongoDB
sudo systemctl start mongodb

# Verify
sudo systemctl status mongodb
```

### Verify Database Connection

```bash
# Connect to MongoDB shell
mongosh

# List databases
show dbs

# Exit
exit
```

---

## 🏃 Running Locally (Complete)

### Terminal 1: Start MongoDB

```bash
# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongodb

# Windows (usually runs automatically)
# Check Services app for "MongoDB" service
```

### Terminal 2: Start Backend

```bash
cd "Government Scheme Finder/server"
npm run dev
```

### Terminal 3: Start Frontend

```bash
cd "Government Scheme Finder/client"
npm start
```

### Access Application

| Service | URL |
|---------|-----|
| **Frontend** | http://localhost:3000 |
| **Backend API** | http://localhost:5000/api |
| **API Health** | http://localhost:5000/api/health |

---

## 📡 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Endpoints

#### 1. **Find Eligible Schemes**
```
POST /schemes/find-eligible

Request:
{
  "age": 28,
  "gender": "Male",
  "income": 500000,
  "state": "Maharashtra",
  "profession": "Salaried",
  "category": "General",
  "educationLevel": "Graduate"
}

Response:
{
  "success": true,
  "userProfile": { ... },
  "totalSchemes": 50,
  "eligibleCount": 12,
  "eligibleSchemes": [ ... ],
  "message": "Found 12 eligible scheme(s) for you"
}
```

#### 2. **Get All Schemes**
```
GET /schemes
Response: [ { _id, name, description, benefits, eligibility, ... } ]
```

#### 3. **Get Scheme by ID**
```
GET /schemes/:id
Response: { _id, name, description, ... }
```

#### 4. **Search Schemes**
```
GET /schemes/search?query=Kisan
Response: [ matching schemes ]
```

#### 5. **Filter by State**
```
GET /schemes/filter/state?state=Maharashtra
Response: [ schemes available in state ]
```

#### 6. **Filter by Category**
```
GET /schemes/filter/category?category=SC
Response: [ schemes for category ]
```

#### 7. **Get Statistics**
```
GET /schemes/stats/overview
Response: { totalSchemes, totalStatesSupported, totalUsers }
```

#### 8. **Get Favorites**
```
GET /favorites?deviceId=uuid
Response: [ favorite schemes ]
```

#### 9. **Add to Favorites**
```
POST /favorites/add
Body: { schemeId, deviceId, schemeName }
Response: { success, message, data }
```

#### 10. **Remove from Favorites**
```
POST /favorites/remove
Body: { schemeId, deviceId }
Response: { success, message }
```

---

## 🎯 Eligibility Matching Algorithm

The system uses a weighted scoring system (0-100%):

| Criteria | Weight | Points |
|----------|--------|--------|
| Age Range | 25% | 25 points |
| Income Limit | 25% | 25 points |
| Category (SC/ST/OBC) | 20% | 20 points |
| State | 15% | 15 points |
| Profession | 10% | 10 points |
| Education Level | 5% | 5 points |
| **Total** | **100%** | **100 points** |

Eligibility Threshold: **≥75% match** for display

---

## 🚀 Deployment

### Backend Deployment (Render.com)

1. Create account on [Render.com](https://render.com)
2. Connect GitHub repository
3. Create new Web Service
4. Set environment variables in dashboard
5. Deploy with `npm run dev`

### Frontend Deployment (Vercel)

1. Create account on [Vercel.com](https://vercel.com)
2. Import GitHub repository
3. Set Environment Variables:
   - `REACT_APP_API_URL=https://your-backend-url`
4. Click Deploy

### Database Deployment (MongoDB Atlas)

1. Create account on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create cluster and get connection string
3. Update `MONGODB_URI` in backend .env

---

## 📝 Features Overview

### For Citizens
- ✅ Find schemes by personal profile
- ✅ View eligibility percentage for each scheme
- ✅ Save favorite schemes
- ✅ View detailed scheme information
- ✅ Direct links to official applications
- ✅ Mobile-responsive design

### Schemes Included
- PM Kisan Samman Nidhi
- Pradhan Mantri Awas Yojana
- Ayushman Bharat
- Mudra Loan Scheme
- Startup India Seed Fund
- Sukanya Samriddhi Yojana
- National Scholarships
- And 43 more real government schemes

---

## 🔧 Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution**: 
- Ensure MongoDB is running: `brew services list`
- Start MongoDB: `brew services start mongodb-community`

### Backend Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::5000
```
**Solution**:
- Change PORT in `.env` to `5001`
- Or kill process: `lsof -i :5000` then `kill -9 <PID>`

### CORS Error in Frontend
```
Access to XMLHttpRequest blocked by CORS policy
```
**Solution**:
- Ensure backend is running on `http://localhost:5000`
- Check `FRONTEND_URL` in backend .env is correct

### Frontend Compilation Error
```
error - You're importing a component that needs useState
```
**Solution**:
```bash
# Clean install
rm -rf node_modules package-lock.json
npm install
npm start
```

### Database Seeding Failed
```bash
# Clear data and reseed
npm run seed
```

---

## 📚 Additional Resources

- [Express.js Documentation](https://expressjs.com)
- [React Documentation](https://react.dev)
- [MongoDB Documentation](https://docs.mongodb.com)
- [Tailwind CSS Documentation](https://tailwindcss.com)
- [Mongoose Documentation](https://mongoosejs.com)

---

## 💡 Tips for Development

1. **Use Postman** to test API endpoints
2. **React DevTools** extension for frontend debugging
3. **MongoDB Compass** for visual database management
4. Enable **Source Maps** for better error tracking

---

## 📄 License

This project is open-source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please fork the repository and submit a pull request.

---

**Happy Coding! 🚀**

For issues or questions, create an issue in the repository.
