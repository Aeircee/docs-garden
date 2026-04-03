const express = require('express');
const Patient = require('../models/Patient');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect);

// Get all patients (Doctor and Admin)
router.get('/', authorize('doctor', 'admin'), async (req, res) => {
  try {
    const patients = await Patient.find().populate('userId', 'name email');
    res.status(200).json(patients);
  } catch (error) {
    res.status(500).json({ error: 'Server error', message: error.message });
  }
});

// Get my patient profile
router.get('/me', authorize('patient'), async (req, res) => {
  try {
    const patient = await Patient.findOne({ userId: req.user.id }).populate('userId', 'name email');
    if (!patient) return res.status(404).json({ error: 'Patient profile not found' });
    res.status(200).json(patient);
  } catch (error) {
    res.status(500).json({ error: 'Server error', message: error.message });
  }
});

// Add patient details (Doctor or Patient themselves)
router.post('/', async (req, res) => {
  try {
    const { userId, age, condition, notes } = req.body;
    let targetUserId = userId;
    
    if (req.user.role === 'patient') {
      targetUserId = req.user.id;
    }
    
    let patient = await Patient.findOne({ userId: targetUserId });
    if (patient) {
      return res.status(400).json({ error: 'Patient profile already exists' });
    }
    
    patient = await Patient.create({ userId: targetUserId, age, condition, notes });
    res.status(201).json(patient);
  } catch (error) {
    res.status(500).json({ error: 'Server error', message: error.message });
  }
});

module.exports = router;
