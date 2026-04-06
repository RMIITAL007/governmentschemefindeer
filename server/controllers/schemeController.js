const Scheme = require('../models/Scheme');
const User = require('../models/User');
const { matchUserWithSchemes } = require('../utils/eligibilityMatcher');
const { parseProfileFromPrompt } = require('../services/aiProfileParser');

exports.getAllSchemes = async (req, res) => {
  try {
    const schemes = await Scheme.find();
    res.json({
      success: true,
      count: schemes.length,
      data: schemes
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

exports.getSchemeById = async (req, res) => {
  try {
    const scheme = await Scheme.findById(req.params.id);
    if (!scheme) {
      return res.status(404).json({ success: false, error: 'Scheme not found' });
    }
    res.json({ success: true, data: scheme });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

exports.findEligibleSchemes = async (req, res) => {
  try {
    const { age, gender, income, state, profession, category, educationLevel } = req.body;

    if (!age || !gender || !income || !state || !profession || !category || !educationLevel) {
      return res.status(400).json({ 
        success: false, 
        error: 'All fields are required' 
      });
    }

    const userProfile = {
      age: parseInt(age),
      gender,
      income: parseInt(income),
      state,
      profession,
      category,
      educationLevel
    };

    // Persist profile for basic analytics, but never block eligibility results on write errors.
    try {
      const newUser = new User(userProfile);
      await newUser.save();
    } catch (saveError) {
      if (saveError?.code === 11000) {
        console.warn('User profile not saved due to duplicate index conflict:', saveError.message);
      } else {
        console.warn('User profile save skipped:', saveError.message);
      }
    }

    const schemes = await Scheme.find();

    const eligibleSchemes = matchUserWithSchemes(userProfile, schemes);

    res.json({
      success: true,
      userProfile,
      totalSchemes: schemes.length,
      eligibleCount: eligibleSchemes.length,
      eligibleSchemes,
      message: `Found ${eligibleSchemes.length} eligible scheme(s) for you`
    });
  } catch (error) {
    console.error('Error finding eligible schemes:', error);
    res.status(500).json({ success: false, error: error.message });
  }
};

exports.aiFillProfile = async (req, res) => {
  try {
    const { prompt } = req.body;

    if (!prompt || !prompt.trim()) {
      return res.status(400).json({
        success: false,
        error: 'Please describe your profile so AI can fill the form.'
      });
    }

    const profile = await parseProfileFromPrompt(prompt.trim());

    res.json({
      success: true,
      profile
    });
  } catch (error) {
    console.error('Error generating AI profile:', error.message);
    res.status(500).json({
      success: false,
      error: error.message || 'Unable to generate AI profile'
    });
  }
};

exports.searchSchemes = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) {
      return res.status(400).json({ success: false, error: 'Search query required' });
    }

    const schemes = await Scheme.find({
      $or: [
        { name: { $regex: query, $options: 'i' } },
        { description: { $regex: query, $options: 'i' } },
        { overview: { $regex: query, $options: 'i' } }
      ]
    });

    res.json({
      success: true,
      count: schemes.length,
      data: schemes
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

exports.filterByState = async (req, res) => {
  try {
    const { state } = req.query;
    if (!state) {
      return res.status(400).json({ success: false, error: 'State parameter required' });
    }

    const schemes = await Scheme.find({
      $or: [
        { 'eligibility.states': state },
        { 'eligibility.states': 'All' }
      ]
    });

    res.json({
      success: true,
      count: schemes.length,
      state,
      data: schemes
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

exports.filterByCategory = async (req, res) => {
  try {
    const { category } = req.query;
    if (!category) {
      return res.status(400).json({ success: false, error: 'Category parameter required' });
    }

    const schemes = await Scheme.find({
      'eligibility.categories': { $in: [category] }
    });

    res.json({
      success: true,
      count: schemes.length,
      category,
      data: schemes
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

exports.getStats = async (req, res) => {
  try {
    const totalSchemes = await Scheme.countDocuments();
    const totalUsers = await User.countDocuments();
    const states = await Scheme.distinct('eligibility.states');

    res.json({
      success: true,
      stats: {
        totalSchemes,
        totalUsers,
        totalStatesSupported: states.filter(s => s && s !== 'All').length
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};