# GVKSS Website + Bot Integration Guide

This guide explains how the GVKSS Internship Chatbot (Ginie) has been successfully integrated into the existing GVKSS website.

## 🎯 What Has Been Integrated

### 1. **ChatWidget Component**
- **Location**: `src/components/ChatWidget.jsx`
- **Features**: 
  - Floating chat button (bottom-right corner)
  - Interactive conversation interface
  - Internship application forms
  - GVKSS-branded styling (blue theme)
  - Mobile-responsive design

### 2. **Bot Backend Service**
- **Location**: `bot-backend/` directory
- **Features**:
  - Flask-based email service
  - SMTP integration for Gmail
  - Professional HTML email templates
  - Form validation and error handling
  - CORS support for web integration

### 3. **Updated Dependencies**
- Added `styled-components` and `lucide-react` to `package.json`
- Integrated with existing Tailwind CSS and React setup

## 🚀 How to Run the Complete System

### Step 1: Install Frontend Dependencies
```bash
cd gvkss
npm install
```

### Step 2: Set Up Bot Backend
```bash
cd bot-backend
pip install -r requirements.txt
```

### Step 3: Configure Email Service
Create `.env` file in `bot-backend/` directory:
```env
GMAIL_EMAIL=your-email@gmail.com
GMAIL_APP_PASSWORD=your-16-character-app-password
```

**Note**: You need to generate a Gmail App Password:
1. Go to [Google Account Settings](https://myaccount.google.com/)
2. Security > 2-Step Verification > App passwords
3. Generate password for "Mail"

### Step 4: Start All Services

#### Terminal 1: Start Bot Backend
```bash
cd gvkss/bot-backend
python app.py
```
- Service runs on: `http://localhost:5001`
- Handles: Email sending for applications

#### Terminal 2: Start GVKSS Website
```bash
cd gvkss
npm run dev
```
- Website runs on: `http://localhost:5173` (or Vite's default port)
- Includes: ChatWidget component on all pages

## 🎨 Features Available

### ChatWidget Functionality
1. **Floating Button**: Green circular button with notification badge
2. **Interactive Chat**: Welcome message with option buttons
3. **Internship Exploration**: Browse available positions
4. **Application Forms**: Complete application submission
5. **Email Integration**: Automatic email sending to both parties

### Internship Positions
- Full-Stack Web Development
- Mobile App Development
- UI/UX Design & Prototyping
- Data Science & Machine Learning
- Cybersecurity & Ethical Hacking

### Email Features
- **To GVKSS Team**: Complete application details with professional formatting
- **To Applicant**: Confirmation email with next steps
- **HTML Templates**: Branded with GVKSS colors and styling

## 🔧 Technical Architecture

### Frontend (React + Vite)
```
gvkss/
├── src/
│   ├── components/
│   │   └── ChatWidget.jsx     # Main bot interface
│   ├── App.jsx                 # Includes ChatWidget
│   └── ...                     # Existing components
├── bot-backend/                # Bot email service
│   ├── app.py                  # Flask server
│   ├── requirements.txt        # Python dependencies
│   └── README.md               # Backend setup guide
└── package.json                # Updated with bot dependencies
```

### Backend (Flask)
```
bot-backend/
├── app.py                      # Main Flask application
├── requirements.txt            # Python dependencies
└── README.md                   # Backend documentation
```

## 📱 User Experience Flow

1. **User visits GVKSS website** → ChatWidget button visible
2. **Clicks chat button** → Opens conversation interface
3. **Bot greets user** → Shows welcome message and options
4. **User explores internships** → Bot provides information
5. **User applies** → Fills out application form
6. **Form submission** → Bot backend sends emails
7. **Confirmation** → User receives confirmation message

## 🎨 Design Integration

### Color Scheme
- **Primary**: `#10b981` (Green - matches GVKSS theme)
- **Secondary**: `#059669` (Dark Green)
- **Accent**: `#fbbf24` (Amber - notification badge)

### Styling Approach
- **Styled Components**: For complex component styling
- **Tailwind CSS**: For utility classes and responsive design
- **GVKSS Branding**: Consistent with existing website design
- **Mobile-First**: Responsive design for all devices

## 🔍 Testing the Integration

### 1. **Frontend Testing**
- Visit `http://localhost:5173`
- Look for green chat button (bottom-right)
- Click to open chat interface
- Test conversation flow

### 2. **Backend Testing**
- Check `http://localhost:5001/api/health`
- Should return healthy status
- Test form submission through chat

### 3. **Email Testing**
- Submit test application
- Check Gmail for application email
- Verify confirmation email to applicant

## 🚨 Troubleshooting

### Common Issues

1. **ChatWidget Not Visible**
   - Check browser console for errors
   - Verify ChatWidget is imported in App.jsx
   - Ensure all dependencies are installed

2. **Backend Connection Error**
   - Verify bot backend is running on port 5001
   - Check CORS settings
   - Ensure firewall allows local connections

3. **Email Not Sending**
   - Verify `.env` file configuration
   - Check Gmail app password
   - Ensure 2-factor authentication is enabled

4. **Port Conflicts**
   - Change bot backend port in `app.py`
   - Update ChatWidget API endpoint accordingly

### Debug Commands

```bash
# Check frontend dependencies
npm list styled-components lucide-react

# Check backend health
curl http://localhost:5001/api/health

# Test email endpoint
curl -X POST http://localhost:5001/api/send-email \
  -F "position=Test" \
  -F "fullName=Test User" \
  -F "email=test@example.com"
```

## 🚀 Production Deployment

### Frontend
```bash
npm run build
# Deploy dist/ folder to your hosting service
```

### Backend
1. Set `debug=False` in `app.py`
2. Use production WSGI server (Gunicorn)
3. Configure production SMTP settings
4. Set up proper logging and monitoring

### Environment Variables
```env
# Production .env
GMAIL_EMAIL=production-email@gmail.com
GMAIL_APP_PASSWORD=production-app-password
FLASK_ENV=production
```

## 📚 Additional Resources

- **ChatWidget Component**: `src/components/ChatWidget.jsx`
- **Bot Backend**: `bot-backend/` directory
- **Backend README**: `bot-backend/README.md`
- **Original Bot Project**: `../bot/` directory (reference)

## 🎉 Success Indicators

The integration is successful when:
1. ✅ ChatWidget appears on all GVKSS website pages
2. ✅ Chat interface opens and functions properly
3. ✅ Internship conversations work correctly
4. ✅ Application forms submit successfully
5. ✅ Emails are sent to both parties
6. ✅ Mobile responsiveness works on all devices

## 🤝 Support

For technical support or questions about the integration:
1. Check this guide and README files
2. Review browser console for errors
3. Verify all services are running
4. Test individual components separately

---

**Congratulations!** 🎉 The GVKSS Internship Chatbot is now fully integrated into your website, providing an enhanced user experience and streamlined internship application process.
