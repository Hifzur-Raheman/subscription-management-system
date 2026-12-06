# Subscription Management & Reminder App - Development Plan

## Overview
A modern, minimal web application for managing subscriptions and receiving renewal reminders. Inspired by social app design aesthetics with practical functionality.

## Tech Stack
- **Frontend**: React.js
- **Backend**: Node.js + Express.js
- **Database**: MongoDB
- **Authentication**: JWT + Google OAuth
- **Email**: Nodemailer with SMTP
- **Job Scheduler**: node-cron

---

## Open Questions Requiring Your Input
1. ~~**Email Service**: Which email service should we use? (SendGrid, Mailgun, AWS SES, or basic SMTP?)~~ ✅ **Answer: Basic SMTP with Nodemailer**
2. **Environment**: Where will this be deployed? (Heroku, Vercel, AWS, etc.)
3. ~~**Mobile**: Do you want mobile responsiveness or mobile app later?~~ ✅ **Answer: Mobile responsive web app**
4. **Free Tier**: Do you need to plan for a free vs paid tier?
5. **Color Scheme**: Any specific color palette in mind? (default: modern blues/purples)
6. **Charting Library**: Preference for charts? (Recharts, Chart.js, Victory?)

---

## Iterative Development Plan

### Phase 1: Project Setup & Foundation ✅
**Goal**: Get the basic project structure ready

- [x] Initialize Node.js project with Express backend
- [x] Initialize React app (Create React App with TypeScript)
- [x] Set up folder structure for backend (routes, models, controllers, middleware, config)
- [x] Set up folder structure for frontend (components, pages, hooks, utils, contexts)
- [x] Configure MongoDB connection
- [x] Set up environment variables (.env files)
- [x] Install core dependencies (express, mongoose, cors, dotenv, etc.)
- [x] Set up Git repository
- [x] Create basic server.js to test backend is running
- [x] Create basic App.js to test frontend is running

---

### Phase 2: User Management 🔐
**Goal**: Complete authentication and user profile system

#### 2.1 Backend - User Auth
- [x] Create User model (name, email, password hash, currency, language, timezone, notification prefs)
- [x] Set up password hashing (bcrypt)
- [x] Implement JWT authentication middleware
- [x] Create auth routes:
  - [x] POST /api/auth/signup
  - [x] POST /api/auth/login
  - [ ] POST /api/auth/google (OAuth strategy) - Skipped for now
  - [x] POST /api/auth/forgot-password
  - [x] POST /api/auth/reset-password/:token
  - [x] GET /api/auth/me (current user)
  - [x] PUT /api/auth/profile (update profile)
  - [x] PUT /api/auth/change-password
  - [x] DELETE /api/auth/delete-account
  - [x] PUT /api/auth/notification-preferences

#### 2.2 Frontend - Auth UI
- [x] Create Auth context (React Context API)
- [x] Create Login page component (mobile-responsive)
- [x] Create Signup page component (mobile-responsive)
- [x] Create Forgot Password page component (mobile-responsive)
- [x] Create Reset Password page component (mobile-responsive)
- [ ] Integrate Google OAuth button - Skipped for now
- [x] Create Private Route wrapper component
- [x] Set up protected routes with redirect logic
- [x] Create error/success message components
- [x] Ensure forms work well on mobile devices

#### 2.3 Frontend - Profile Management
- [x] Create Profile/Account Settings page
- [x] Form for editing name, email, currency, language, timezone
- [x] Change password form
- [ ] Delete account confirmation modal - Can be added later
- [x] Notification preferences toggle
- [x] Update Auth context on profile changes

---

### Phase 3: Subscription CRUD 📝
**Goal**: Core subscription management functionality

