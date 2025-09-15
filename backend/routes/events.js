const express = require('express');
const router = express.Router();
const Event = require('../models/Event');
const Registration = require('../models/Registration');
const { protect, authorizeRoles } = require('../middleware/auth');

// Create event (organizer/admin)
router.post('/', protect, authorizeRoles('organizer','admin'), async (req, res) => {
  try {
    const event = new Event({ ...req.body, organizer: req.user._id });
    await event.save();
    res.status(201).json(event);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Get all events
router.get('/', async (req, res) => {
  const events = await Event.find({ isActive: true }).populate('organizer', 'name email');
  res.json(events);
});

// Get event by id (details + registered count)
router.get('/:id', async (req, res) => {
  try {
    const event = await Event.findById(req.params.id).populate('organizer', 'name email');
    if (!event) return res.status(404).json({ message: 'Event not found' });
    const regCount = await Registration.countDocuments({ event: event._id, status: 'registered' });
    res.json({ event, registered: regCount });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Organizer can deactivate/delete event
router.delete('/:id', protect, authorizeRoles('organizer','admin'), async (req,res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ message: "Not found" });
    // only organizer who created it or admin can remove
    if (!event.organizer.equals(req.user._id) && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not allowed' });
    }
    event.isActive = false;
    await event.save();
    res.json({ message: 'Event deactivated' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
