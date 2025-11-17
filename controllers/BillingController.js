// Billing Controller - Handles billing data fetching
// Note: This is a mock implementation. Replace with actual database queries when database is set up.

exports.getBillingStatistics = async (req, res) => {
  try {
    const { period = 'month' } = req.query;
    
    // Mock data based on period - Replace with actual database queries
    // In a real implementation, you would filter by the date range based on period
    let statistics = {};
    
    switch (period) {
      case 'day':
        statistics = {
          totalReceived: 85000.00,
          receivableAmount: 15000.00,
          installmentCount: 3,
          cashCount: 12
        };
        break;
      case 'week':
        statistics = {
          totalReceived: 520000.00,
          receivableAmount: 95000.00,
          installmentCount: 15,
          cashCount: 38
        };
        break;
      case 'month':
        statistics = {
          totalReceived: 2450000.00,
          receivableAmount: 450000.00,
          installmentCount: 89,
          cashCount: 145
        };
        break;
      case 'year':
        statistics = {
          totalReceived: 28500000.00,
          receivableAmount: 5200000.00,
          installmentCount: 1089,
          cashCount: 1785
        };
        break;
      default:
        statistics = {
          totalReceived: 2450000.00,
          receivableAmount: 450000.00,
          installmentCount: 89,
          cashCount: 145
        };
    }

    res.json({
      success: true,
      data: statistics
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching billing statistics',
      error: error.message
    });
  }
};

exports.getBillingList = async (req, res) => {
  try {
    const { page = 1, limit = 10, search = '', paymentType = '', dateFrom = '', dateTo = '' } = req.query;
    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);

    // Mock data - Replace with actual database queries
    let mockBillingData = [
      {
        id: 1,
        name: 'Juan Dela Cruz',
        serviceMotorParts: 'Yamaha R15 V4',
        type: 'motor',
        staffName: 'John Smith',
        paymentType: 'cash',
        amount: 189900.00,
        date: '2024-12-15'
      },
      {
        id: 2,
        name: 'Maria Santos',
        serviceMotorParts: 'Engine Repair Service',
        type: 'service',
        staffName: 'Sarah Johnson',
        paymentType: 'installment',
        amount: 15000.00,
        months: 12,
        date: '2024-12-14'
      },
      {
        id: 3,
        name: 'Carlos Reyes',
        serviceMotorParts: 'Brake Pads Set',
        type: 'parts',
        staffName: 'Michael Chen',
        paymentType: 'cash',
        amount: 3500.00,
        date: '2024-12-13'
      },
      {
        id: 4,
        name: 'Ana Garcia',
        serviceMotorParts: 'Honda CBR150R',
        type: 'motor',
        staffName: 'Emily Davis',
        paymentType: 'installment',
        amount: 149900.00,
        months: 24,
        date: '2024-12-12'
      },
      {
        id: 5,
        name: 'Roberto Martinez',
        serviceMotorParts: 'Oil Change Service',
        type: 'service',
        staffName: 'David Wilson',
        paymentType: 'cash',
        amount: 800.00,
        date: '2024-12-11'
      },
      {
        id: 6,
        name: 'Luis Fernandez',
        serviceMotorParts: 'Kawasaki Ninja 400',
        type: 'motor',
        staffName: 'John Smith',
        paymentType: 'installment',
        amount: 289900.00,
        months: 36,
        date: '2024-12-10'
      },
      {
        id: 7,
        name: 'Carmen Lopez',
        serviceMotorParts: 'Chain Replacement',
        type: 'service',
        staffName: 'Sarah Johnson',
        paymentType: 'cash',
        amount: 2500.00,
        date: '2024-12-09'
      },
      {
        id: 8,
        name: 'Pedro Rodriguez',
        serviceMotorParts: 'Suzuki GSX-R150',
        type: 'motor',
        staffName: 'Michael Chen',
        paymentType: 'cash',
        amount: 159900.00,
        date: '2024-12-08'
      },
      {
        id: 9,
        name: 'Isabel Torres',
        serviceMotorParts: 'Tire Replacement',
        type: 'service',
        staffName: 'Emily Davis',
        paymentType: 'cash',
        amount: 4500.00,
        date: '2024-12-07'
      },
      {
        id: 10,
        name: 'Fernando Cruz',
        serviceMotorParts: 'KTM RC 200',
        type: 'motor',
        staffName: 'David Wilson',
        paymentType: 'installment',
        amount: 179900.00,
        months: 18,
        date: '2024-12-06'
      },
      {
        id: 11,
        name: 'Rosa Mendoza',
        serviceMotorParts: 'Battery Replacement',
        type: 'service',
        staffName: 'John Smith',
        paymentType: 'cash',
        amount: 3200.00,
        date: '2024-12-05'
      },
      {
        id: 12,
        name: 'Miguel Alvarez',
        serviceMotorParts: 'Yamaha MT-15',
        type: 'motor',
        staffName: 'Sarah Johnson',
        paymentType: 'installment',
        amount: 199900.00,
        months: 12,
        date: '2024-12-04'
      },
      {
        id: 13,
        name: 'Elena Ramos',
        serviceMotorParts: 'Spark Plug Replacement',
        type: 'service',
        staffName: 'Michael Chen',
        paymentType: 'cash',
        amount: 1200.00,
        date: '2024-12-03'
      },
      {
        id: 14,
        name: 'Jose Villanueva',
        serviceMotorParts: 'Honda CB150R',
        type: 'motor',
        staffName: 'Emily Davis',
        paymentType: 'cash',
        amount: 139900.00,
        date: '2024-12-02'
      },
      {
        id: 15,
        name: 'Patricia Morales',
        serviceMotorParts: 'Air Filter Replacement',
        type: 'service',
        staffName: 'David Wilson',
        paymentType: 'cash',
        amount: 950.00,
        date: '2024-12-01'
      }
    ];

    // Apply filters
    let filteredData = [...mockBillingData];

    // Search filter
    if (search) {
      const searchLower = search.toLowerCase();
      filteredData = filteredData.filter(item => 
        item.name.toLowerCase().includes(searchLower) ||
        item.serviceMotorParts.toLowerCase().includes(searchLower) ||
        item.staffName.toLowerCase().includes(searchLower)
      );
    }

    // Payment type filter
    if (paymentType) {
      filteredData = filteredData.filter(item => item.paymentType === paymentType);
    }

    // Date range filter
    if (dateFrom) {
      filteredData = filteredData.filter(item => item.date >= dateFrom);
    }
    if (dateTo) {
      filteredData = filteredData.filter(item => item.date <= dateTo);
    }

    // Calculate pagination
    const total = filteredData.length;
    const startIndex = (pageNum - 1) * limitNum;
    const endIndex = startIndex + limitNum;
    const paginatedData = filteredData.slice(startIndex, endIndex);

    res.json({
      success: true,
      data: {
        items: paginatedData,
        total: total,
        page: pageNum,
        limit: limitNum,
        totalPages: Math.ceil(total / limitNum)
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching billing list',
      error: error.message
    });
  }
};

