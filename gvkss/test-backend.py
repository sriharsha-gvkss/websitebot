import requests
import json

# Test the backend API
url = "http://192.168.0.65:5001/api/send-email"

# Test data
test_data = {
    'position': 'Full-Stack Web Development',
    'fullName': 'Test User',
    'email': 'test@example.com',
    'phone': '+1234567890',
    'university': 'Test University',
    'graduationYear': '2025',
    'skills': 'JavaScript, React, Node.js',
    'motivation': 'I want to learn and grow',
    'resume': 'https://drive.google.com/test'
}

try:
    print("Testing backend API...")
    print(f"URL: {url}")
    print(f"Data: {json.dumps(test_data, indent=2)}")
    
    response = requests.post(url, data=test_data)
    
    print(f"Status Code: {response.status_code}")
    print(f"Response Headers: {dict(response.headers)}")
    print(f"Response Body: {response.text}")
    
    if response.status_code == 200:
        print("✅ Backend test successful!")
    else:
        print("❌ Backend test failed!")
        
except Exception as e:
    print(f"❌ Error testing backend: {e}")
