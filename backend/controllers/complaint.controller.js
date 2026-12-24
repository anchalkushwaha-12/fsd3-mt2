const mongoose = require('mongoose');
const Complaint = require('../models/Complaint');

const ALLOWED_UPDATE_FIELDS = [
  'studentName',
  'rollNumber',
  'email',
  'category',
  'location',
  'description',
  'status',
];

const handleValidationOrCastError = (error, res) => {
  if (error.name === 'ValidationError') {
    const messages = Object.values(error.errors).map((err) => err.message);
    return res.status(400).json({ message: messages.join(', '), errors: messages });
  }
  if (error.name === 'CastError') {
    return res.status(400).json({ message: 'Invalid complaint ID format' });
  }
  return res.status(500).json({ message: 'Server error', error: error.message });
};

/**
 * POST /api/complaints
 * Submit a new complaint (initial status is always Pending).
 */
const createComplaint = async (req, res) => {
  try {
    const { studentName, rollNumber, email, category, location, description } = req.body;

    const complaint = await Complaint.create({
      studentName,
      rollNumber,
      email,
      category,
      location,
      description,
      status: 'Pending',
    });

    return res.status(201).json(complaint);
  } catch (error) {
    return handleValidationOrCastError(error, res);
  }
};

/**
 * GET /api/complaints
 * Retrieve all complaints with optional rollNumber, category, and status filters.
 */
const getAllComplaints = async (req, res) => {
  try {
    const { rollNumber, category, status } = req.query;
    const filter = {};

    if (rollNumber && rollNumber.trim()) {
      const escaped = rollNumber.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      filter.rollNumber = { $regex: escaped, $options: 'i' };
    }
    if (category && category !== 'All') {
      filter.category = category;
    }
    if (status && status !== 'All') {
      filter.status = status;
    }

    const complaints = await Complaint.find(filter).sort({ createdAt: -1 });
    return res.status(200).json(complaints);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch complaints', error: error.message });
  }
};

/**
 * GET /api/complaints/:id
 * Retrieve a single complaint by ID.
 */
const getComplaintById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid complaint ID' });
    }

    const complaint = await Complaint.findById(id);
    if (!complaint) {
      return res.status(404).json({ message: 'Complaint not found' });
    }

    return res.status(200).json(complaint);
  } catch (error) {
    return handleValidationOrCastError(error, res);
  }
};

/**
 * PUT /api/complaints/:id
 * Update complaint details and/or status.
 */
const updateComplaint = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid complaint ID' });
    }

    const updates = {};
    for (const field of ALLOWED_UPDATE_FIELDS) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ message: 'No valid fields provided for update' });
    }

    const complaint = await Complaint.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });

    if (!complaint) {
      return res.status(404).json({ message: 'Complaint not found' });
    }

    return res.status(200).json(complaint);
  } catch (error) {
    return handleValidationOrCastError(error, res);
  }
};

/**
 * DELETE /api/complaints/:id
 * Delete a complaint by ID.
 */
const deleteComplaint = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid complaint ID' });
    }

    const complaint = await Complaint.findByIdAndDelete(id);
    if (!complaint) {
      return res.status(404).json({ message: 'Complaint not found' });
    }

    return res.status(200).json({ message: 'Complaint deleted successfully', id: complaint._id });
  } catch (error) {
    return handleValidationOrCastError(error, res);
  }
};

module.exports = {
  createComplaint,
  getAllComplaints,
  getComplaintById,
  updateComplaint,
  deleteComplaint,
};
