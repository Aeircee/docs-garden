const express = require('express');
const User = require('../models/User');
const Patient = require('../models/Patient');
const Appointment = require('../models/Appointment');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect);

// Require Admin Password middleware
const requireAdminPassword = (req, res, next) => {
  // We validate '0520' from X-Admin-Password header
  const adminPassword = req.headers['x-admin-password'];
  if (adminPassword !== '0520') {
    return res.status(403).json({ error: 'Invalid admin password' });
  }
  next();
};

router.get('/stats', requireAdminPassword, async (req, res) => {
  try {
    // Admin needs to be able to see everything
    const usersCount = await User.countDocuments();
    const patientsCount = await Patient.countDocuments();
    const appointmentsCount = await Appointment.countDocuments();
    
    res.status(200).json({
      users: usersCount,
      patients: patientsCount,
      appointments: appointmentsCount
    });
  } catch (error) {
    res.status(500).json({ error: 'Server error', message: error.message });
  }
});

router.get('/users', requireAdminPassword, async (req, res) => {
  try {
    const users = await User.find().select('-password');
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ error: 'Server error', message: error.message });
  }
});

module.exports = router;
