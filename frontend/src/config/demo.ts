// Demo configuration for standalone frontend
export const demoConfig = {
  appName: 'MMEMME Demo Store',
  version: '1.0.0',
  description: 'A standalone demo of the MMEMME e-commerce platform',
  features: {
    productManagement: true,
    orderManagement: true,
    transactionHistory: true,
    userAuthentication: true,
    responsiveDesign: true,
    darkMode: true
  },
  demoData: {
    products: 3,
    categories: 4,
    orders: 2,
    transactions: 2
  },
  note: 'This is a demo version with mock data. All data is stored locally and will reset on page refresh.'
};