#### 3.1 Backend - Subscription API
- [x] Create Subscription model (name, amount, renewalDate, frequency, category, paymentMode, notes, status, userId)
- [x] Create subscription routes:
  - [x] GET /api/subscriptions (get all user's subscriptions)
  - [x] GET /api/subscriptions/:id
  - [x] POST /api/subscriptions (add new)
  - [x] PUT /api/subscriptions/:id (edit)
  - [x] DELETE /api/subscriptions/:id
  - [x] GET /api/subscriptions/stats (dashboard stats)
- [x] Auto-calculate next renewal logic based on frequency
- [x] Add pagination for subscriptions list

#### 3.2 Frontend - Subscription Components
- [x] Create Subscription context (for state management)
- [x] Create Subscription List/Card component
- [x] Create Add Subscription form/modal
- [x] Create Edit Subscription form/modal
- [x] Create Delete Subscription confirmation
- [x] Add color-coded category tags
- [x] Implement filtering by category/status
- [x] Implement search functionality
- [x] Ensure mobile-responsive layout for subscription cards

---

### Phase 4: Dashboard & Analytics 📊
**Goal**: Visual insights and summary

#### 4.1 Backend - Analytics API
- [x] Create stats calculation logic:
  - [x] Total monthly/yearly spend
  - [x] Active vs expired count
  - [x] Category-wise breakdown
  - [x] 6-month trend data
- [x] Add dashboard stats endpoint

#### 4.2 Frontend - Dashboard UI
- [x] Create Dashboard page layout
- [x] Create Summary Widgets component (totals, counts)
- [x] Integrate chart components (custom SVG/CSS)
- [x] Create Pie/Bar-like visual for categories (progress bars)
- [x] Create Bar Chart for 6-month trend (custom)
- [ ] Display renewal calendar view
- [x] Add loading states
- [x] Ensure charts are mobile-responsive
- [x] Implement responsive grid layout for widgets

---

### Phase 5: Reminder System ⏰
**Goal**: Automated email reminders

#### 5.1 Backend - Email System
- [ ] Set up Nodemailer with SMTP configuration
- [ ] Configure SMTP settings in environment variables
- [ ] Create email templates:
  - [ ] Reminder 2 days before
  - [ ] Reminder on renewal date
- [ ] Create email template engine
- [ ] Test email sending with SMTP

#### 5.2 Backend - Cron Jobs
- [ ] Set up node-cron
- [ ] Create reminder service logic:
  - [ ] Query subscriptions due in 2 days
  - [ ] Query subscriptions due today
  - [ ] Send emails to users
- [ ] Add reminder job scheduler
- [ ] Add logging for email sends
- [ ] Handle failed email retries

#### 5.3 Frontend - Reminder Settings
- [ ] Add reminder timing options to profile settings
- [ ] Display last sent reminder timestamp (optional)

---

### Phase 6: Currency & Localization 🌍
**Goal**: Multi-currency support

#### 6.1 Backend - Currency Support
- [ ] Add currency conversion logic (API or static rates)
- [ ] Update subscription amounts based on user currency
- [ ] Store currency in user profile

#### 6.2 Frontend - Currency Display
- [ ] Create currency formatter utility
- [ ] Display currency symbol dynamically
- [ ] Add currency selector to profile
- [ ] Update all amount displays with currency
- [ ] Add language selector (if implementing i18n)

---

### Phase 7: Data Export 📥
**Goal**: Export subscriptions data

#### 7.1 Backend - Export API
- [ ] Create CSV export logic
- [ ] Create PDF export logic (using library like pdfmake or puppeteer)
- [ ] Add export route:
  - [ ] GET /api/export/csv
  - [ ] GET /api/export/pdf

#### 7.2 Frontend - Export UI
- [ ] Add export buttons to dashboard
- [ ] Create export modal/options
- [ ] Handle download files

---

### Phase 8: Polish & Testing 🔍
**Goal**: UI polish, error handling, and testing

#### 8.1 UI/UX Improvements
- [ ] Add loading spinners/skeletons
- [ ] Add empty states for lists
- [ ] Add error boundaries
- [ ] Implement toast notifications (React Toastify)
- [ ] Add form validation (frontend & backend)
- [ ] Ensure responsive design (mobile-friendly)
- [ ] Add transitions and animations
- [ ] Create 404 page

#### 8.2 Testing
- [ ] Test all auth flows
- [ ] Test CRUD operations
- [ ] Test reminder emails
- [ ] Test currency conversions
- [ ] Test data exports
- [ ] Manual QA pass

#### 8.3 Documentation
- [ ] Create README with setup instructions
- [ ] Document API endpoints
- [ ] Document environment variables
- [ ] Add code comments for complex logic

---

### Phase 9: Deployment 🚀
**Goal**: Deploy to production

- [ ] Set up production database (MongoDB Atlas)
- [ ] Configure production environment variables
- [ ] Set up deployment platform (Heroku/Vercel/AWS)
- [ ] Deploy backend
- [ ] Deploy frontend
- [ ] Test in production
- [ ] Set up monitoring/error tracking (optional)
- [ ] Set up domain (optional)

---

## Implementation Priority

**Must Have (MVP)**:
- Phases 1, 2, 3, 4 (Setup, Auth, CRUD, Dashboard)
- Basic reminder system (Phase 5)

**Should Have**:
- Multi-currency (Phase 6)
- Data Export (Phase 7)
- Full testing (Phase 8)

**Nice to Have**:
- Advanced analytics
- Premium features
- Progressive Web App (PWA) capabilities

---

## Design Principles
- **Minimal**: Clean, uncluttered interface
- **Functional**: Every feature serves a clear purpose
- **Practical**: Focus on usability
- **Social App Inspired**: Modern card layouts, smooth interactions

---

## Estimated Timeline
- **Phase 1**: 1-2 hours
- **Phase 2**: 8-12 hours
- **Phase 3**: 6-8 hours
- **Phase 4**: 6-8 hours
- **Phase 5**: 4-6 hours
- **Phase 6**: 3-4 hours
- **Phase 7**: 2-3 hours
- **Phase 8**: 6-8 hours
- **Phase 9**: 2-4 hours

**Total**: ~38-55 hours (approximately 1-2 weeks of focused work)

---

## Next Steps
1. Answer open questions
2. Begin Phase 1: Project Setup
3. Check off items as we go
4. Iterate based on feedback

---

## Notes
- Use Material-UI or Chakra UI for consistent components
- Implement proper error handling throughout
- Use async/await consistently
- Follow RESTful API conventions
- Keep components small and reusable
- Use environment variables for all secrets
- **Mobile-first responsive design**: Test on multiple screen sizes (320px, 768px, 1024px+)
- Use CSS Grid/Flexbox for responsive layouts
- Implement touch-friendly UI elements (larger buttons, swipe gestures if applicable)
- SMTP configuration will need: host, port, secure, user, password

