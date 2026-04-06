require('dotenv').config();
const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
const Scheme = require('./models/Scheme');

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/gov-scheme-finder', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✓ Connected to MongoDB');

    const schemesPath = path.join(__dirname, 'schemes.json');
    const rawData = fs.readFileSync(schemesPath, 'utf8');
    const schemesData = JSON.parse(rawData);

    await Scheme.deleteMany({});
    console.log('✓ Cleared existing schemes');

    const result = await Scheme.insertMany(schemesData);
    console.log(`\n✓ Successfully inserted ${result.length} schemes into database\n`);
    
    console.log('Sample schemes added:');
    result.slice(0, 3).forEach((scheme, index) => {
      console.log(`  ${index + 1}. ${scheme.name}`);
    });
    console.log(`  ... and ${result.length - 3} more schemes\n`);

    await mongoose.connection.close();
    console.log('✓ Database seeding completed');
    process.exit(0);
  } catch (error) {
    console.error('✗ Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
