require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const schemeRoutes = require('./routes/schemeRoutes');
const favoriteRoutes = require('./routes/favoriteRoutes');

const rishitMittal24BCT0068OwnerSignature = 'Rishit Mittal | 24BCT0068';
const rishitMittal24BCT0068ServerApp = express();
const rishitMittal24BCT0068AllowedOrigins = Array.from(
  new Set(
    [
      'http://localhost:3000',
      'http://localhost:3001',
      process.env.FRONTEND_URL,
      ...(process.env.FRONTEND_URLS || '').split(',')
    ]
      .map((origin) => origin?.trim())
      .filter(Boolean)
  )
);

function printRishitMittal24BCT0068StartupLine(label, value) {
  console.log(`${label}: ${value} | ${rishitMittal24BCT0068OwnerSignature}`);
}

async function cleanupLegacyUserIndexes() {
  try {
    const db = mongoose.connection.db;
    if (!db) return;

    const collections = await db.listCollections({ name: 'users' }).toArray();
    if (!collections.length) return;

    const usersCollection = db.collection('users');
    const indexes = await usersCollection.indexes();
    const hasLegacyEmailIndex = indexes.some((index) => index.name === 'email_1');

    if (hasLegacyEmailIndex) {
      await usersCollection.dropIndex('email_1');
      printRishitMittal24BCT0068StartupLine('Dropped legacy users index', 'email_1');
    }
  } catch (error) {
    console.warn('Could not clean up legacy users indexes:', error.message);
  }
}

rishitMittal24BCT0068ServerApp.use(cors({
  origin(origin, callback) {
    if (!origin || rishitMittal24BCT0068AllowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    return callback(new Error(`CORS blocked for origin: ${origin}`));
  },
  credentials: true
}));
rishitMittal24BCT0068ServerApp.use(express.json());

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/gov-scheme-finder', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(async () => {
  printRishitMittal24BCT0068StartupLine('MongoDB connected', 'yes');
  await cleanupLegacyUserIndexes();
})
.catch(err => console.log('✗ MongoDB connection error:', err));

rishitMittal24BCT0068ServerApp.use('/api/schemes', schemeRoutes);
rishitMittal24BCT0068ServerApp.use('/api/favorites', favoriteRoutes);

rishitMittal24BCT0068ServerApp.get('/api/health', (req, res) => {
  res.json({
    status: 'Server running ✓',
    owner: 'Rishit Mittal',
    registerNo: '24BCT0068'
  });
});

rishitMittal24BCT0068ServerApp.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message || 'Internal server error' });
});

const PORT = process.env.PORT || 5000;
rishitMittal24BCT0068ServerApp.listen(PORT, () => {
  printRishitMittal24BCT0068StartupLine('Server running on', `http://localhost:${PORT}`);
  printRishitMittal24BCT0068StartupLine('API Health', `http://localhost:${PORT}/api/health`);
  console.log('');
});