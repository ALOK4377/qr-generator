const mongoose = require('mongoose');

const QRCodeSchema = new mongoose.Schema({
  displayName: { type: String, required: true },
  bio: { type: String },
  socialLinks: {
    instagram: String,
    linkedin: String,
    github: String,
    twitter: String,
    youtube: String,
    website: String
  }
}, { timestamps: true });

module.exports = mongoose.model('QRCode', QRCodeSchema);
