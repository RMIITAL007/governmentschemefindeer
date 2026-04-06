const Favorite = require('../models/Favorite');
const Scheme = require('../models/Scheme');

exports.getFavorites = async (req, res) => {
  try {
    const { deviceId } = req.query;
    if (!deviceId) {
      return res.status(400).json({ success: false, error: 'Device ID required' });
    }

    const favorites = await Favorite.find({ deviceId }).populate('schemeId');
    
    res.json({
      success: true,
      count: favorites.length,
      data: favorites
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

exports.addFavorite = async (req, res) => {
  try {
    const { schemeId, deviceId } = req.body;
    if (!schemeId || !deviceId) {
      return res.status(400).json({ success: false, error: 'Scheme ID and Device ID required' });
    }

    const scheme = await Scheme.findById(schemeId);
    if (!scheme) {
      return res.status(404).json({ success: false, error: 'Scheme not found' });
    }

    const existing = await Favorite.findOne({ schemeId, deviceId });
    if (existing) {
      return res.status(400).json({ success: false, error: 'Already added to favorites' });
    }

    const favorite = new Favorite({
      schemeId,
      schemeName: scheme.name,
      deviceId
    });

    await favorite.save();

    res.status(201).json({
      success: true,
      message: 'Added to favorites',
      data: favorite
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

exports.removeFavorite = async (req, res) => {
  try {
    const { schemeId, deviceId } = req.body;
    if (!schemeId || !deviceId) {
      return res.status(400).json({ success: false, error: 'Scheme ID and Device ID required' });
    }

    const result = await Favorite.findOneAndDelete({ schemeId, deviceId });
    
    if (!result) {
      return res.status(404).json({ success: false, error: 'Favorite not found' });
    }

    res.json({
      success: true,
      message: 'Removed from favorites'
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

exports.isFavorited = async (req, res) => {
  try {
    const { schemeId, deviceId } = req.query;
    if (!schemeId || !deviceId) {
      return res.status(400).json({ success: false, error: 'Scheme ID and Device ID required' });
    }

    const favorite = await Favorite.findOne({ schemeId, deviceId });
    
    res.json({
      success: true,
      isFavorited: !!favorite
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
