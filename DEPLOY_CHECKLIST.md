# Deploy Checklist

Use this repo with:
- `Render` for the backend in [`server`](/Users/rishitmittal/Government%20Scheme%20Finder/server)
- `Vercel` for the frontend in [`client`](/Users/rishitmittal/Government%20Scheme%20Finder/client)
- `MongoDB Atlas` for the database

## 1. Backend on Render

- Create a new `Web Service`
- Connect this repository
- Use the repo root and Render blueprint from [`render.yaml`](/Users/rishitmittal/Government%20Scheme%20Finder/render.yaml), or set manually:
  - Root directory: `server`
  - Build command: `npm install`
  - Start command: `npm start`

Set these environment variables:
- `MONGODB_URI=...`
- `NODE_ENV=production`
- `PORT=5000`
- `FRONTEND_URL=https://your-frontend.vercel.app`
- `FRONTEND_URLS=https://your-frontend.vercel.app`
- `OPENAI_API_KEY=...` if you want AI features enabled

After deploy, open:
- `/api/health`

Then seed production once from the Render shell:
```bash
npm run seed
```

## 2. Frontend on Vercel

- Create a new project from this repository
- Set root directory to `client`
- Framework preset: `Create React App`

Set:
- `REACT_APP_API_URL=https://your-render-backend.onrender.com/api`

The SPA rewrite config is already in [`client/vercel.json`](/Users/rishitmittal/Government%20Scheme%20Finder/client/vercel.json).

## 3. Before Going Live

- Verify health endpoint
- Verify favorites save correctly
- Verify form submission works from the deployed frontend
- Verify direct-apply links only show where expected
- Verify the database has seeded schemes
