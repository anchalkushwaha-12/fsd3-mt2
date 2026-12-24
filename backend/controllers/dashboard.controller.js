const Complaint = require('../models/Complaint');

/**
 * GET /api/dashboard
 * Return total, pending, in-progress, and resolved complaint counts.
 */
const getDashboardStats = async (_req, res) => {
  try {
    const [totalComplaints, pendingComplaints, inProgressComplaints, resolvedComplaints] =
      await Promise.all([
        Complaint.countDocuments(),
        Complaint.countDocuments({ status: 'Pending' }),
        Complaint.countDocuments({ status: 'In Progress' }),
        Complaint.countDocuments({ status: 'Resolved' }),
      ]);

    return res.status(200).json({
      totalComplaints,
      pendingComplaints,
      inProgressComplaints,
      resolvedComplaints,
    });
  } catch (error) {
    return res.status(500).json({
      message: 'Failed to fetch dashboard statistics',
      error: error.message,
    });
  }
};

module.exports = {
  getDashboardStats,
};
