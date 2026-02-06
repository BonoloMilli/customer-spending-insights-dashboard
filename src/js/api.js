// Mock API Data - Customer Spending Insights Dashboard
// Implements the API specification: https://api-spec.md
// All endpoints return Promises to simulate async API calls

// Customer Profile Data
export const customerProfile = {
  customerId: "12345",
  name: "Tlotliso Mpeoa",
  email: "tlotliso@example.com",
  joinDate: "2023-01-15",
  accountType: "premium",
  totalSpent: 15420.50,
  currency: "ZAR"
};

// Categories Data
export const categories = [
  {
    name: "Groceries",
    color: "#FF6B6B",
    icon: "shopping-cart"
  },
  {
    name: "Entertainment",
    color: "#4ECDC4",
    icon: "film"
  },
  {
    name: "Transportation",
    color: "#45B7D1",
    icon: "car"
  },
  {
    name: "Dining",
    color: "#F7DC6F",
    icon: "utensils"
  },
  {
    name: "Shopping",
    color: "#BB8FCE",
    icon: "shopping-bag"
  },
  {
    name: "Utilities",
    color: "#85C1E9",
    icon: "zap"
  }
];

// Spending Summary Data
export const spendingSummary = {
  "7d": {
    period: "7d",
    totalSpent: 1250.45,
    transactionCount: 12,
    averageTransaction: 104.20,
    topCategory: "Groceries",
    comparedToPrevious: {
      spentChange: 5.3,
      transactionChange: 2.1
    }
  },
  "30d": {
    period: "30d",
    totalSpent: 4250.75,
    transactionCount: 47,
    averageTransaction: 90.44,
    topCategory: "Groceries",
    comparedToPrevious: {
      spentChange: 12.5,
      transactionChange: -3.2
    }
  },
  "90d": {
    period: "90d",
    totalSpent: 12450.30,
    transactionCount: 142,
    averageTransaction: 87.75,
    topCategory: "Groceries",
    comparedToPrevious: {
      spentChange: 8.2,
      transactionChange: 1.5
    }
  },
  "1y": {
    period: "1y",
    totalSpent: 49200.60,
    transactionCount: 580,
    averageTransaction: 84.83,
    topCategory: "Groceries",
    comparedToPrevious: {
      spentChange: 15.3,
      transactionChange: 5.2
    }
  }
};

// Spending by Category Data
export const spendingByCategory = {
  dateRange: {
    startDate: "2026-01-05",
    endDate: "2026-02-05"
  },
  totalAmount: 4250.75,
  categories: [
    {
      name: "Groceries",
      amount: 1250.30,
      percentage: 29.4,
      transactionCount: 15,
      color: "#FF6B6B",
      icon: "shopping-cart"
    },
    {
      name: "Entertainment",
      amount: 890.20,
      percentage: 20.9,
      transactionCount: 8,
      color: "#4ECDC4",
      icon: "film"
    },
    {
      name: "Transportation",
      amount: 680.45,
      percentage: 16.0,
      transactionCount: 12,
      color: "#45B7D1",
      icon: "car"
    },
    {
      name: "Dining",
      amount: 520.30,
      percentage: 12.2,
      transactionCount: 9,
      color: "#F7DC6F",
      icon: "utensils"
    },
    {
      name: "Shopping",
      amount: 450.80,
      percentage: 10.6,
      transactionCount: 6,
      color: "#BB8FCE",
      icon: "shopping-bag"
    },
    {
      name: "Utilities",
      amount: 458.70,
      percentage: 10.8,
      transactionCount: 3,
      color: "#85C1E9",
      icon: "zap"
    }
  ]
};

// Monthly Spending Trends Data
export const monthlyTrends = [
  {
    month: "2025-09",
    totalSpent: 3890.25,
    transactionCount: 42,
    averageTransaction: 92.62
  },
  {
    month: "2025-10",
    totalSpent: 4150.80,
    transactionCount: 38,
    averageTransaction: 109.23
  },
  {
    month: "2025-11",
    totalSpent: 3750.60,
    transactionCount: 45,
    averageTransaction: 83.35
  },
  {
    month: "2025-12",
    totalSpent: 4200.45,
    transactionCount: 39,
    averageTransaction: 107.70
  },
  {
    month: "2026-01",
    totalSpent: 3980.30,
    transactionCount: 44,
    averageTransaction: 90.46
  },
  {
    month: "2026-02",
    totalSpent: 4250.75,
    transactionCount: 47,
    averageTransaction: 90.44
  }
];

