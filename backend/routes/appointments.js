const express = require('express');
const Appointment = require('../models/Appointment');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect);

// Get all appointments
router.get('/', async (req, res) => {
  try {
    let query = {};
    if (req.user.role === 'patient') {
      query.patientId = req.user.id;
    } else if (req.user.role === 'doctor') {
      query.doctorId = req.user.id;
    }
    
    const appointments = await Appointment.find(query)
      .populate('doctorId', 'name email')
      .populate('patientId', 'name email')
      .sort('date -timeSlot');
    
    res.status(200).json(appointments);
  } catch (error) {
    res.status(500).json({ error: 'Server error', message: error.message });
  }
});

// Book appointment
router.post('/', async (req, res) => {
  try {
    const { doctorId, date, timeSlot, notes } = req.body;
    
    // Check taken
    const existing = await Appointment.findOne({ doctorId, date, timeSlot, status: { $ne: 'cancelled' } });
    if (existing) {
      return res.status(400).json({ error: 'Time slot is already taken' });
    }
    
    const appointment = await Appointment.create({
      doctorId,
      patientId: req.user.id,
      date,
      timeSlot,
      notes
    });
    
    res.status(201).json(appointment);
  } catch (error) {
    res.status(500).json({ error: 'Server error', message: error.message });
  }
});

router.put('/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    const appointment = await Appointment.findByIdAndUpdate(req.params.id, { status }, { new: true });
    res.status(200).json(appointment);
  } catch (error) {
    res.status(500).json({ error: 'Server error', message: error.message });
  }
});

module.exports = router;
