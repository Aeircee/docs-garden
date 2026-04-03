const mongoose = require('mongoose');

const patientSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  age: { type: Number, required: true },
  condition: { type: String },
  notes: { type: String },
  medicalHistory: [
    {
      date: { type: Date, default: Date.now },
      details: { type: String }
    }
  ],
  prescriptions: [
    {
      medication: { type: String },
      dosage: { type: String },
      date: { type: Date, default: Date.now }
    }
  ]
}, { timestamps: true });

module.exports = mongoose.model('Patient', patientSchema);
