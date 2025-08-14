from flask import Flask, request, jsonify
from flask_cors import CORS
import json
from datetime import datetime
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

app = Flask(__name__)
CORS(app, origins=['http://localhost:5173', 'http://192.168.0.65:5173'])  # Enable CORS for specific origins

# Email configuration
SMTP_SERVER = "smtp.gmail.com"
SMTP_PORT = 587
SENDER_EMAIL = os.getenv('GMAIL_EMAIL', 'your-email@gmail.com')
SENDER_PASSWORD = os.getenv('GMAIL_APP_PASSWORD', 'your-app-password')
RECIPIENT_EMAIL = "gvkssceo@gvkss.com"

# Debug: Print environment variables
print("=== ENVIRONMENT VARIABLES ===")
print(f"GMAIL_EMAIL: '{SENDER_EMAIL}'")
print(f"GMAIL_APP_PASSWORD: '{SENDER_PASSWORD}' (length: {len(SENDER_PASSWORD) if SENDER_PASSWORD else 0})")
print(f"GMAIL_APP_PASSWORD set: {bool(SENDER_PASSWORD and SENDER_PASSWORD != 'your-app-password')}")
print("=============================")

def send_email(application_data):
    """
    Send internship application email using SMTP
    """
    try:
        # Create message
        msg = MIMEMultipart()
        msg['From'] = SENDER_EMAIL
        msg['To'] = RECIPIENT_EMAIL
        msg['Subject'] = f"New Internship Application - {application_data['position']}"

        # Create HTML body
        html_body = f"""
        <html>
        <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
            <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
                <h2 style="color: #3b82f6; border-bottom: 2px solid #3b82f6; padding-bottom: 10px;">
                    🎯 New Internship Application
                </h2>
                
                <div style="background: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
                    <h3 style="color: #1d4ed8; margin-top: 0;">Application Details</h3>
                    
                    <table style="width: 100%; border-collapse: collapse;">
                        <tr>
                            <td style="padding: 8px; font-weight: bold; width: 150px;">Position:</td>
                            <td style="padding: 8px;">{application_data['position']}</td>
                        </tr>
                        <tr>
                            <td style="padding: 8px; font-weight: bold;">Full Name:</td>
                            <td style="padding: 8px;">{application_data['fullName']}</td>
                        </tr>
                        <tr>
                            <td style="padding: 8px; font-weight: bold;">Email:</td>
                            <td style="padding: 8px;">{application_data['email']}</td>
                        </tr>
                        <tr>
                            <td style="padding: 8px; font-weight: bold;">Phone:</td>
                            <td style="padding: 8px;">{application_data['phone']}</td>
                        </tr>
                        <tr>
                            <td style="padding: 8px; font-weight: bold;">University:</td>
                            <td style="padding: 8px;">{application_data['university']}</td>
                        </tr>
                        <tr>
                            <td style="padding: 8px; font-weight: bold;">Graduation Year:</td>
                            <td style="padding: 8px;">{application_data['graduationYear']}</td>
                        </tr>
                    </table>
                </div>
                
                <div style="background: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
                    <h3 style="color: #1d4ed8; margin-top: 0;">Skills & Motivation</h3>
                    <p><strong>Technical Skills:</strong></p>
                    <p style="background: white; padding: 15px; border-radius: 5px; border-left: 4px solid #3b82f6;">
                        {application_data['skills']}
                    </p>
                    
                    <p><strong>Motivation:</strong></p>
                    <p style="background: white; padding: 15px; border-radius: 5px; border-left: 4px solid #3b82f6;">
                        {application_data['motivation']}
                    </p>
                </div>
                
                <div style="background: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
                    <h3 style="color: #1d4ed8; margin-top: 0;">Resume</h3>
                    <p><strong>Resume Link:</strong> <a href="{application_data['resume']}" style="color: #3b82f6;">{application_data['resume']}</a></p>
                </div>
                
                <div style="background: #f0f9ff; padding: 15px; border-radius: 8px; border-left: 4px solid #3b82f6; margin: 20px 0;">
                    <p style="margin: 0; color: #1e40af;">
                        <strong>Application submitted on:</strong> {application_data['timestamp']}
                    </p>
                </div>
                
                <div style="text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #e2e8f0;">
                    <p style="color: #64748b; font-size: 14px;">
                        This application was submitted through the GVKSS Internship Chatbot (Ginie)
                    </p>
                </div>
            </div>
        </body>
        </html>
        """

        msg.attach(MIMEText(html_body, 'html'))

        # Send email
        server = smtplib.SMTP(SMTP_SERVER, SMTP_PORT)
        server.starttls()
        server.login(SENDER_EMAIL, SENDER_PASSWORD)
        text = msg.as_string()
        server.sendmail(SENDER_EMAIL, RECIPIENT_EMAIL, text)
        server.quit()

        return True, "Email sent successfully"
    except Exception as e:
        return False, str(e)

