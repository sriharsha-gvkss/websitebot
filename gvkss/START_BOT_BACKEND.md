# 🚀 Start Bot Backend Service

## Quick Start

### 1. Open Terminal/Command Prompt
Navigate to the `bot-backend` directory:
```bash
cd gvkss/bot-backend
```

### 2. Install Python Dependencies
```bash
pip install -r requirements.txt
```

### 3. Set Up Environment Variables
Create a `.env` file in the `bot-backend` directory:
```env
GMAIL_EMAIL=your-email@gmail.com
GMAIL_APP_PASSWORD=your-16-character-app-password
```

**Important**: You need to generate an App Password from your Gmail account:
1. Go to Google Account Settings
2. Security → 2-Step Verification → App Passwords
3. Generate a new app password for "Mail"

### 4. Start the Backend Service
```bash
python app.py
```

You should see:
```
 * Running on http://0.0.0.0:5001
 * Debug mode: on
```

### 5. Test the Service
Open your browser and go to: `http://localhost:5001/api/health`

You should see a JSON response confirming the service is healthy.

## Troubleshooting

### Port Already in Use
If you get "Port already in use" error:
```bash
# Windows
netstat -ano | findstr :5001
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :5001
kill -9 <PID>
```

### Missing Dependencies
If you get import errors:
```bash
pip install flask flask-cors python-dotenv
```

### Gmail Authentication Issues
- Make sure 2-Step Verification is enabled
- Use App Password, not your regular password
- Check that the email is correct

## Verify It's Working

1. **Backend Running**: `http://localhost:5001/api/health` returns success
2. **Chat Widget**: Submit button should now work and send emails
3. **Check Console**: Look for any error messages in the browser console

## Stop the Service
Press `Ctrl+C` in the terminal where the backend is running.
