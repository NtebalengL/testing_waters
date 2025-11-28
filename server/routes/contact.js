// server/routes/contact.js
const express = require('express');
const router = express.Router();
const {
  createContact,
  getContacts,
  getContactById,
  updateContactStatus,
  deleteContact
} = require('../controllers/contactController');

router.post('/', createContact);
router.get('/', getContacts);
router.get('/:id', getContactById);
router.patch('/:id', updateContactStatus);
router.delete('/:id', deleteContact);

module.exports = router;

// ===================================================
// server/controllers/contactController.js
// ===================================================

const Contact = require('../models/contact'); 

// Create new contact message
exports.createContact = async (req, res) => {
  try {
    const { name, email, phoneNumber, subject, message, inquiryType } = req.body;

    // Validate required fields
    if (!name || !email || !phoneNumber || !subject || !message) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required'
      });
    }

    const contact = new Contact({
      name,
      email,
      phoneNumber,
      subject,
      message,
      inquiryType: inquiryType || 'general'
    });

    await contact.save();

    // Here you could send an email notification to admin
    // and a confirmation email to the user

    res.status(201).json({
      success: true,
      message: 'Your message has been sent successfully. We will get back to you soon.',
      data: {
        id: contact._id,
        createdAt: contact.createdAt
      }
    });
  } catch (error) {
    console.error('Error creating contact:', error);
    res.status(400).json({
      success: false,
      message: 'Failed to send message',
      error: error.message
    });
  }
};

// Get all contact messages (with filters)
exports.getContacts = async (req, res) => {
  try {
    const { status, inquiryType } = req.query;
    const filter = {};

    if (status) filter.status = status;
    if (inquiryType) filter.inquiryType = inquiryType;

    const contacts = await Contact.find(filter)
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: contacts.length,
      data: contacts
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch contacts',
      error: error.message
    });
  }
};

// Get single contact by ID
exports.getContactById = async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'Contact message not found'
      });
    }

    res.json({
      success: true,
      data: contact
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch contact',
      error: error.message
    });
  }
};

// Update contact status and add response
exports.updateContactStatus = async (req, res) => {
  try {
    const { status, response } = req.body;

    const contact = await Contact.findById(req.params.id);

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'Contact message not found'
      });
    }

    if (status) contact.status = status;
    if (response) {
      contact.response = response;
      contact.respondedAt = new Date();
    }

    await contact.save();

    res.json({
      success: true,
      message: 'Contact updated successfully',
      data: contact
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to update contact',
      error: error.message
    });
  }
};

// Delete contact
exports.deleteContact = async (req, res) => {
  try {
    const contact = await Contact.findByIdAndDelete(req.params.id);

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'Contact message not found'
      });
    }

    res.json({
      success: true,
      message: 'Contact deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to delete contact',
      error: error.message
    });
  }
};