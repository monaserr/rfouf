const router  = require('express').Router();
const Setting = require('../models/Setting');
const auth    = require('../middleware/auth');

// Get setting by key (public)
router.get('/:key', async (req, res) => {
  try {
    const setting = await Setting.findOne({ key: req.params.key });
    if (!setting) return res.status(404).json({ message: 'الإعداد غير موجود' });
    res.json(setting);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Set/Update setting (admin only)
router.post('/', auth, auth.isAdmin, async (req, res) => {
  try {
    const { key, value } = req.body;
    const setting = await Setting.findOneAndUpdate(
      { key },
      { key, value },
      { upsert: true, new: true }
    );
    res.json(setting);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
