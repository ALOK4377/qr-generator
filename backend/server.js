const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(express.json());

// CORS: allow all in dev; in prod you can restrict to your Vercel domain
app.use(cors());

// DB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB connected successfully'))
  .catch(err => console.error('❌ MongoDB connection error:', err));

// Routes
const qrRouter = require('./routes/qrcode');
app.use('/api/qrcode', qrRouter);

// Health
app.get('/', (_req, res) => res.send('Backend is running'));

// Start
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
