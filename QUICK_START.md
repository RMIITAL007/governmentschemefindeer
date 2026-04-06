# ⚡ Quick Start Guide - Government Scheme Finder

Get up and running in **5 minutes**!

## 📋 Prerequisites Checklist

- [ ] Node.js v16+ installed (`node --version`)
- [ ] MongoDB running locally (`mongosh` or GUI)
- [ ] npm installed (`npm --version`)

---

## 🚀 Start Backend (Terminal 1)

```bash
# Navigate to server directory
cd "Government Scheme Finder/server"

# Install dependencies (first time only)
npm install

# Seed database with 50 schemes
npm run seed

# Start development server
npm run dev
```

✅ You should see:
```
✓ MongoDB connected
🚀 Server running on http://localhost:5000
```

---

## 🎨 Start Frontend (Terminal 2)

```bash
# Navigate to client directory
cd "Government Scheme Finder/client"

# Install dependencies (first time only)
npm install

# Start React development server
npm start
```

✅ Browser should open automatically at `http://localhost:3000`

---

## 🔍 Verify Everything Works

1. **Backend Health Check**: Visit `http://localhost:5000/api/health`
   - Should show: `{ "status": "Server running ✓" }`

2. **Frontend**: Visit `http://localhost:3000`
   - Should load the homepage

3. **Test Find Schemes**:
   - Click "Get Started" button
   - Fill form with any values
   - Click "Find Eligible Schemes"
   - Should show 10-20 eligible schemes

---

## 📁 Environment Setup (One-time)

### Backend `.env`
Create file: `server/.env`
```env
MONGODB_URI=mongodb://localhost:27017/gov-scheme-finder
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

### Frontend `.env`
Create file: `client/.env`
```env
REACT_APP_API_URL=http://localhost:5000/api
```

---

## 🐛 Troubleshooting Checklist

| Issue | Fix |
|-------|-----|
| MongoDB won't connect | `brew services start mongodb-community` |
| Port 5000 already in use | Change `PORT=5001` in `.env` |
| Port 3000 already in use | Kill: `lsof -i :3000 \| grep LISTEN \| awk '{print $2}' \| xargs kill` |
| Dependencies won't install | Delete `node_modules`, run `npm install` again |
| CORS error | Ensure backend running on `:5000` |

---

## 📊 Test API Endpoint

```bash
curl -X POST http://localhost:5000/api/schemes/find-eligible \
  -H "Content-Type: application/json" \
  -d '{
    "age": 25,
    "gender": "Male",
    "income": 400000,
    "state": "Maharashtra",
    "profession": "Student",
    "category": "General",
    "educationLevel": "Graduate"
  }'
```

---

## 🎯 Next Steps

1. **Explore Features**:
   - Find eligible schemes
   - Save schemes to favorites
   - View detailed information
   - Click official links

2. **Development**:
   - Modify components in `client/src/components/`
   - Add new schemes to `server/schemes.json`
   - Create new pages in `client/src/pages/`
   - Changes auto-reload in browser

3. **Add More Schemes**:
   - Edit `server/schemes.json`
   - Run `npm run seed` to reload

---

## 💾 Database Commands

```bash
# Connect to database
mongosh

# List databases
> show dbs

# Use specific database
> use gov-scheme-finder

# List collections
> show collections

# Count documents
> db.schemes.countDocuments()

# Find one scheme
> db.schemes.findOne()

# Exit
> exit
```

---

## 📱 Access Points

| Service | URL |
|---------|-----|
| **Frontend** | http://localhost:3000 |
| **Backend API** | http://localhost:5000/api |
| **MongoDB** | localhost:27017 |

---

## ✨ Features to Try

1. **Smart Matching**: Try different age/income to see varied results
2. **Save Schemes**: Click heart icon to save favorites
3. **View Details**: Click "View Details" for complete information
4. **Search**: Use search functionality (in search schemes feature)
5. **Mobile View**: Resize browser to test responsive design

---

## 🆘 Need Help?

1. Check the full [README.md](./README.md)
2. See [API_DOCUMENTATION.md](./server/API_DOCUMENTATION.md)
3. Check [DATABASE.md](./DATABASE.md)
4. Verify all services are running:
   ```bash
   # Check backend
   curl http://localhost:5000/api/health
   
   # Check MongoDB
   mongosh
   ```

---

## 🎉 You're All Set!

The Government Scheme Finder is now running!

**Happy coding! 🚀**
