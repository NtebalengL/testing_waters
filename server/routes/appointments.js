// server/routes/appointments.js
const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const {
  createAppointment,
  getAppointments,
  getAppointmentById,
  updateAppointmentStatus,
  deleteAppointment,
  checkAvailability
} = require('../controllers/appointmentController');

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const fileFilter = (req, file, cb) => {
  // Accept images and PDFs only
  if (file.mimetype === 'image/jpeg' || 
      file.mimetype === 'image/png' || 
      file.mimetype === 'image/jpg' ||
      file.mimetype === 'application/pdf') {
    cb(null, true);
  } else {
    cb(new Error('Invalid file type. Only JPEG, PNG, and PDF files are allowed.'), false);
  }
};

const upload = multer({ 
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB limit
  },
  fileFilter: fileFilter
});

// Define upload fields based on appointment type
const uploadFields = upload.fields([
  { name: 'idCopy', maxCount: 1 },
  { name: 'proofOfAddress', maxCount: 1 },
  { name: 'eyeTest', maxCount: 1 },
  { name: 'learnersPermit', maxCount: 1 },
  { name: 'idPhotos', maxCount: 2 }
]);

// Routes
router.post('/', uploadFields, createAppointment);
router.get('/', getAppointments);
router.get('/check-availability', checkAvailability);
router.get('/:id', getAppointmentById);
router.patch('/:id/status', updateAppointmentStatus);
router.delete('/:id', deleteAppointment);

module.exports = router;

// ===================================================
// server/controllers/appointmentController.js
// ===================================================

const Appointment = require('../models/Appointment');

// Create new appointment
exports.createAppointment = async (req, res) => {
  try {
    const appointmentData = JSON.parse(req.body.appointmentData);
    
    // Add file paths to appointment data
    const documents = {
      idCopy: req.files['idCopy'] ? req.files['idCopy'][0].path : null,
      proofOfAddress: req.files['proofOfAddress'] ? req.files['proofOfAddress'][0].path : null,
      eyeTest: req.files['eyeTest'] ? req.files['eyeTest'][0].path : null,
    };

    // Add driver's test specific documents
    if (appointmentData.appointmentType === 'drivers_test') {
      documents.learnersPermit = req.files['learnersPermit'] ? req.files['learnersPermit'][0].path : null;
      documents.idPhotos = req.files['idPhotos'] ? req.files['idPhotos'].map(file => file.path) : [];
    }

    // Create appointment
    const appointment = new Appointment({
      ...appointmentData,
      documents
    });

    await appointment.save();

    res.status(201).json({
      success: true,
      message: 'Appointment created successfully',
      data: {
        bookingReference: appointment.bookingReference,
        appointmentType: appointment.appointmentType,
        preferredDate: appointment.preferredDate,
        preferredTime: appointment.preferredTime
      }
    });
  } catch (error) {
    console.error('Error creating appointment:', error);
    res.status(400).json({
      success: false,
      message: 'Failed to create appointment',
      error: error.message
    });
  }
};

// Get all appointments (with filters)
exports.getAppointments = async (req, res) => {
  try {
    const { status, appointmentType, date } = req.query;
    const filter = {};

    if (status) filter.status = status;
    if (appointmentType) filter.appointmentType = appointmentType;
    if (date) {
      const startDate = new Date(date);
      const endDate = new Date(date);
      endDate.setDate(endDate.getDate() + 1);
      filter.preferredDate = { $gte: startDate, $lt: endDate };
    }

    const appointments = await Appointment.find(filter)
      .sort({ createdAt: -1 })
      .select('-documents'); // Exclude document paths for security

    res.json({
      success: true,
      count: appointments.length,
      data: appointments
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch appointments',
      error: error.message
    });
  }
};

// Get single appointment by ID or booking reference
exports.getAppointmentById = async (req, res) => {
  try {
    const appointment = await Appointment.findOne({
      $or: [
        { _id: req.params.id },
        { bookingReference: req.params.id }
      ]
    });

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: 'Appointment not found'
      });
    }

    res.json({
      success: true,
      data: appointment
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch appointment',
      error: error.message
    });
  }
};

// Update appointment status
exports.updateAppointmentStatus = async (req, res) => {
  try {
    const { status, adminNotes, cancellationReason } = req.body;

    const appointment = await Appointment.findById(req.params.id);

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: 'Appointment not found'
      });
    }

    appointment.status = status || appointment.status;
    if (adminNotes) appointment.adminNotes = adminNotes;
    if (cancellationReason) appointment.cancellationReason = cancellationReason;

    await appointment.save();

    res.json({
      success: true,
      message: 'Appointment updated successfully',
      data: appointment
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to update appointment',
      error: error.message
    });
  }
};

// Delete appointment
exports.deleteAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findByIdAndDelete(req.params.id);

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: 'Appointment not found'
      });
    }

    res.json({
      success: true,
      message: 'Appointment deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to delete appointment',
      error: error.message
    });
  }
};

// Check availability for a specific date and time
exports.checkAvailability = async (req, res) => {
  try {
    const { date, time, appointmentType } = req.query;

    if (!date || !time) {
      return res.status(400).json({
        success: false,
        message: 'Date and time are required'
      });
    }

    const appointmentDate = new Date(date);
    
    // Count appointments for the specific date, time, and type
    const count = await Appointment.countDocuments({
      preferredDate: {
        $gte: new Date(appointmentDate.setHours(0, 0, 0, 0)),
        $lt: new Date(appointmentDate.setHours(23, 59, 59, 999))
      },
      preferredTime: time,
      appointmentType: appointmentType,
      status: { $nin: ['cancelled'] }
    });

    // Set capacity limits (adjust as needed)
    const maxCapacity = 10; // Maximum appointments per slot
    const available = count < maxCapacity;

    res.json({
      success: true,
      available,
      currentBookings: count,
      maxCapacity
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to check availability',
      error: error.message
    });
  }
};