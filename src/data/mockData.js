export const CATEGORIES = [
  { name: "Salary",        color: "#22c55e", icon: "💼", type: "income"  },
  { name: "Freelance",     color: "#10b981", icon: "💻", type: "income"  },
  { name: "Investments",   color: "#06b6d4", icon: "📈", type: "income"  },
  { name: "Rent",          color: "#f43f5e", icon: "🏠", type: "expense" },
  { name: "Food",          color: "#f97316", icon: "🍜", type: "expense" },
  { name: "Transport",     color: "#8b5cf6", icon: "🚗", type: "expense" },
  { name: "Shopping",      color: "#ec4899", icon: "🛍️", type: "expense" },
  { name: "Entertainment", color: "#a855f7", icon: "🎬", type: "expense" },
  { name: "Health",        color: "#ef4444", icon: "🏥", type: "expense" },
  { name: "Utilities",     color: "#f59e0b", icon: "⚡", type: "expense" },
  { name: "Education",     color: "#3b82f6", icon: "📚", type: "expense" },
  { name: "Other",         color: "#6b7280", icon: "📦", type: "expense" },
];

export const CAT_MAP = Object.fromEntries(CATEGORIES.map(c => [c.name, c]));

function daysAgo(n) {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString().slice(0, 10);
}

let _id = 1;
const id = () => String(_id++);

