// GVKSS Internship Bot Widget Embed Script
// Add this script to your website to include the floating chat widget

(function() {
  'use strict';

  // Create widget container
  const widgetContainer = document.createElement('div');
  widgetContainer.id = 'gvkss-chat-widget';
  widgetContainer.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    z-index: 10000;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
  `;

  // Create floating button
  const floatingButton = document.createElement('button');
  floatingButton.id = 'gvkss-chat-button';
  floatingButton.innerHTML = `
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
    </svg>
  `;
  floatingButton.style.cssText = `
    width: 80px;
    height: 80px;
    border-radius: 50%;
    background: linear-gradient(135deg, #22c55e, #16a34a);
    border: none;
    color: white;
    cursor: pointer;
    box-shadow: 0 8px 32px rgba(34, 197, 94, 0.4);
    transition: all 0.3s ease;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
  `;

  // Create chat popup
  const chatPopup = document.createElement('div');
  chatPopup.id = 'gvkss-chat-popup';
  chatPopup.style.cssText = `
    position: absolute;
    bottom: 120px;
    right: 0;
    width: 450px;
    height: 600px;
    background: white;
    border-radius: 20px;
    box-shadow: 0 15px 50px rgba(0, 0, 0, 0.2);
    display: none;
    flex-direction: column;
    animation: slideUp 0.3s ease-out;
  `;

  // Add CSS animations
  const style = document.createElement('style');
  style.textContent = `
    @keyframes slideUp {
      from {
        opacity: 0;
        transform: translateY(20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
    
    @keyframes typing {
      0%, 80%, 100% {
        transform: scale(0);
        opacity: 0.5;
      }
      40% {
        transform: scale(1);
        opacity: 1;
      }
    }

    @keyframes movingShadow {
      0% {
        background-position: 0% 50%;
        transform: scale(1);
      }
      50% {
        background-position: 100% 50%;
        transform: scale(1.1);
      }
      100% {
        background-position: 0% 50%;
        transform: scale(1);
      }
    }
    
    .gvkss-chat-header {
      background: linear-gradient(135deg, #22c55e, #16a34a);
      color: white;
      padding: 16px 20px;
      border-radius: 20px 20px 0 0;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    
    .gvkss-chat-messages {
      flex: 1;
      padding: 20px;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    
    .gvkss-message {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    
    .gvkss-message.user {
      align-items: flex-end;
    }
    
    .gvkss-message.bot {
      align-items: flex-start;
    }
    
    .gvkss-message-content {
      display: flex;
      align-items: flex-start;
      gap: 8px;
      max-width: 80%;
    }
    
    .gvkss-message-icon {
      width: 24px;
      height: 24px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      flex-shrink: 0;
      font-size: 14px;
    }
    
    .gvkss-message-icon.bot {
      background: #22c55e;
    }
    
    .gvkss-message-icon.user {
      background: #64748b;
    }
    
    .gvkss-message-text {
      padding: 12px 16px;
      border-radius: 18px;
      font-size: 14px;
      line-height: 1.4;
      word-wrap: break-word;
    }
    
    .gvkss-message-text.bot {
      background: #f8fafc;
      color: #1e293b;
      border: 1px solid #e2e8f0;
    }
    
    .gvkss-message-text.user {
      background: #22c55e;
      color: white;
    }
    
    .gvkss-message-options {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-top: 8px;
    }
    
    .gvkss-option-button {
      background: #f0fdf4;
      border: 1px solid #bbf7d0;
      color: #166534;
      padding: 8px 12px;
      border-radius: 20px;
      font-size: 13px;
      cursor: pointer;
      transition: all 0.2s;
    }
    
    .gvkss-option-button:hover {
      background: #dcfce7;
      border-color: #86efac;
    }
    
    .gvkss-chat-input {
      padding: 20px;
      border-top: 1px solid #e2e8f0;
      display: flex;
      gap: 12px;
    }
    
    .gvkss-chat-input input {
      flex: 1;
      padding: 12px 16px;
      border: 1px solid #e2e8f0;
      border-radius: 24px;
      font-size: 14px;
      outline: none;
      transition: border-color 0.2s;
    }
    
    .gvkss-chat-input input:focus {
      border-color: #22c55e;
    }
    
    .gvkss-chat-input button {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background: #22c55e;
      border: none;
      color: white;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.2s;
    }
    
    .gvkss-chat-input button:hover:not(:disabled) {
      background: #16a34a;
      transform: scale(1.05);
    }

    .gvkss-application-form {
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 12px;
      padding: 20px;
      margin: 16px 0;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .gvkss-form-title {
      margin: 0 0 16px 0;
      color: #166534;
      font-size: 16px;
      text-align: center;
    }

    .gvkss-form-group {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .gvkss-form-label {
      font-size: 13px;
      font-weight: 600;
      color: #374151;
    }

    .gvkss-form-input {
      padding: 10px 12px;
      border: 1px solid #d1d5db;
      border-radius: 8px;
      font-size: 14px;
      outline: none;
      transition: border-color 0.2s;
    }

    .gvkss-form-input:focus {
      border-color: #22c55e;
      box-shadow: 0 0 0 3px rgba(34, 197, 94, 0.1);
    }

    .gvkss-form-textarea {
      padding: 10px 12px;
      border: 1px solid #d1d5db;
      border-radius: 8px;
      font-size: 14px;
      outline: none;
      transition: border-color 0.2s;
      resize: vertical;
      min-height: 60px;
    }

    .gvkss-form-textarea:focus {
      border-color: #22c55e;
      box-shadow: 0 0 0 3px rgba(34, 197, 94, 0.1);
    }

    .gvkss-submit-button {
      background: #22c55e;
      color: white;
      border: none;
      padding: 12px 20px;
      border-radius: 8px;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s;
      margin-top: 8px;
    }

    .gvkss-submit-button:hover {
      background: #16a34a;
      transform: translateY(-1px);
    }

    .gvkss-submit-button:active {
      transform: translateY(0);
    }

    /* Moving shadow animation for the button */
    #gvkss-chat-button::before {
      content: '';
      position: absolute;
      top: -8px;
      left: -8px;
      right: -8px;
      bottom: -8px;
      border-radius: 50%;
      background: linear-gradient(45deg, #22c55e, #16a34a, #15803d, #22c55e);
      background-size: 400% 400%;
      animation: movingShadow 3s ease-in-out infinite;
      z-index: -1;
      opacity: 0.3;
    }

    #gvkss-chat-button:hover::before {
      animation-duration: 1.5s;
      opacity: 0.5;
    }
    
    @media (max-width: 480px) {
      #gvkss-chat-popup {
        width: calc(100vw - 60px);
        right: 30px;
        left: 30px;
      }
    }
  `;

  // Chat functionality
  let isOpen = false;
  let messages = [];
  let currentStep = 'welcome';
  let applicationData = {};
  let showForm = false;

  // Initialize chat
  function initChat() {
    messages = [
      {
        id: 1,
        type: 'bot',
        text: 'Hello! 👋 Welcome to GVKSS Internship Bot!',
        timestamp: new Date()
      },
      {
        id: 2,
        type: 'bot',
        text: 'I can help you explore our internship opportunities and apply for positions. What would you like to know?',
        timestamp: new Date()
      },
      {
        id: 3,
        type: 'bot',
        text: 'Choose an option:',
        timestamp: new Date(),
        options: [
          'Show Internships',
          'Learn About GVKSS',
          'Contact Support'
        ]
      }
    ];
    renderChat();
  }

  // Render chat messages
  function renderChat() {
    const messagesContainer = chatPopup.querySelector('.gvkss-chat-messages');
    if (!messagesContainer) return;

    let messagesHTML = messages.map(message => `
      <div class="gvkss-message ${message.type}">
        <div class="gvkss-message-content">
          <div class="gvkss-message-icon ${message.type}">
            ${message.type === 'bot' ? '🤖' : '👤'}
          </div>
          <div class="gvkss-message-text ${message.type}">${message.text}</div>
        </div>
        ${message.options ? `
          <div class="gvkss-message-options">
            ${message.options.map(option => `
              <button class="gvkss-option-button" onclick="handleOptionClick('${option}')">
                ${option}
              </button>
            `).join('')}
          </div>
        ` : ''}
        <div style="font-size: 11px; color: #94a3b8; margin-top: 4px;">
          ${message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </div>
      </div>
    `).join('');

    // Add application form if needed
    if (showForm) {
      messagesHTML += `
        <div class="gvkss-application-form">
          <h3 class="gvkss-form-title">📝 Internship Application Form</h3>
          
          <div class="gvkss-form-group">
            <label class="gvkss-form-label">Full Name *</label>
            <input class="gvkss-form-input" type="text" name="fullName" required />
          </div>
          
          <div class="gvkss-form-group">
            <label class="gvkss-form-label">Email *</label>
            <input class="gvkss-form-input" type="email" name="email" required />
          </div>
          
          <div class="gvkss-form-group">
            <label class="gvkss-form-label">Phone Number *</label>
            <input class="gvkss-form-input" type="tel" name="phone" required />
          </div>
          
          <div class="gvkss-form-group">
            <label class="gvkss-form-label">University/College *</label>
            <input class="gvkss-form-input" type="text" name="university" required />
          </div>
          
          <div class="gvkss-form-group">
            <label class="gvkss-form-label">Expected Graduation Year *</label>
            <input class="gvkss-form-input" type="text" name="graduationYear" placeholder="e.g., 2025" required />
          </div>
          
          <div class="gvkss-form-group">
            <label class="gvkss-form-label">Technical Skills *</label>
            <textarea class="gvkss-form-textarea" name="skills" placeholder="e.g., Python, JavaScript, React, Design tools..." required></textarea>
          </div>
          
          <div class="gvkss-form-group">
            <label class="gvkss-form-label">Why are you interested in this internship? *</label>
            <textarea class="gvkss-form-textarea" name="motivation" placeholder="Brief motivation statement..." required></textarea>
          </div>
          
          <button class="gvkss-submit-button" onclick="submitApplication()">Submit Application</button>
        </div>
      `;
    }

    messagesContainer.innerHTML = messagesHTML;
  }

  // Handle option clicks
  window.handleOptionClick = function(option) {
    if (currentStep === 'selecting_position') {
      applicationData.position = option;
      showApplicationForm();
    } else if (currentStep === 'viewing_internship') {
      if (option === 'Apply Now') {
        applicationData.position = applicationData.selectedInternship;
        showApplicationForm();
      } else if (option === 'View Other Internships') {
        showInternshipOptions();
        currentStep = 'welcome';
      } else if (option === 'Back to Menu') {
        currentStep = 'welcome';
        const botMessage = {
          id: Date.now(),
          type: 'bot',
          text: 'What would you like to do?',
          timestamp: new Date(),
          options: ['Show Internships', 'Learn About GVKSS', 'Start Application']
        };
        messages.push(botMessage);
        renderChat();
      }
    } else {
      // Handle regular option clicks
      if (option === 'Show Internships') {
        showInternshipOptions();
      } else if (option === 'Learn About GVKSS') {
        showCompanyInfo();
      } else if (option === 'Contact Support') {
        showContactInfo();
      } else if (option === 'Start Application') {
        startApplication();
      } else if (option.includes('Development') || option.includes('Design') || option.includes('Data Science') || option.includes('Cybersecurity')) {
        showInternshipDetails(option);
      } else {
        handleUserMessage(option);
      }
    }
  };

  // Submit application function
  window.submitApplication = function() {
    const form = document.querySelector('.gvkss-application-form');
    const formData = new FormData(form);
    
    const application = {
      position: applicationData.position,
      fullName: formData.get('fullName'),
      email: formData.get('email'),
      phone: formData.get('phone'),
      university: formData.get('university'),
      graduationYear: formData.get('graduationYear'),
      skills: formData.get('skills'),
      motivation: formData.get('motivation')
    };

    // Submit application
    const botMessage = {
      id: Date.now(),
      type: 'bot',
      text: `🎉 **Application Submitted Successfully!**

📋 **Application Details:**
- **Position:** ${application.position}
- **Name:** ${application.fullName}
- **Email:** ${application.email}
- **Phone:** ${application.phone}
- **University:** ${application.university}
- **Graduation Year:** ${application.graduationYear}

💡 **Skills:** ${application.skills}
🎯 **Motivation:** ${application.motivation}

📧 **Next Steps:**
Our team will review your application and contact you within 3-5 business days. You'll receive a confirmation email at ${application.email}.

Thank you for your interest in GVKSS internship program!`,
      timestamp: new Date(),
      options: ['Show Other Internships', 'Learn About GVKSS', 'Contact Support']
    };
    messages.push(botMessage);
    showForm = false;
    currentStep = 'welcome';
    applicationData = {};
    renderChat();
  };

  // Handle user messages
  function handleUserMessage(message) {
    if (!message.trim()) return;

    // Add user message
    const userMessage = {
      id: Date.now(),
      type: 'user',
      text: message,
      timestamp: new Date()
    };
    messages.push(userMessage);
    renderChat();

    // Bot response
    setTimeout(() => {
      handleBotResponse(message);
    }, 1000);
  }

  // Handle bot responses
  function handleBotResponse(userMessage) {
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('internship') || lowerMessage.includes('show')) {
      showInternshipOptions();
    } else if (lowerMessage.includes('gvkss') || lowerMessage.includes('company')) {
      showCompanyInfo();
    } else if (lowerMessage.includes('contact') || lowerMessage.includes('support')) {
      showContactInfo();
    } else if (lowerMessage.includes('apply') || lowerMessage.includes('application')) {
      startApplication();
    } else {
      showDefaultResponse();
    }
  }

  function showInternshipOptions() {
    const botMessage = {
      id: Date.now(),
      type: 'bot',
      text: '🎯 Here are our available internship positions:',
      timestamp: new Date(),
      options: [
        'Full-Stack Web Development',
        'Mobile App Development', 
        'UI/UX Design & Prototyping',
        'Data Science & Machine Learning',
        'Cybersecurity & Ethical Hacking'
      ]
    };
    messages.push(botMessage);
    renderChat();
  }

  function showInternshipDetails(internshipName) {
    const descriptions = {
      'Full-Stack Web Development': {
        description: 'Build complete web applications using modern technologies like React, Node.js, and databases. Work on real projects and learn full-stack development.',
        duration: '3-6 months',
        stipend: 'Competitive',
        skills: 'HTML, CSS, JavaScript, React, Node.js'
      },
      'Mobile App Development': {
        description: 'Create mobile applications for iOS and Android platforms. Learn mobile development frameworks and app store deployment.',
        duration: '3-6 months',
        stipend: 'Competitive',
        skills: 'React Native, Flutter, Mobile UI/UX'
      },
      'UI/UX Design & Prototyping': {
        description: 'Design beautiful user interfaces and create interactive prototypes. Learn design tools and user experience principles.',
        duration: '3-6 months',
        stipend: 'Competitive',
        skills: 'Figma, Adobe XD, Design Principles'
      },
      'Data Science & Machine Learning': {
        description: 'Work with data analysis, machine learning models, and AI applications. Gain hands-on experience with real datasets.',
        duration: '3-6 months',
        stipend: 'Competitive',
        skills: 'Python, Pandas, Scikit-learn, ML'
      },
      'Cybersecurity & Ethical Hacking': {
        description: 'Learn about network security, penetration testing, and ethical hacking techniques. Work on security assessments.',
        duration: '3-6 months',
        stipend: 'Competitive',
        skills: 'Network Security, Penetration Testing, Tools'
      }
    };

    const internship = descriptions[internshipName];
    const botMessage = {
      id: Date.now(),
      type: 'bot',
      text: `**${internshipName}**\n\n📝 **Description:** ${internship.description}\n\n⏱️ **Duration:** ${internship.duration}\n💰 **Stipend:** ${internship.stipend}\n🛠️ **Skills:** ${internship.skills}`,
      timestamp: new Date(),
      options: ['Apply Now', 'View Other Internships', 'Back to Menu']
    };
    messages.push(botMessage);
    currentStep = 'viewing_internship';
    applicationData.selectedInternship = internshipName;
    renderChat();
  }

  function showCompanyInfo() {
    const botMessage = {
      id: Date.now(),
      type: 'bot',
      text: `🏢 **GVKSS** is a leading technology company specializing in innovative solutions. We offer exciting internship opportunities where students can work on real-world projects, learn from industry experts, and gain valuable experience in cutting-edge technologies.`,
      timestamp: new Date(),
      options: ['Show Internships', 'Start Application', 'Contact Support']
    };
    messages.push(botMessage);
    renderChat();
  }

  function showContactInfo() {
    const botMessage = {
      id: Date.now(),
      type: 'bot',
      text: `📞 **Contact Information:**
      
🌐 Website: www.gvkss.com
📧 Email: gvkssceo@gvkss.com
📱 Phone: +91 7441 143 143
📍 Location: Plot no. 109, Road No.3, Brindhavan Colony, Gurramguda, Hyderabad - 501 510, Telangana, India.`,
      timestamp: new Date(),
      options: ['Show Internships', 'Learn About GVKSS', 'Start Application']
    };
    messages.push(botMessage);
    renderChat();
  }

  function startApplication() {
    const botMessage = {
      id: Date.now(),
      type: 'bot',
      text: '📝 Great! Let\'s start your internship application. First, which internship position are you interested in?',
      timestamp: new Date(),
      options: [
        'Full-Stack Web Development',
        'Mobile App Development',
        'UI/UX Design & Prototyping', 
        'Data Science & Machine Learning',
        'Cybersecurity & Ethical Hacking'
      ]
    };
    messages.push(botMessage);
    currentStep = 'selecting_position';
    renderChat();
  }

  function showApplicationForm() {
    showForm = true;
    const botMessage = {
      id: Date.now(),
      type: 'bot',
      text: `Perfect! You've selected **${applicationData.position}**. Please fill out the application form below:`,
      timestamp: new Date()
    };
    messages.push(botMessage);
    renderChat();
  }

  function showDefaultResponse() {
    const botMessage = {
      id: Date.now(),
      type: 'bot',
      text: "I'm here to help you with internship opportunities at GVKSS. You can ask me to show internships, learn about the company, or start an application. What would you like to do?",
      timestamp: new Date(),
      options: ['Show Internships', 'Learn About GVKSS', 'Start Application']
    };
    messages.push(botMessage);
    renderChat();
  }

  // Toggle chat
  function toggleChat() {
    isOpen = !isOpen;
    if (isOpen) {
      chatPopup.style.display = 'flex';
      if (messages.length === 0) {
        initChat();
      }
    } else {
      chatPopup.style.display = 'none';
      showForm = false;
      currentStep = 'welcome';
      applicationData = {};
    }
  }

  // Event listeners
  floatingButton.addEventListener('click', toggleChat);
  floatingButton.addEventListener('mouseenter', () => {
    floatingButton.style.transform = 'scale(1.1)';
    floatingButton.style.boxShadow = '0 6px 25px rgba(34, 197, 94, 0.4)';
  });
  floatingButton.addEventListener('mouseleave', () => {
    floatingButton.style.transform = 'scale(1)';
    floatingButton.style.boxShadow = '0 4px 20px rgba(34, 197, 94, 0.3)';
  });

  // Build chat popup
  chatPopup.innerHTML = `
    <div class="gvkss-chat-header">
      <div style="display: flex; align-items: center; gap: 8px; font-weight: 600;">
        🤖 <span>GVKSS Internship Bot</span>
      </div>
      <button onclick="toggleChat()" style="background: none; border: none; color: white; cursor: pointer; padding: 4px; border-radius: 4px;">
        ✕
      </button>
    </div>
    <div class="gvkss-chat-messages"></div>
    <form class="gvkss-chat-input" onsubmit="event.preventDefault(); handleUserMessage(this.querySelector('input').value); this.querySelector('input').value='';">
      <input type="text" placeholder="Type your message..." />
      <button type="submit">📤</button>
    </form>
  `;

  // Assemble widget
  widgetContainer.appendChild(chatPopup);
  widgetContainer.appendChild(floatingButton);

  // Add to page
  document.head.appendChild(style);
  document.body.appendChild(widgetContainer);

  // Initialize
  initChat();
})();
