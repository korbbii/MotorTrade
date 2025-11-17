// Report Controller - Handles report data fetching
// Note: This is a mock implementation. Replace with actual database queries when database is set up.

exports.getReportStatistics = async (req, res) => {
  try {
    // Mock data - Replace with actual database queries
    const statistics = {
      cashCount: 145,
      installmentCount: 89,
      totalTransactions: 234,
      topMotorcycle: {
        name: 'Yamaha R15 V4',
        sales: 45,
        revenue: 8545500
      },
      topRating: {
        paymentType: 'Cash',
        rating: 4.8,
        count: 120
      },
      topStaff: {
        name: 'John Smith',
        sales: 78,
        revenue: 14820000
      }
    };

    res.json({
      success: true,
      data: statistics
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching report statistics',
      error: error.message
    });
  }
};

exports.getRevenueData = async (req, res) => {
  try {
    const { period, comparison } = req.query;
    
    // Mock data based on period
    let revenueData = {};
    
    if (period === 'day') {
      // Day to day comparison
      revenueData = {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        current: [45000, 52000, 48000, 61000, 55000, 68000, 72000],
        previous: comparison === 'true' ? [42000, 49000, 45000, 58000, 52000, 65000, 70000] : null
      };
    } else if (period === 'week') {
      // Week to week comparison
      revenueData = {
        labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
        current: [385000, 420000, 395000, 450000],
        previous: comparison === 'true' ? [360000, 390000, 370000, 420000] : null
      };
    } else if (period === 'month') {
      // Month to month comparison
      revenueData = {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        current: [1650000, 1820000, 1750000, 1900000, 2050000, 1980000, 2100000, 2250000, 2180000, 2350000, 2280000, 2450000],
        previous: comparison === 'true' ? [1500000, 1650000, 1600000, 1750000, 1850000, 1800000, 1950000, 2050000, 2000000, 2150000, 2100000, 2250000] : null
      };
    } else if (period === 'year') {
      // Year to year comparison
      revenueData = {
        labels: ['2020', '2021', '2022', '2023', '2024'],
        current: [18000000, 19500000, 21000000, 22800000, 24500000],
        previous: comparison === 'true' ? [16500000, 18000000, 19500000, 21000000, 22800000] : null
      };
    } else {
      // Default: monthly data
      revenueData = {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        current: [1650000, 1820000, 1750000, 1900000, 2050000, 1980000, 2100000, 2250000, 2180000, 2350000, 2280000, 2450000],
        previous: null
      };
    }

    res.json({
      success: true,
      data: revenueData
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching revenue data',
      error: error.message
    });
  }
};

exports.getTopMotorcycles = async (req, res) => {
  try {
    // Mock data - Replace with actual database queries
    const topMotorcycles = [
      { name: 'Yamaha R15 V4', sales: 45, revenue: 8545500 },
      { name: 'Honda CBR150R', sales: 38, revenue: 5696200 },
      { name: 'Kawasaki Ninja 400', sales: 32, revenue: 9276800 },
      { name: 'Suzuki GSX-R150', sales: 28, revenue: 4477200 },
      { name: 'KTM RC 200', sales: 25, revenue: 4497500 }
    ];

    res.json({
      success: true,
      data: topMotorcycles
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching top motorcycles',
      error: error.message
    });
  }
};

exports.getTopStaff = async (req, res) => {
  try {
    // Mock data - Replace with actual database queries
    const topStaff = [
      { name: 'John Smith', sales: 78, revenue: 14820000 },
      { name: 'Sarah Johnson', sales: 65, revenue: 12350000 },
      { name: 'Michael Chen', sales: 58, revenue: 11020000 },
      { name: 'Emily Davis', sales: 52, revenue: 9880000 },
      { name: 'David Wilson', sales: 45, revenue: 8550000 }
    ];

    res.json({
      success: true,
      data: topStaff
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching top staff',
      error: error.message
    });
  }
};

