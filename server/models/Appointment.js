// server/models/Appointment.js
const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
  // Personal Information
  fullName: {
    type: String,
    required: [true, 'Full name is required'],
    trim: true
  },
  idNumber: {
    type: String,
    required: [true, 'ID number is required'],
    unique: true,
    trim: true,
    match: [/^\d{13}$/, 'ID number must be 13 digits']
  },
  dateOfBirth: {
    type: Date,
    required: [true, 'Date of birth is required']
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    lowercase: true,
    trim: true,
    match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email']
  },
  phoneNumber: {
    type: String,
    required: [true, 'Phone number is required'],
    trim: true
  },
  address: {
    street: { type: String, required: true },
    city: { type: String, required: true },
    province: { type: String, required: true },
    postalCode: { type: String, required: true }
  },

  // Appointment Details
  appointmentType: {
    type: String,
    required: [true, 'Appointment type is required'],
    enum: ['learners_test', 'drivers_test']
  },
  preferredDate: {
    type: Date,
    required: [true, 'Preferred date is required']
  },
  preferredTime: {
    type: String,
    required: [true, 'Preferred time is required'],
    enum: ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00']
  },

  // Documents (file paths)
  documents: {
    idCopy: { type: String, required: true },
    proofOfAddress: { type: String, required: true },
    eyeTest: { type: String, required: true },
    learnersPermit: { type: String }, // Only for drivers test
    idPhotos: [{ type: String }] // Only for drivers test
  },

  // Eye Test Details
  eyeTestType: {
    type: String,
    required: true,
    enum: ['uploaded', 'book_test']
  },
  eyeTestBookingDate: {
    type: Date
  },

  // Status
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'cancelled', 'completed'],
    default: 'pending'
  },
  bookingReference: {
    type: String,
    unique: true
  },
  paymentStatus: {
    type: String,
    enum: ['pending', 'paid', 'failed'],
    default: 'pending'
  },
  bookingFee: {
    type: Number,
    required: true
  },

  // Admin Notes
  adminNotes: {
    type: String
  },
  cancellationReason: {
    type: String
  }
}, {
  timestamps: true
});

// Generate booking reference before saving
appointmentSchema.pre('save', async function(next) {
  if (!this.bookingReference) {
    const count = await mongoose.model('Appointment').countDocuments();
    const prefix = this.appointmentType === 'learners_test' ? 'LRN' : 'DRV';
    this.bookingReference = `${prefix}${Date.now()}${count + 1}`;
  }
  next();
});

// Index for faster queries
appointmentSchema.index({ idNumber: 1 });
appointmentSchema.index({ bookingReference: 1 });
appointmentSchema.index({ status: 1 });
appointmentSchema.index({ preferredDate: 1 });

module.exports = mongoose.model('Appointment', appointmentSchema);