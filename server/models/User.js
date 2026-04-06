const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  age: {
    type: Number,
    required: true,
    min: 0,
    max: 100
  },
  gender: {
    type: String,
    enum: ['Male', 'Female', 'Other'],
    required: true
  },
  income: {
    type: Number,
    required: true,
    min: 0
  },
  state: {
    type: String,
    required: true
  },
  profession: {
    type: String,
    enum: ['Student', 'Farmer', 'Business Owner', 'Unemployed', 'Salaried', 'Self-employed', 'Other'],
    required: true
  },
  category: {
    type: String,
    enum: ['General', 'OBC', 'SC', 'ST'],
    required: true
  },
  educationLevel: {
    type: String,
    enum: ['10th', '12th', 'Graduate', 'Post-graduate', 'Diploma'],
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('User', userSchema);
