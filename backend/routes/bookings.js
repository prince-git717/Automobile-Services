const express = require('express');
const dbEngine = require('../utils/dbEngine');
const { auth, admin } = require('../middleware/auth');

const router = express.Router();

// Generate unique ASC tracking code
const generateBookingId = () => {
  return 'ASC-' + Math.floor(100000 + Math.random() * 900000);
};

// Place booking appointment (customer guest or registered user)
router.post('/', async (req, res) => {
  try {
    const { 
      userId, 
      customerName, 
      customerEmail, 
      customerPhone, 
      vehicle, 
      services, 
      bookingDate, 
      bookingTime, 
      notes 
    } = req.body;

    if (!customerName || !customerEmail || !customerPhone || !vehicle || !services || !bookingDate || !bookingTime) {
      return res.status(400).json({ message: 'Missing required scheduling or customer details.' });
    }

    const { make, model, year, licensePlate } = vehicle;
    if (!make || !model || !year || !licensePlate) {
      return res.status(400).json({ message: 'Missing vehicle make, model, year or license plate.' });
    }

    // Resolve service references and calculate sums
    let totalPrice = 0;
    const serviceNames = [];
    const serviceIds = Array.isArray(services) ? services : [services];

    for (const sId of serviceIds) {
      const s = await dbEngine.services.findById(sId);
      if (s) {
        totalPrice += s.price;
        serviceNames.push(s.name);
      }
    }

    const trackingId = generateBookingId();

    const bookingData = {
      bookingId: trackingId,
      userId: userId || null,
      customerName: customerName.trim(),
      customerEmail: customerEmail.toLowerCase().trim(),
      customerPhone: customerPhone.trim(),
      vehicle: { 
        make: make.trim(), 
        model: model.trim(), 
        year: year.trim(), 
        licensePlate: licensePlate.trim().toUpperCase() 
      },
      services: serviceIds,
      serviceNames,
      bookingDate,
      bookingTime,
      status: 'Pending',
      totalPrice,
      notes: notes ? notes.trim() : '',
      adminNotes: '',
      statusHistory: [
        { status: 'Pending', timestamp: new Date().toISOString(), note: 'Appointment requested online.' }
      ]
    };

    const booking = await dbEngine.bookings.create(bookingData);
    res.status(201).json(booking);
  } catch (err) {
    console.error('Create Booking Error:', err);
    res.status(500).json({ message: 'Server error placing your appointment request.' });
  }
});

// Fetch user bookings (Admin gets all, regular users get their own)
router.get('/', auth, async (req, res) => {
  try {
    if (req.user.role === 'admin') {
      const bookings = await dbEngine.bookings.find({});
      return res.json(bookings);
    } else {
      const bookings = await dbEngine.bookings.find({ userId: req.user.id });
      return res.json(bookings);
    }
  } catch (err) {
    console.error('Fetch Bookings Error:', err);
    res.status(500).json({ message: 'Server error retrieving bookings list.' });
  }
});

// Fetch dashboard statistics (Admin only)
router.get('/stats', auth, admin, async (req, res) => {
  try {
    const bookings = await dbEngine.bookings.find({});
    
    let totalRevenue = 0;
    let pendingCount = 0;
    let activeQueueCount = 0;
    let completedCount = 0;
    const servicePopularity = {};

    bookings.forEach(b => {
      if (b.status === 'Completed') {
        totalRevenue += b.totalPrice;
        completedCount++;
      } else if (b.status === 'Pending') {
        pendingCount++;
      } else if (b.status !== 'Cancelled') {
        activeQueueCount++;
      }

      if (b.serviceNames) {
        b.serviceNames.forEach(name => {
          servicePopularity[name] = (servicePopularity[name] || 0) + 1;
        });
      }
    });

    res.json({
      totalRevenue,
      pendingCount,
      activeQueueCount,
      completedCount,
      totalBookings: bookings.length,
      servicePopularity
    });
  } catch (err) {
    console.error('Admin Stats API Error:', err);
    res.status(500).json({ message: 'Server error compiling service stats.' });
  }
});

// Public status check by tracking code
router.get('/track/:bookingId', async (req, res) => {
  try {
    const trackingCode = req.params.bookingId.toUpperCase().trim();
    const booking = await dbEngine.bookings.findOne({ bookingId: trackingCode });
    
    if (!booking) {
      return res.status(404).json({ message: 'No vehicle booking matches this tracking code.' });
    }
    
    res.json(booking);
  } catch (err) {
    console.error('Track Booking API Error:', err);
    res.status(500).json({ message: 'Server error querying tracking code.' });
  }
});

// Get individual booking detail (Authorized customer or Admin)
router.get('/:id', auth, async (req, res) => {
  try {
    const booking = await dbEngine.bookings.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ message: 'Requested booking was not found.' });
    }

    if (req.user.role !== 'admin' && booking.userId !== req.user.id) {
      return res.status(403).json({ message: 'Access denied. You do not own this booking.' });
    }

    res.json(booking);
  } catch (err) {
    console.error('Fetch Booking Detail Error:', err);
    res.status(500).json({ message: 'Server error retrieving booking details.' });
  }
});

// Update booking/progress status (Admin only)
router.patch('/:id', auth, admin, async (req, res) => {
  try {
    const { status, adminNotes, totalPrice, bookingDate, bookingTime } = req.body;
    const updateData = {};
    
    if (status) updateData.status = status;
    if (adminNotes !== undefined) updateData.adminNotes = adminNotes;
    if (totalPrice !== undefined) updateData.totalPrice = Number(totalPrice);
    if (bookingDate) updateData.bookingDate = bookingDate;
    if (bookingTime) updateData.bookingTime = bookingTime;

    const updated = await dbEngine.bookings.findByIdAndUpdate(req.params.id, updateData);
    if (!updated) {
      return res.status(404).json({ message: 'Booking reference not found to update.' });
    }
    
    res.json(updated);
  } catch (err) {
    console.error('Patch Booking Error:', err);
    res.status(500).json({ message: 'Server error updating booking fields.' });
  }
});

module.exports = router;
