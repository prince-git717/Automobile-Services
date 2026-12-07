const mongoose = require('mongoose');

const statusHistorySchema = new mongoose.Schema({
  status: { type: String, required: true },
  timestamp: { type: Date, default: Date.now },
  note: { type: String, default: '' }
});

const bookingSchema = new mongoose.Schema({
  bookingId: { type: String, required: true, unique: true }, // ASC-XXXXXX tracking format
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null }, // null for guest bookings
  customerName: { type: String, required: true },
  customerEmail: { type: String, required: true },
  customerPhone: { type: String, required: true },
  vehicle: {
    make: { type: String, required: true },
    model: { type: String, required: true },
    year: { type: String, required: true },
    licensePlate: { type: String, required: true }
  },
  services: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Service' }],
  serviceNames: [{ type: String }], // cache service names for local db / list operations
  bookingDate: { type: String, required: true },
  bookingTime: { type: String, required: true },
  status: { 
    type: String, 
    enum: ['Pending', 'Confirmed', 'Inspection', 'In Progress', 'Testing', 'Ready', 'Completed', 'Cancelled'],
    default: 'Pending' 
  },
  totalPrice: { type: Number, required: true },
  notes: { type: String, default: '' },
  adminNotes: { type: String, default: '' },
  statusHistory: [statusHistorySchema],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.models.Booking || mongoose.model('Booking', bookingSchema);
