# Subscription Management & Reminder App

A modern, minimal web application for managing subscriptions and receiving renewal reminders. Inspired by social app design aesthetics with practical functionality.

## 🚀 Features

- **User Management**: Signup, Login (Email & Google OAuth), Profile Management
- **Subscription Management**: Add, Edit, Delete subscriptions with auto-renewal calculation
- **Dashboard**: Visual insights with charts and analytics
- **Renewal Reminders**: Automated email reminders 2 days before renewal
- **Multi-Currency**: Support for INR, USD, EUR, GBP
- **Data Export**: Export subscriptions to CSV or PDF
- **Mobile Responsive**: Works seamlessly on all devices

## 🛠️ Tech Stack

### Frontend
- React.js with TypeScript
- Axios for API calls
- React Context API for state management

### Backend
- Node.js + Express.js
- MongoDB with Mongoose
- JWT Authentication
- Nodemailer with SMTP for emails
- node-cron for scheduled jobs

## 📦 Project Structure

```
cursor-app/
├── frontend/          # React frontend application
│   ├── src/
│   │   ├── components/   # Reusable UI components
│   │   ├── pages/        # Page components
│   │   ├── hooks/        # Custom React hooks
│   │   ├── utils/        # Utility functions
│   │   └── contexts/     # React contexts
│   └── package.json
├── backend/           # Express backend application
│   ├── routes/       # API routes
│   ├── models/       # Database models
│   ├── controllers/  # Route controllers
│   ├── middleware/   # Custom middleware
│   ├── config/       # Configuration files
│   ├── utils/        # Utility functions
│   └── server.js     # Main server file
├── plan.md           # Development plan and roadmap
└── README.md         # This file
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd cursor-app
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   
   # IMPORTANT: Create .env file and configure it
   # Copy the environment variables from below and update with your values
   
   # Start the server
   npm run dev
   ```
   Backend will run on http://localhost:5000
   
   **⚠️ Create `backend/.env` file before starting the server!**

3. **Frontend Setup**
   ```bash
   cd frontend
   npm install
   
   # Start the development server
   npm start
   ```
   Frontend will run on http://localhost:3000

### Environment Variables

**Backend (.env)**
```
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/subscription-app
JWT_SECRET=your-super-secret-jwt-key
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-app-password
FRONTEND_URL=http://localhost:3000
```

**Important: Gmail Setup for Password Reset Emails**

To send emails from Gmail, you need to use an **App Password**:

1. Go to your Google Account settings
2. Enable 2-Factor Authentication (if not already enabled)
3. Go to Security → 2-Step Verification → App Passwords
4. Generate a new app password for "Mail"
5. Use this app password (not your regular Gmail password) in `SMTP_PASSWORD`

**Alternative Email Services:**
- **SendGrid**: Free tier available, more reliable
- **Mailgun**: Developer-friendly
- **Outlook/Office 365**: Similar setup with app passwords

**Frontend (.env)**
```
REACT_APP_API_URL=http://localhost:5000/api
```

## 📋 Development Status

- [x] Phase 1: Project Setup & Foundation
- [ ] Phase 2: User Management
- [ ] Phase 3: Subscription CRUD
- [ ] Phase 4: Dashboard & Analytics
- [ ] Phase 5: Reminder System
- [ ] Phase 6: Currency & Localization
- [ ] Phase 7: Data Export
- [ ] Phase 8: Polish & Testing
- [ ] Phase 9: Deployment

## 📝 API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - User login
- `POST /api/auth/google` - Google OAuth
- `POST /api/auth/forgot-password` - Request password reset
- `POST /api/auth/reset-password/:token` - Reset password
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update profile

### Subscriptions
- `GET /api/subscriptions` - Get all subscriptions
- `GET /api/subscriptions/:id` - Get single subscription
- `POST /api/subscriptions` - Create subscription
- `PUT /api/subscriptions/:id` - Update subscription
- `DELETE /api/subscriptions/:id` - Delete subscription
- `GET /api/subscriptions/stats` - Get dashboard stats

## 🤝 Contributing

This is a personal project in active development. Feel free to suggest improvements!

## 📄 License

ISC

## 👨‍💻 Author

Built with ❤️ for efficient subscription management

