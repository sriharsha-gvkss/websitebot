# GVKSS Bot Backend Service

This is the backend service for the GVKSS Internship Chatbot (Ginie) that handles email sending for internship applications.

## Features

- **SMTP Email Integration**: Sends application emails to GVKSS team
- **Confirmation Emails**: Sends confirmation emails to applicants
- **Professional HTML Templates**: Beautiful, branded email templates
- **Form Validation**: Validates all required fields
- **CORS Support**: Cross-origin request support for web integration

## Setup

### 1. Install Dependencies

```bash
pip install -r requirements.txt
```

### 2. Environment Configuration

Create a `.env` file in the `bot-backend` directory:

```env
GMAIL_EMAIL=your-email@gmail.com
GMAIL_APP_PASSWORD=your-16-character-app-password
```

**Important**: You need to generate an App Password for your Gmail account:
1. Go to [Google Account Settings](https://myaccount.google.com/)
2. Navigate to Security > 2-Step Verification
3. Click "App passwords" and generate one for "Mail"
4. Copy the 16-character password

### 3. Run the Service

```bash
python app.py
```

The service will run on `http://localhost:5001`

## API Endpoints

### POST `/api/send-email`
Submit an internship application

**Request Body (form-data):**
- `position`: Internship position
- `fullName`: Applicant's full name
- `email`: Applicant's email
- `phone`: Phone number
- `university`: University/College name
- `graduationYear`: Expected graduation year
- `skills`: Technical skills
- `motivation`: Motivation statement
- `resume`: Resume/CV link

**Response:**
```json
{
  "success": true,
  "message": "Application submitted successfully",
  "application_id": "APP_20241201_143022",
  "email_sent": true,
  "confirmation_sent": true
}
```

### GET `/api/health`
Health check endpoint

**Response:**
```json
{
  "status": "healthy",
  "service": "GVKSS Internship Email Service",
  "timestamp": "2024-12-01T14:30:22"
}
```

### GET `/`
Service information

## Email Templates

The service sends two types of emails:

1. **Application Email to GVKSS Team**: Contains complete application details
2. **Confirmation Email to Applicant**: Confirms receipt and provides next steps

Both emails use professional HTML templates with GVKSS branding colors.

## Integration with Frontend

The ChatWidget component in the GVKSS website connects to this backend service. Update the API endpoint in the ChatWidget to use this service instead of EmailJS.

## Troubleshooting

### Common Issues

1. **SMTP Authentication Error**
   - Verify Gmail app password is correct
   - Ensure 2-factor authentication is enabled
   - Check `.env` file exists and has correct values

2. **Port Already in Use**
   - Change port in `app.py` (line 280)
   - Update frontend API endpoint accordingly

3. **CORS Issues**
   - Verify CORS is enabled in the Flask app
   - Check frontend domain is allowed

### Debug Mode

The service runs in debug mode by default. Check the console for detailed error messages and logs.

## Security Notes

- Never commit `.env` files to version control
- Use environment variables for sensitive data
- Consider implementing rate limiting for production use
- Use HTTPS in production environments

## Production Deployment

For production deployment:

1. Set `debug=False` in `app.py`
2. Use a production WSGI server (e.g., Gunicorn)
3. Set up proper logging
4. Configure production SMTP settings
5. Implement proper error handling and monitoring
