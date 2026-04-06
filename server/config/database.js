const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/gov-scheme-finder', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✓ MongoDB Connected');
    return conn;
  } catch (error) {
    console.error('✗ Database Connection Error:', error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