def send_confirmation_email(application_data):
    """
    Send confirmation email to the applicant
    """
    try:
        # Create message
        msg = MIMEMultipart()
        msg['From'] = SENDER_EMAIL
        msg['To'] = application_data['email']
        msg['Subject'] = f"Application Received - {application_data['position']} Internship at GVKSS"

        # Create HTML body
        html_body = f"""
        <html>
        <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
            <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
                <h2 style="color: #3b82f6; border-bottom: 2px solid #3b82f6; padding-bottom: 10px;">
                    🎉 Application Received!
                </h2>
                
                <p>Dear <strong>{application_data['fullName']}</strong>,</p>
                
                <p>Thank you for your interest in the <strong>{application_data['position']}</strong> internship position at GVKSS. We have successfully received your application.</p>
                
                <div style="background: #f0f9ff; padding: 20px; border-radius: 8px; border-left: 4px solid #3b82f6; margin: 20px 0;">
                    <h3 style="color: #1d4ed8; margin-top: 0;">Application Summary</h3>
                    <ul style="margin: 0; padding-left: 20px;">
                        <li><strong>Position:</strong> {application_data['position']}</li>
                        <li><strong>University:</strong> {application_data['university']}</li>
                        <li><strong>Expected Graduation:</strong> {application_data['graduationYear']}</li>
                    </ul>
                </div>
                
                <div style="background: #fef3c7; padding: 20px; border-radius: 8px; border-left: 4px solid #f59e0b; margin: 20px 0;">
                    <h3 style="color: #92400e; margin-top: 0;">What Happens Next?</h3>
                    <ol style="margin: 0; padding-left: 20px;">
                        <li>Our team will review your application within 3-5 business days</li>
                        <li>If selected, you'll receive an email invitation for an interview</li>
                        <li>We'll keep you updated on the status of your application</li>
                    </ol>
                </div>
                
                <div style="background: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
                    <h3 style="color: #1d4ed8; margin-top: 0;">Contact Information</h3>
                    <p><strong>GVKSS Contact:</strong></p>
                    <p>📧 Email: gvkssceo@gvkss.com<br>
                    📱 Phone: +91 7441 143 143<br>
                    🌐 Website: www.gvkss.com</p>
                </div>
                
                <div style="text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #e2e8f0;">
                    <p style="color: #64748b; font-size: 14px;">
                        Best regards,<br>
                        <strong>GVKSS Internship Team</strong>
                    </p>
                </div>
            </div>
        </body>
        </html>
        """

        msg.attach(MIMEText(html_body, 'html'))

        # Send email
        server = smtplib.SMTP(SMTP_SERVER, SMTP_PORT)
        server.starttls()
        server.login(SENDER_EMAIL, SENDER_PASSWORD)
        text = msg.as_string()
        server.sendmail(SENDER_EMAIL, application_data['email'], text)
        server.quit()

        return True, "Confirmation email sent successfully"
    except Exception as e:
        return False, str(e)

