const express = require('express');
const Complaint = require('../models/Complaint');
const sendEmail = require('../utils/sendEmail');

const router = express.Router();

// POST /api/complaints → store complaint
router.post('/complaints', async (req, res) => {
  try {
    const { name, email, type, description, location, image, status } = req.body;

    if (!name || !email || !type || !description) {
      return res.status(400).json({
        success: false,
        message: 'Name, email, type, and description are required.',
      });
    }

    const lastComplaint = await Complaint.findOne().sort({ createdAt: -1 });
    let newIdNum = 1001;
    if (lastComplaint && lastComplaint.complaintId && lastComplaint.complaintId.startsWith('CMP')) {
      const lastNum = parseInt(lastComplaint.complaintId.replace('CMP', ''), 10);
      if (!isNaN(lastNum)) {
        newIdNum = lastNum + 1;
      }
    }
    const generatedId = `CMP${newIdNum}`;

    const complaint = new Complaint({
      complaintId: generatedId,
      name,
      email,
      type,
      description,
      location: location || 'Not specified',
      image: image || '',
      status: status || 'Pending',
    });

    await complaint.save();

    // Send email notification with the generated ID
    try {
      await sendEmail({
        email: complaint.email,
        subject: 'Complaint Submitted Successfully - Smart City Portal',
        message: `Hello ${complaint.name},\n\nYour complaint regarding "${complaint.type}" has been submitted successfully.\n\nComplaint ID: ${complaint.complaintId}\n\nPlease use this ID to track your complaint status.\n\nThank you,\nSmart City Team`,
      });
    } catch (emailError) {
      console.error('Error sending submission email:', emailError);
      // We don't return error here because the complaint was saved successfully.
    }

    return res.status(201).json({
      success: true,
      message: 'Complaint saved successfully, email notification sent.',
      complaintId: complaint.complaintId,
      complaint,
    });
  } catch (error) {
    console.error('Error saving complaint:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to save complaint',
    });
  }
});

// GET /api/complaints → fetch all
router.get('/complaints', async (req, res) => {
  try {
    const complaints = await Complaint.find().sort({ createdAt: -1 });
    return res.status(200).json({
      success: true,
      complaints,
    });
  } catch (error) {
    console.error('Error fetching complaints:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch complaints',
    });
  }
});

// GET /api/complaints/:id → track complaint by ID
router.get('/complaints/:id', async (req, res) => {
  try {
    const { id } = req.params;
    let complaint;
    if (id.startsWith('CMP')) {
      complaint = await Complaint.findOne({ complaintId: id });
    } else {
      complaint = await Complaint.findById(id);
    }

    if (!complaint) {
      return res.status(404).json({
        success: false,
        message: 'Complaint not found',
      });
    }

    return res.status(200).json({
      success: true,
      complaint,
    });
  } catch (error) {
    console.error('Error fetching complaint by ID:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch complaint',
    });
  }
});

// PUT /api/complaints/:id → update complaint status (for admin)
router.put('/complaints/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({
        success: false,
        message: 'Status is required.',
      });
    }

    let complaint;
    if (id.startsWith('CMP')) {
      complaint = await Complaint.findOneAndUpdate({ complaintId: id }, { status }, { new: true });
    } else {
      complaint = await Complaint.findByIdAndUpdate(id, { status }, { new: true });
    }

    if (!complaint) {
      return res.status(404).json({
        success: false,
        message: 'Complaint not found',
      });
    }

    // Send email notification about status update
    try {
      if (complaint.email) {
        await sendEmail({
          email: complaint.email,
          subject: 'Complaint Status Update - Smart City Portal',
          message: `Hello ${complaint.name},\n\nYour complaint is now ${complaint.status}.\n\nComplaint ID: ${complaint.complaintId}\n\nThank you,\nSmart City Team`,
        });
      }
    } catch (emailError) {
      console.error('Error sending status update email:', emailError);
    }

    return res.status(200).json({
      success: true,
      message: 'Complaint status updated and notification sent',
      complaint,
    });
  } catch (error) {
    console.error('Error updating complaint:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to update complaint',
    });
  }
});

// Alias PATCH to the new PUT handler to ensure we don't break existing frontend calls if they aren't fully updated
router.patch('/complaints/:id', async (req, res) => {
  req.method = 'PUT';
  router.handle(req, res);
});

module.exports = router;
