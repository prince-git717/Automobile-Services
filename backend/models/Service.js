const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  category: { type: String, required: true }, // Maintenance, Diagnostics, Repairs, Detailing
  price: { type: Number, required: true },
  duration: { type: String, default: '1-2 Hours' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.models.Service || mongoose.model('Service', serviceSchema);