@app.route('/api/send-email', methods=['POST'])
def send_email_endpoint():
    """
    API endpoint to send internship application emails
    """
    try:
        # Debug: Log received data
        print(f"Received form data: {request.form}")
        print(f"Request headers: {request.headers}")
        
        # Get form data
        position = request.form.get('position')
        fullName = request.form.get('fullName')
        email = request.form.get('email')
        phone = request.form.get('phone')
        university = request.form.get('university')
        graduationYear = request.form.get('graduationYear')
        skills = request.form.get('skills')
        motivation = request.form.get('motivation')
        resume = request.form.get('resume')
        
        # Debug: Log individual fields
        print(f"Position: {position}")
        print(f"Full Name: {fullName}")
        print(f"Email: {email}")
        print(f"Phone: {phone}")
        print(f"University: {university}")
        print(f"Graduation Year: {graduationYear}")
        print(f"Skills: {skills}")
        print(f"Motivation: {motivation}")
        print(f"Resume: {resume}")
        
        # Validate required fields
        required_fields = ['position', 'fullName', 'email', 'phone', 'university', 'graduationYear', 'skills', 'motivation', 'resume']
        print(f"Validating required fields...")
        for field in required_fields:
            field_value = request.form.get(field)
            print(f"Field '{field}': '{field_value}' (type: {type(field_value)})")
            if not field_value:
                print(f"Missing required field: {field}")
                return jsonify({'error': f'Missing required field: {field}'}), 400
        
        # Validate resume link format
        if not resume.startswith(('http://', 'https://')):
            return jsonify({'error': 'Please provide a valid URL for your resume'}), 400
        
        # Prepare application data
        application_data = {
            'position': position,
            'fullName': fullName,
            'email': email,
            'phone': phone,
            'university': university,
            'graduationYear': graduationYear,
            'skills': skills,
            'motivation': motivation,
            'resume': resume,
            'timestamp': datetime.now().strftime('%Y-%m-%d %H:%M:%S')
        }
        
        # Send application email to GVKSS team
        success, message = send_email(application_data)
        
        if not success:
            # Check if it's a Gmail authentication error
            if 'BadCredentials' in message or 'Username and Password not accepted' in message:
                return jsonify({
                    'error': 'Gmail authentication failed. Please check email credentials in backend configuration.',
                    'details': 'The backend is configured with incorrect Gmail credentials. Contact the administrator.',
                    'code': 'GMAIL_AUTH_ERROR'
                }), 500
            else:
                return jsonify({'error': f'Failed to send application email: {message}'}), 500
        
        # Send confirmation email to applicant
        confirmation_success, confirmation_message = send_confirmation_email(application_data)
        
        if not confirmation_success:
            # Log warning but don't fail the request
            print(f"Warning: Failed to send confirmation email: {confirmation_message}")
        
        return jsonify({
            'success': True,
            'message': 'Application submitted successfully',
            'application_id': f"APP_{datetime.now().strftime('%Y%m%d_%H%M%S')}",
            'email_sent': True,
            'confirmation_sent': confirmation_success
        }), 200
        
    except Exception as e:
        print(f"Error in send_email endpoint: {str(e)}")
        return jsonify({'error': 'Internal server error'}), 500

@app.route('/api/health', methods=['GET'])
def health_check():
    """
    Health check endpoint
    """
    return jsonify({
        'status': 'healthy',
        'service': 'GVKSS Internship Email Service',
        'timestamp': datetime.now().isoformat()
    }), 200

@app.route('/api/config', methods=['GET'])
def config_check():
    """
    Configuration check endpoint (for debugging)
    """
    config_status = {
        'gmail_email': SENDER_EMAIL,
        'gmail_password_set': bool(SENDER_PASSWORD and SENDER_PASSWORD != 'your-app-password'),
        'recipient_email': RECIPIENT_EMAIL,
        'smtp_server': SMTP_SERVER,
        'smtp_port': SMTP_PORT
    }
    
    return jsonify({
        'config': config_status,
        'note': 'Check if Gmail credentials are properly configured'
    }), 200

@app.route('/', methods=['GET'])
def home():
    """
    Home endpoint
    """
    return jsonify({
        'message': 'GVKSS Internship Email Service',
        'endpoints': {
            'send_email': '/api/send-email',
            'health': '/api/health',
            'config': '/api/config'
        },
        'usage': 'POST to /api/send-email with application data to send internship application emails'
    }), 200

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5001)
