const express = require('express');
const router = express.Router();
const reportController = require('../controllers/ReportController');
const billingController = require('../controllers/BillingController');
const staffMiddleware = require('../middleware/Staff/StaffMiddleware');

// API health check
router.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString()
  });
});

// Example route
router.get('/api/test', (req, res) => {
  res.json({
    message: 'API is working!'
  });
});

// Admin dashboard preview (UI only)
router.get('/admin/dashboard', (req, res) => {
  res.render('Admin/Admin-dashboard', {
    pageTitle: 'MotoParts Admin Dashboard'
  });
});

// Admin users page
router.get('/admin/users', (req, res) => {
  res.render('Admin/Users', {
    pageTitle: 'MotoParts Users Management'
  });
});

// Admin parts page
router.get('/admin/parts', (req, res) => {
  res.render('Admin/Parts', {
    pageTitle: 'MotoParts Parts Management'
  });
});

// Admin motorcycles page
router.get('/admin/motorcycles', (req, res) => {
  res.render('Admin/Motorcycles', {
    pageTitle: 'MotoParts Motorcycles Management'
  });
});

// Admin pages from All folder
router.get('/admin/repairs', (req, res) => {
  res.render('All/Repairs', {
    pageTitle: 'MotoParts Repairs',
    sidebarType: 'admin'
  });
});

router.get('/admin/customers', (req, res) => {
  res.render('All/Customers', {
    pageTitle: 'MotoParts Customers',
    sidebarType: 'admin'
  });
});

router.get('/admin/applications', (req, res) => {
  res.render('All/Applications', {
    pageTitle: 'MotoParts Applications',
    sidebarType: 'admin'
  });
});

router.get('/admin/billing', (req, res) => {
  res.render('All/Billing', {
    pageTitle: 'MotoParts Billing',
    sidebarType: 'admin'
  });
});

router.get('/admin/report', (req, res) => {
  res.render('All/Report', {
    pageTitle: 'MotoParts Report',
    sidebarType: 'admin'
  });
});

router.get('/admin/archive', (req, res) => {
  res.render('All/Archive', {
    pageTitle: 'MotoParts Archive',
    sidebarType: 'admin'
  });
});

// Report API routes
router.get('/api/reports/statistics', reportController.getReportStatistics);
router.get('/api/reports/revenue', reportController.getRevenueData);
router.get('/api/reports/top-motorcycles', reportController.getTopMotorcycles);
router.get('/api/reports/top-staff', reportController.getTopStaff);

// Billing API routes
router.get('/api/billing/statistics', billingController.getBillingStatistics);
router.get('/api/billing/list', billingController.getBillingList);

// Staff routes - Staff can only access views/All folder files
// All staff routes are protected by staffMiddleware
router.get('/staff/dashboard', staffMiddleware, (req, res) => {
  res.render('Staff/Staff-dashboard', {
    pageTitle: 'MotoParts Staff Dashboard'
  });
});

router.get('/staff/repairs', staffMiddleware, (req, res) => {
  res.render('All/Repairs', {
    pageTitle: 'MotoParts Repairs',
    sidebarType: 'staff'
  });
});

router.get('/staff/customers', staffMiddleware, (req, res) => {
  res.render('All/Customers', {
    pageTitle: 'MotoParts Customers',
    sidebarType: 'staff'
  });
});

router.get('/staff/applications', staffMiddleware, (req, res) => {
  res.render('All/Applications', {
    pageTitle: 'MotoParts Applications',
    sidebarType: 'staff'
  });
});

router.get('/staff/billing', staffMiddleware, (req, res) => {
  res.render('All/Billing', {
    pageTitle: 'MotoParts Billing',
    sidebarType: 'staff'
  });
});

router.get('/staff/report', staffMiddleware, (req, res) => {
  res.render('All/Report', {
    pageTitle: 'MotoParts Report',
    sidebarType: 'staff'
  });
});

router.get('/staff/archive', staffMiddleware, (req, res) => {
  res.render('All/Archive', {
    pageTitle: 'MotoParts Archive',
    sidebarType: 'staff'
  });
});

module.exports = router;