// Transactions Data
export const transactions = [
  {
    id: "txn_123456",
    date: "2026-02-05T14:30:00Z",
    merchant: "Pick n Pay",
    category: "Groceries",
    amount: 245.80,
    description: "Weekly groceries",
    paymentMethod: "Credit Card",
    icon: "shopping-cart",
    categoryColor: "#FF6B6B"
  },
  {
    id: "txn_123457",
    date: "2026-02-05T10:15:00Z",
    merchant: "Netflix",
    category: "Entertainment",
    amount: 199.00,
    description: "Monthly subscription",
    paymentMethod: "Debit Order",
    icon: "film",
    categoryColor: "#4ECDC4"
  },
  {
    id: "txn_123458",
    date: "2026-02-04T16:45:00Z",
    merchant: "Uber",
    category: "Transportation",
    amount: 125.50,
    description: "Ride to work",
    paymentMethod: "Credit Card",
    icon: "car",
    categoryColor: "#45B7D1"
  },
  {
    id: "txn_123459",
    date: "2026-02-04T12:20:00Z",
    merchant: "Mugg & Bean",
    category: "Dining",
    amount: 85.00,
    description: "Lunch with colleagues",
    paymentMethod: "Credit Card",
    icon: "utensils",
    categoryColor: "#F7DC6F"
  },
  {
    id: "txn_123460",
    date: "2026-02-03T18:10:00Z",
    merchant: "Takealot",
    category: "Shopping",
    amount: 450.00,
    description: "Online purchase",
    paymentMethod: "Debit Card",
    icon: "shopping-bag",
    categoryColor: "#BB8FCE"
  },
  {
    id: "txn_123461",
    date: "2026-02-03T09:30:00Z",
    merchant: "Eskom",
    category: "Utilities",
    amount: 658.00,
    description: "Electricity bill",
    paymentMethod: "Debit Order",
    icon: "zap",
    categoryColor: "#85C1E9"
  },
  {
    id: "txn_123462",
    date: "2026-02-02T15:45:00Z",
    merchant: "Shell Petrol",
    category: "Transportation",
    amount: 500.00,
    description: "Fuel",
    paymentMethod: "Credit Card",
    icon: "car",
    categoryColor: "#45B7D1"
  },
  {
    id: "txn_123463",
    date: "2026-02-02T11:00:00Z",
    merchant: "Checkers",
    category: "Groceries",
    amount: 320.45,
    description: "Grocery shopping",
    paymentMethod: "Credit Card",
    icon: "shopping-cart",
    categoryColor: "#FF6B6B"
  },
  {
    id: "txn_123464",
    date: "2026-02-01T19:20:00Z",
    merchant: "Ster Kinekor",
    category: "Entertainment",
    amount: 150.00,
    description: "Movie tickets",
    paymentMethod: "Credit Card",
    icon: "film",
    categoryColor: "#4ECDC4"
  },
  {
    id: "txn_123465",
    date: "2026-02-01T13:30:00Z",
    merchant: "Olive & Oil",
    category: "Dining",
    amount: 435.50,
    description: "Dinner",
    paymentMethod: "Credit Card",
    icon: "utensils",
    categoryColor: "#F7DC6F"
  }
];

// Spending Goals Data
export const spendingGoals = [
  {
    id: "goal_001",
    category: "Entertainment",
    monthlyBudget: 1000.00,
    currentSpent: 650.30,
    percentageUsed: 65.03,
    daysRemaining: 23,
    status: "on_track"
  },
  {
    id: "goal_002",
    category: "Groceries",
    monthlyBudget: 1500.00,
    currentSpent: 1450.80,
    percentageUsed: 96.72,
    daysRemaining: 23,
    status: "warning"
  },
  {
    id: "goal_003",
    category: "Transportation",
    monthlyBudget: 800.00,
    currentSpent: 625.50,
    percentageUsed: 78.19,
    daysRemaining: 23,
    status: "on_track"
  },
  {
    id: "goal_004",
    category: "Dining",
    monthlyBudget: 600.00,
    currentSpent: 520.50,
    percentageUsed: 86.75,
    daysRemaining: 23,
    status: "warning"
  }
];

// API Mock Functions
export const api = {
  getCustomerProfile: async () => {
    return new Promise(resolve => {
      setTimeout(() => resolve(customerProfile), 300);
    });
  },

  getSpendingSummary: async (period = '30d') => {
    return new Promise(resolve => {
      setTimeout(() => resolve(spendingSummary[period]), 300);
    });
  },

  getSpendingByCategory: async (period = '30d') => {
    return new Promise(resolve => {
      setTimeout(() => resolve(spendingByCategory), 300);
    });
  },

  getMonthlyTrends: async (months = 6) => {
    return new Promise(resolve => {
      setTimeout(() => resolve(monthlyTrends.slice(-months)), 300);
    });
  },

  getTransactions: async (limit = 20, offset = 0, category = null, sortBy = 'date_desc') => {
    return new Promise(resolve => {
      let filtered = [...transactions];
      
      if (category) {
        filtered = filtered.filter(t => t.category === category);
      }

      if (sortBy === 'amount_desc') {
        filtered.sort((a, b) => b.amount - a.amount);
      } else if (sortBy === 'amount_asc') {
        filtered.sort((a, b) => a.amount - b.amount);
      } else if (sortBy === 'date_asc') {
        filtered.sort((a, b) => new Date(a.date) - new Date(b.date));
      } else {
        filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
      }

      const paginated = filtered.slice(offset, offset + limit);
      
      setTimeout(() => resolve({
        transactions: paginated,
        pagination: {
          total: filtered.length,
          limit,
          offset,
          hasMore: offset + limit < filtered.length
        }
      }), 300);
    });
  },

  getSpendingGoals: async () => {
    return new Promise(resolve => {
      setTimeout(() => resolve({ goals: spendingGoals }), 300);
    });
  },

  getFilters: async () => {
    return new Promise(resolve => {
      setTimeout(() => resolve({
        categories,
        dateRangePresets: [
          { label: "Last 7 days", value: "7d" },
          { label: "Last 30 days", value: "30d" },
          { label: "Last 90 days", value: "90d" },
          { label: "Last year", value: "1y" }
        ]
      }), 300);
    });
  }
};
