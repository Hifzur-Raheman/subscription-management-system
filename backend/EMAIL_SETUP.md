# Email Setup for Forgot Password Feature

## Problem
You're seeing: "Email could not be sent. Please check SMTP configuration"

## Solution: Setup Gmail App Password

### Step 1: Enable 2-Factor Authentication
1. Go to your Google Account: https://myaccount.google.com/security
2. Click "2-Step Verification" under Security
3. Follow the prompts to enable it

### Step 2: Generate App Password
1. Go to: https://myaccount.google.com/apppasswords
2. Select "Mail" as the app
3. Select "Other (Custom name)" as the device
4. Type "Subscription App" as the name
5. Click "Generate"
6. Copy the 16-character password (it will look like: `abcd efgh ijkl mnop`)

### Step 3: Update Your .env File
1. Open `backend/.env` file
2. Update these two lines:
   ```
   SMTP_USER=your-actual-email@gmail.com
   SMTP_PASSWORD=abcdefghijklmnop
   ```
   **Important:** Remove any spaces from the app password

### Step 4: Restart Server
```bash
cd backend
# Stop the current server (Ctrl+C)
npm start
```

### Step 5: Test
1. Go to http://localhost:3000/forgot-password
2. Enter your email
3. Check your inbox for the reset link

---

## Alternative: Use Different Email Service

### Option 1: SendGrid (Recommended for Production)
1. Sign up at https://sendgrid.com (free tier available)
2. Get your API key
3. Update .env:
   ```
   SMTP_HOST=smtp.sendgrid.net
   SMTP_PORT=587
   SMTP_USER=apikey
   SMTP_PASSWORD=your-sendgrid-api-key
   ```

### Option 2: Mailgun
1. Sign up at https://www.mailgun.com
2. Get your SMTP credentials
3. Update .env with Mailgun credentials

### Option 3: Temporary Solution (Skip Email for Now)
If you just want to test the app without setting up email:
- The app will work, but password reset won't send emails
- You can still test all other features
- Set up email later when ready for production

---

## Troubleshooting

**"Invalid login" error:**
- Make sure you're using App Password, not your regular Gmail password
- Remove spaces from the 16-character password
- Wait 5 minutes after generating the app password

**"Connection timeout":**
- Check your firewall settings
- Try port 465 instead of 587 (and set SMTP_SECURE=true)

**"Email sent but not received":**
- Check spam/junk folder
- The reset link expires in 10 minutes
- Make sure FRONTEND_URL in .env is correct

