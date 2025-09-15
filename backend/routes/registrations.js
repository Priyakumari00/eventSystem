const express = require('express');
const router = express.Router();
const Registration = require('../models/Registration');
const Event = require('../models/Event');
const { protect, authorizeRoles } = require('../middleware/auth');

// Register for event (authenticated user)
router.post('/:eventId', protect, async (req, res) => {
  const userId = req.user._id;
  const eventId = req.params.eventId;
  try {
    const event = await Event.findById(eventId);
    if (!event || !event.isActive) return res.status(404).json({ message: 'Event not available' });

    // check capacity
    const regCount = await Registration.countDocuments({ event: eventId, status: 'registered' });
    if (event.capacity && regCount >= event.capacity) {
      return res.status(400).json({ message: 'Event is full' });
    }

    // prevent duplicate
    const existing = await Registration.findOne({ event: eventId, user: userId, status: 'registered' });
    if (existing) return res.status(400).json({ message: 'Already registered' });

    const registration = new Registration({ user: userId, event: eventId });
    await registration.save();
    res.status(201).json(registration);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get my registrations
router.get('/me', protect, async (req, res) => {
  const regs = await Registration.find({ user: req.user._id }).populate('event');
  res.json(regs);
});

// Cancel registration
router.put('/:id/cancel', protect, async (req, res) => {
  try {
    const reg = await Registration.findById(req.params.id).populate('event');
    if (!reg) return res.status(404).json({ message: 'Registration not found' });
    if (!reg.user.equals(req.user._id) && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not allowed' });
    }
    reg.status = 'cancelled';
    await reg.save();
    res.json({ message: 'Cancelled', reg });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Organizer route: get registrations for an event
router.get('/event/:eventId', protect, authorizeRoles('organizer','admin'), async (req,res) => {
  try {
    const event = await Event.findById(req.params.eventId);
    if (!event) return res.status(404).json({ message: 'Event not found' });
    // if organizer, ensure they own it (unless admin)
    if (req.user.role === 'organizer' && !event.organizer.equals(req.user._id)) {
      return res.status(403).json({ message: 'Not allowed' });
    }
    const regs = await Registration.find({ event: event._id }).populate('user', 'name email');
    res.json(regs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