export const SEED_TRANSACTIONS = [
  // Income – recurring monthly salary
  { id: id(), desc: "Monthly Salary – TCS",       amount: 95000, type: "income",  category: "Salary",        date: daysAgo(2)  },
  { id: id(), desc: "Monthly Salary – TCS",       amount: 95000, type: "income",  category: "Salary",        date: daysAgo(32) },
  { id: id(), desc: "Monthly Salary – TCS",       amount: 90000, type: "income",  category: "Salary",        date: daysAgo(63) },
  { id: id(), desc: "Monthly Salary – TCS",       amount: 90000, type: "income",  category: "Salary",        date: daysAgo(94) },
  { id: id(), desc: "Monthly Salary – TCS",       amount: 88000, type: "income",  category: "Salary",        date: daysAgo(125) },
  { id: id(), desc: "Monthly Salary – TCS",       amount: 88000, type: "income",  category: "Salary",        date: daysAgo(156) },

  // Income – freelance
  { id: id(), desc: "Freelance – UI Design",      amount: 22000, type: "income",  category: "Freelance",     date: daysAgo(5)  },
  { id: id(), desc: "Freelance – Logo Project",   amount:  9500, type: "income",  category: "Freelance",     date: daysAgo(38) },
  { id: id(), desc: "Freelance – Dashboard Dev",  amount: 15000, type: "income",  category: "Freelance",     date: daysAgo(72) },
  { id: id(), desc: "Dividend Payout",            amount:  4800, type: "income",  category: "Investments",   date: daysAgo(12) },
  { id: id(), desc: "Mutual Fund Redemption",     amount: 12000, type: "income",  category: "Investments",   date: daysAgo(50) },

  // Expenses – Rent
  { id: id(), desc: "Apartment Rent",             amount: 22000, type: "expense", category: "Rent",          date: daysAgo(3)  },
  { id: id(), desc: "Apartment Rent",             amount: 22000, type: "expense", category: "Rent",          date: daysAgo(33) },
  { id: id(), desc: "Apartment Rent",             amount: 22000, type: "expense", category: "Rent",          date: daysAgo(64) },
  { id: id(), desc: "Apartment Rent",             amount: 20000, type: "expense", category: "Rent",          date: daysAgo(95) },
  { id: id(), desc: "Apartment Rent",             amount: 20000, type: "expense", category: "Rent",          date: daysAgo(126) },
  { id: id(), desc: "Apartment Rent",             amount: 20000, type: "expense", category: "Rent",          date: daysAgo(157) },

  // Food
  { id: id(), desc: "DMart Groceries",            amount:  4800, type: "expense", category: "Food",          date: daysAgo(4)  },
  { id: id(), desc: "Zomato – Dinner",            amount:   920, type: "expense", category: "Food",          date: daysAgo(6)  },
  { id: id(), desc: "Swiggy – Lunch",             amount:   640, type: "expense", category: "Food",          date: daysAgo(9)  },
  { id: id(), desc: "Weekly Groceries",           amount:  3900, type: "expense", category: "Food",          date: daysAgo(35) },
  { id: id(), desc: "Restaurant – Family Dinner", amount:  2800, type: "expense", category: "Food",          date: daysAgo(40) },
  { id: id(), desc: "DMart Groceries",            amount:  4200, type: "expense", category: "Food",          date: daysAgo(66) },

  // Transport
  { id: id(), desc: "Petrol – Bike",              amount:  3200, type: "expense", category: "Transport",     date: daysAgo(7)  },
  { id: id(), desc: "Ola Cabs",                   amount:   480, type: "expense", category: "Transport",     date: daysAgo(14) },
  { id: id(), desc: "Metro Pass",                 amount:   500, type: "expense", category: "Transport",     date: daysAgo(34) },
  { id: id(), desc: "Petrol – Bike",              amount:  2900, type: "expense", category: "Transport",     date: daysAgo(68) },

  // Shopping
  { id: id(), desc: "Amazon – Headphones",        amount:  4999, type: "expense", category: "Shopping",      date: daysAgo(8)  },
  { id: id(), desc: "Myntra – Clothes",           amount:  3200, type: "expense", category: "Shopping",      date: daysAgo(36) },
  { id: id(), desc: "IKEA – Study Table",         amount: 14999, type: "expense", category: "Shopping",      date: daysAgo(90) },
  { id: id(), desc: "Croma – Keyboard",           amount:  5500, type: "expense", category: "Shopping",      date: daysAgo(110) },

  // Entertainment
  { id: id(), desc: "Netflix Subscription",       amount:   649, type: "expense", category: "Entertainment", date: daysAgo(1)  },
  { id: id(), desc: "Spotify Premium",            amount:   119, type: "expense", category: "Entertainment", date: daysAgo(1)  },
  { id: id(), desc: "Movie Tickets – PVR",        amount:   800, type: "expense", category: "Entertainment", date: daysAgo(15) },
  { id: id(), desc: "Netflix Subscription",       amount:   649, type: "expense", category: "Entertainment", date: daysAgo(31) },

  // Health
  { id: id(), desc: "Gym Membership",             amount:  2000, type: "expense", category: "Health",        date: daysAgo(2)  },
  { id: id(), desc: "Pharmacy",                   amount:   780, type: "expense", category: "Health",        date: daysAgo(20) },
  { id: id(), desc: "Doctor Consultation",        amount:   600, type: "expense", category: "Health",        date: daysAgo(55) },
  { id: id(), desc: "Gym Membership",             amount:  2000, type: "expense", category: "Health",        date: daysAgo(32) },

  // Utilities
  { id: id(), desc: "Electricity Bill",           amount:  1900, type: "expense", category: "Utilities",     date: daysAgo(10) },
  { id: id(), desc: "Airtel Broadband",           amount:   999, type: "expense", category: "Utilities",     date: daysAgo(10) },
  { id: id(), desc: "Water Bill",                 amount:   350, type: "expense", category: "Utilities",     date: daysAgo(11) },
  { id: id(), desc: "Electricity Bill",           amount:  1750, type: "expense", category: "Utilities",     date: daysAgo(40) },

  // Education
  { id: id(), desc: "Udemy – React Course",       amount:  1299, type: "expense", category: "Education",     date: daysAgo(18) },
  { id: id(), desc: "Coursera – ML Cert",         amount:  3500, type: "expense", category: "Education",     date: daysAgo(80) },
];
