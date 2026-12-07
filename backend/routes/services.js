const express = require('express');
const dbEngine = require('../utils/dbEngine');
const { auth, admin } = require('../middleware/auth');

const router = express.Router();

// Get all services
router.get('/', async (req, res) => {
  try {
    const services = await dbEngine.services.find({});
    res.json(services);
  } catch (err) {
    console.error('Fetch services error:', err);
    res.status(500).json({ message: 'Error fetching services catalog.' });
  }
});

// Create new service (admin)
router.post('/', auth, admin, async (req, res) => {
  try {
    const { name, description, category, price, duration } = req.body;
    
    if (!name || !description || !category || price === undefined) {
      return res.status(400).json({ message: 'Please provide name, description, category, and price.' });
    }
    
    const service = await dbEngine.services.create({
      name,
      description,
      category,
      price: Number(price),
      duration: duration || '1-2 Hours'
    });
    
    res.status(201).json(service);
  } catch (err) {
    console.error('Create service error:', err);
    res.status(500).json({ message: 'Error creating new service catalog item.' });
  }
});

// Update service (admin)
router.put('/:id', auth, admin, async (req, res) => {
  try {
    const { name, description, category, price, duration } = req.body;
    const updateData = {};
    
    if (name !== undefined) updateData.name = name;
    if (description !== undefined) updateData.description = description;
    if (category !== undefined) updateData.category = category;
    if (price !== undefined) updateData.price = Number(price);
    if (duration !== undefined) updateData.duration = duration;

    const updated = await dbEngine.services.findByIdAndUpdate(req.params.id, updateData);
    if (!updated) {
      return res.status(404).json({ message: 'Service item not found.' });
    }
    res.json(updated);
  } catch (err) {
    console.error('Update service error:', err);
    res.status(500).json({ message: 'Error updating service catalog item.' });
  }
});

// Delete service (admin)
router.delete('/:id', auth, admin, async (req, res) => {
  try {
    const deleted = await dbEngine.services.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'Service item not found.' });
    }
    res.json({ message: 'Service deleted successfully.' });
  } catch (err) {
    console.error('Delete service error:', err);
    res.status(500).json({ message: 'Error deleting service catalog item.' });
  }
});

module.exports = router;
