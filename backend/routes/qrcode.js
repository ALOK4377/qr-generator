const express = require('express');
const router = express.Router();
const QRCode = require('../models/QRCode');

// POST /api/qrcode/add  -> create entry, returns {_id,...}
router.post('/add', async (req, res) => {
  try {
    const { displayName, bio, socialLinks } = req.body;
    if (!displayName) return res.status(400).json({ error: 'displayName is required' });

    const saved = await new QRCode({ displayName, bio, socialLinks }).save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/qrcode/:id -> fetch one by id
router.get('/:id', async (req, res) => {
  try {
    const doc = await QRCode.findById(req.params.id);
    if (!doc) return res.status(404).json({ error: 'QR not found' });
    res.json(doc);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// (Optional) GET /api/qrcode -> list all
router.get('/', async (_req, res) => {
  try {
    const docs = await QRCode.find().sort({ createdAt: -1 });
    res.json(docs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
