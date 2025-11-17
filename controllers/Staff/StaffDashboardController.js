/**
 * Staff Dashboard Controller
 * Handles staff dashboard related operations
 */
const { User } = require('../../models');

/**
 * Get staff dashboard data
 */
const getStaffDashboard = async (req, res) => {
  try {
    const user = req.user;
    
    // You can add dashboard statistics here later
    const dashboardData = {
      user: {
        name: user.name,
        username: user.username,
        role: user.role
      }
    };

    res.json(dashboardData);
  } catch (error) {
    console.error('Error in getStaffDashboard:', error);
    res.status(500).json({ error: 'Failed to fetch dashboard data' });
  }
};

module.exports = {
  getStaffDashboard
};

