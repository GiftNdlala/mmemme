# MMEMME Frontend Demo

A standalone demo of the MMEMME e-commerce platform frontend, designed to showcase the UI and functionality without requiring a backend server.

## Features

- **Product Management**: Add, edit, and manage products with categories
- **Order Management**: View and update order statuses
- **Transaction History**: Track payment transactions
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Dark Mode**: Toggle between light and dark themes
- **Mock Authentication**: Demo login system (accepts any credentials)

## Demo Data

The application includes sample data to demonstrate functionality:
- 4 product categories (Electronics, Fashion, Home & Garden, Sports)
- 3 sample products with images, pricing, and inventory
- 2 sample orders with different statuses
- 2 sample transactions

## Getting Started

### Prerequisites

- Node.js 16+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Demo Login

For the admin panel, use any email and password combination. The system will automatically log you in as a demo admin user.

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── admin/          # Admin-specific components
│   └── client/         # Client-facing components
├── contexts/           # React contexts (theme, auth)
├── data/              # Mock data and sample content
├── pages/             # Page components
│   ├── admin/         # Admin panel pages
│   └── client/        # Client-facing pages
├── services/          # Mock API services
├── types/             # TypeScript type definitions
└── utils/             # Utility functions
```

## Mock Data System

The demo uses a comprehensive mock data system that simulates:
- **API calls** with realistic delays
- **Data persistence** during the session
- **CRUD operations** for products, categories, and orders
- **Authentication** flow

All data is stored in memory and will reset when the page is refreshed.

## Customization

### Adding More Demo Data

Edit the files in `src/data/` to add more products, categories, or orders.

### Modifying Mock APIs

Update the services in `src/services/mockApi.ts` to change how the mock APIs behave.

### Styling

The app uses Tailwind CSS for styling. Modify `tailwind.config.js` to customize the design system.

## Building for Production

```bash
npm run build
```

This creates a `build/` folder with the production-ready application.

## Notes

- This is a **demo version** intended for showcasing the UI and user experience
- All data is **mock data** and not connected to any real backend
- The authentication system is **simulated** and doesn't provide real security
- Images are loaded from Unsplash for demonstration purposes

## Future Backend Integration

When you're ready to integrate with a real backend:
1. Replace the mock API services with real API calls
2. Update the authentication context to use your auth system
3. Replace mock data types with your backend schema
4. Add environment variables for API endpoints

## License

This project is for demonstration purposes.
