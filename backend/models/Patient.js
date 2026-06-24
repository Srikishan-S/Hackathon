const mongoose = require('mongoose');

const PatientSchema = new mongoose.Schema({
  tokenNumber: {
    type: Number,
    required: true,
    unique: true
  },
  name: {
    type: String,
    required: true,
    trim: true
  },
  phone: {
    type: String,
    default: ''
  },
  status: {
    type: String,
    enum: ['Waiting', 'In Progress', 'Completed'],
    default: 'Waiting'
  },
  priority: {
    type: String,
    enum: ['Normal', 'Senior Citizen', 'Emergency'],
    default: 'Normal'
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  startedAt: {
    type: Date
  },
  completedAt: {
    type: Date
  }
});

// Compound index to optimize the priority queue sorting pipeline
PatientSchema.index({ status: 1, priority: 1, createdAt: 1 });

module.exports = mongoose.model('Patient', PatientSchema);