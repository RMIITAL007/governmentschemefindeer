const mongoose = require('mongoose');

const favoriteSchema = new mongoose.Schema({
  schemeId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Scheme',
    required: true
  },
  schemeName: String,
  deviceId: {
    type: String,
    required: true
  },
  addedAt: {
    type: Date,
    default: Date.now
  }
});
favoriteSchema.index({ schemeId: 1, deviceId: 1 }, { unique: true });

module.exports = mongoose.model('Favorite', favoriteSchema);
