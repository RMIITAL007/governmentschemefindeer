const mongoose = require('mongoose');

const schemeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true
  },
  description: {
    type: String,
    required: true
  },
  overview: String,
  benefits: [String],
  eligibility: {
    minAge: Number,
    maxAge: Number,
    income: {
      min: Number,
      max: Number
    },
    categories: [String], // General, OBC, SC, ST
    states: [String], // All or specific states
    professions: [String], // student, farmer, business owner, unemployed, salaried
    educationLevels: [String], // 10th, 12th, Graduate, Post-graduate
    gender: [String] // Male, Female, All
  },
  applicationProcess: String,
  officialLink: String,
  documents: [String],
  contactInfo: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Scheme', schemeSchema);
