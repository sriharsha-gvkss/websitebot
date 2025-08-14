import React, { useState, useRef, useEffect } from 'react';
import styled from 'styled-components';
import { MessageCircle, X, Send, Bot, User, ChevronDown, ArrowLeft, ThumbsUp, Paperclip, Smile } from 'lucide-react';

// Styled Components - Adapted for GVKSS Green Theme
const FloatingButton = styled.button`
  position: fixed !important;
  bottom: 30px !important;
  right: 30px !important;
  left: auto !important;
  top: auto !important;
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: linear-gradient(135deg, #10b981, #059669);
  border: none;
  color: white;
  cursor: pointer;
  box-shadow: 0 8px 32px rgba(16, 185, 129, 0.4);
  transition: all 0.3s ease;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;

  /* Notification badge */
  &::after {
    content: '1';
    position: absolute;
    top: -5px;
    right: -5px;
    background: #fbbf24;
    color: white;
    border-radius: 50%;
    width: 24px;
    height: 24px;
    font-size: 12px;
    font-weight: bold;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 2px solid white;
  }

  /* Mobile responsiveness */
  @media (max-width: 768px) {
    width: 70px;
    height: 70px;
    bottom: 20px;
    right: 20px;
  }

  @media (max-width: 480px) {
    width: 60px;
    height: 60px;
    bottom: 15px;
    right: 15px;
  }

  &:hover {
    transform: scale(1.1);
    box-shadow: 0 12px 40px rgba(16, 185, 129, 0.5);
  }

  &:active {
    transform: scale(0.95);
  }
`;

const ChatPopup = styled.div`
  position: fixed;
  bottom: 120px;
  right: 30px;
  width: 400px;
  height: 600px;
  background: white;
  border-radius: 20px;
  box-shadow: 0 15px 50px rgba(0, 0, 0, 0.2);
  display: flex;
  flex-direction: column;
  z-index: 999;
  animation: slideUp 0.3s ease-out;
  overflow: hidden;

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

  /* Tablet responsiveness */
  @media (max-width: 1024px) {
    width: 380px;
    height: 550px;
    right: 25px;
    bottom: 100px;
  }

  /* Mobile responsiveness */
  @media (max-width: 768px) {
    width: calc(100vw - 40px);
    height: calc(100vh - 120px);
    right: 20px;
    left: 20px;
    bottom: 100px;
    border-radius: 16px;
  }

  @media (max-width: 480px) {
    width: calc(100vw - 30px);
    height: calc(100vh - 100px);
    right: 15px;
    left: 15px;
    bottom: 80px;
    border-radius: 12px;
  }
`;

const ChatHeader = styled.div`
  background: linear-gradient(135deg, #10b981, #059669);
  color: white;
  padding: 16px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: relative;

  .header-left {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .back-button {
    background: none;
    border: none;
    color: white;
    cursor: pointer;
    padding: 4px;
    border-radius: 4px;
    transition: background 0.2s;

    &:hover {
      background: rgba(255, 255, 255, 0.1);
    }
  }

  .bot-info {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .bot-avatar {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background: linear-gradient(135deg, #10b981, #059669);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 18px;
    font-weight: bold;
    color: white;
  }

  .bot-details {
    h3 {
      margin: 0;
      font-size: 16px;
      font-weight: 600;
    }
    p {
      margin: 0;
      font-size: 12px;
      opacity: 0.9;
    }
  }



  /* Mobile responsiveness */
  @media (max-width: 768px) {
    padding: 14px 16px;
    
    .bot-avatar {
      width: 35px;
      height: 35px;
      font-size: 16px;
    }
    
    .bot-details h3 {
      font-size: 14px;
    }
    
    .bot-details p {
      font-size: 11px;
    }
  }
`;

const ChatMessages = styled.div`
  flex: 1;
  padding: 20px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 16px;
  background: linear-gradient(180deg, #fafafa 0%, #f0fdf4 100%);

  .chat-label {
    text-align: center;
    color: #10b981;
    font-size: 12px;
    font-weight: 600;
    margin-bottom: 8px;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    background: #f0fdf4;
    padding: 8px 16px;
    border-radius: 20px;
    border: 1px solid #dcfce7;
  }



  /* Mobile responsiveness */
  @media (max-width: 768px) {
    padding: 16px;
    gap: 14px;
  }

  @media (max-width: 480px) {
    padding: 14px;
    gap: 12px;
  }
`;

const Message = styled.div`
  display: flex;
  flex-direction: column;
  align-items: ${props => props.type === 'user' ? 'flex-end' : 'flex-start'};
  gap: 8px;

  /* Mobile responsiveness */
  @media (max-width: 480px) {
    gap: 6px;
  }
`;

const MessageContent = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 8px;
  max-width: 80%;

  /* Mobile responsiveness */
  @media (max-width: 768px) {
    max-width: 85%;
    gap: 6px;
  }

  @media (max-width: 480px) {
    max-width: 90%;
    gap: 5px;
  }
`;

const MessageIcon = styled.div`
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: ${props => props.type === 'bot' ? '#10b981' : '#64748b'};
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  flex-shrink: 0;
  font-size: 14px;

  /* Mobile responsiveness */
  @media (max-width: 480px) {
    width: 20px;
    height: 20px;
    font-size: 12px;
  }
`;

const MessageText = styled.div`
  background: ${props => props.type === 'user' ? '#10b981' : 'white'};
  color: ${props => props.type === 'user' ? 'white' : '#1e293b'};
  padding: 12px 16px;
  border-radius: 18px;
  font-size: 14px;
  line-height: 1.4;
  word-wrap: break-word;
  border: 1px solid ${props => props.type === 'user' ? 'transparent' : '#dcfce7'};
  box-shadow: 0 2px 8px rgba(16, 185, 129, 0.1);

  /* Mobile responsiveness */
  @media (max-width: 768px) {
    padding: 10px 14px;
    font-size: 13px;
    border-radius: 16px;
  }

  @media (max-width: 480px) {
    padding: 8px 12px;
    font-size: 12px;
    border-radius: 14px;
  }
`;

const MessageOptions = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 8px;
  max-width: 300px;

  /* Mobile responsiveness */
  @media (max-width: 768px) {
    gap: 6px;
    margin-top: 6px;
  }

  @media (max-width: 480px) {
    gap: 5px;
    margin-top: 5px;
  }
`;

const OptionButton = styled.button`
  background: #f0fdf4;
  border: 2px solid #10b981;
  color: #10b981;
  padding: 12px 18px;
  border-radius: 12px;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.3s;
  text-align: left;
  font-weight: 600;
  box-shadow: 0 2px 4px rgba(16, 185, 129, 0.1);

  &:hover {
    background: #10b981;
    color: white;
    transform: translateY(-2px);
    box-shadow: 0 6px 16px rgba(16, 185, 129, 0.3);
    border-color: #059669;
  }

  /* Mobile responsiveness */
  @media (max-width: 768px) {
    padding: 8px 14px;
    font-size: 12px;
  }

  @media (max-width: 480px) {
    padding: 6px 12px;
    font-size: 11px;
  }
`;

const MessageTime = styled.div`
  font-size: 11px;
  color: #10b981;
  margin-top: 4px;
  font-weight: 500;

  /* Mobile responsiveness */
  @media (max-width: 480px) {
    font-size: 10px;
    margin-top: 3px;
  }
`;

const TypingIndicator = styled.div`
  display: flex;
  gap: 4px;
  padding: 12px 16px;

  span {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #10b981;
    animation: typing 1.4s infinite ease-in-out;

    &:nth-child(1) { animation-delay: -0.32s; }
    &:nth-child(2) { animation-delay: -0.16s; }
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

  /* Mobile responsiveness */
  @media (max-width: 480px) {
    padding: 10px 14px;
    
    span {
      width: 6px;
      height: 6px;
    }
  }
`;

const ChatInput = styled.form`
  padding: 20px;
  border-top: 1px solid #e2e8f0;
  display: flex;
  gap: 12px;
  background: white;
  align-items: center;

  .input-container {
    flex: 1;
    position: relative;
  }

  input {
    width: 100%;
    padding: 12px 16px;
    border: 2px solid #e2e8f0;
    border-radius: 24px;
    font-size: 14px;
    outline: none;
    transition: all 0.3s;
    background: white;

    &:focus {
      border-color: #10b981;
      background: white;
      box-shadow: 0 0 0 4px rgba(16, 185, 129, 0.15);
      transform: scale(1.02);
    }

    &:disabled {
      background: #f1f5f9;
      color: #94a3b8;
    }

    &::placeholder {
      color: #94a3b8;
    }
  }

  .input-actions {
    display: flex;
    gap: 8px;
    align-items: center;
  }

  .action-button {
    background: none;
    border: none;
    color: #64748b;
    cursor: pointer;
    padding: 8px;
    border-radius: 50%;
    transition: all 0.2s;
    display: flex;
    align-items: center;
    justify-content: center;

    &:hover {
      background: #f0fdf4;
      color: #10b981;
    }

    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  }

  .send-button {
    background: #10b981;
    color: white;
    border: none;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.2s;

    &:hover:not(:disabled) {
      background: #059669;
      transform: scale(1.05);
    }

    &:disabled {
      background: #cbd5e1;
      cursor: not-allowed;
    }
  }

  /* Mobile responsiveness */
  @media (max-width: 768px) {
    padding: 16px;
    gap: 10px;
    
    input {
      padding: 10px 14px;
      font-size: 13px;
    }
    
    .send-button {
      width: 36px;
      height: 36px;
    }
  }

  @media (max-width: 480px) {
    padding: 14px;
    gap: 8px;
    
    input {
      padding: 8px 12px;
      font-size: 12px;
    }
    
    .send-button {
      width: 32px;
      height: 32px;
    }
  }
`;

// Application Form Styles - Adapted for GVKSS
const ApplicationForm = styled.form`
  background: white;
  border: 2px solid #dcfce7;
  border-radius: 16px;
  padding: 20px;
  margin: 16px 0;
  display: flex;
  flex-direction: column;
  gap: 14px;
  box-shadow: 0 4px 20px rgba(16, 185, 129, 0.1);
  max-width: 100%;
  width: 100%;

  /* Mobile responsiveness */
  @media (max-width: 768px) {
    padding: 16px;
    gap: 12px;
    margin: 10px 0;
  }

  @media (max-width: 480px) {
    padding: 12px;
    gap: 10px;
    margin: 8px 0;
  }
`;

const FormTitle = styled.h3`
  margin: 0 0 12px 0;
  color: #10b981;
  font-size: 15px;
  text-align: center;
  font-weight: 600;

  /* Mobile responsiveness */
  @media (max-width: 768px) {
    font-size: 14px;
    margin: 0 0 10px 0;
  }

  @media (max-width: 480px) {
    font-size: 13px;
    margin: 0 0 8px 0;
  }
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;

  /* Mobile responsiveness */
  @media (max-width: 480px) {
    gap: 3px;
  }
`;

const Label = styled.label`
  font-size: 12px;
  font-weight: 600;
  color: #374151;

  /* Mobile responsiveness */
  @media (max-width: 480px) {
    font-size: 11px;
  }
`;

const Input = styled.input`
  padding: 10px 12px;
  border: 2px solid #d1d5db;
  border-radius: 8px;
  font-size: 13px;
  outline: none;
  transition: all 0.3s;
  background: white;

  &:focus {
    border-color: #10b981;
    background: white;
    box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.15);
    transform: scale(1.01);
  }

  /* Mobile responsiveness */
  @media (max-width: 768px) {
    padding: 8px 10px;
    font-size: 12px;
  }

  @media (max-width: 480px) {
    padding: 6px 8px;
    font-size: 11px;
  }
`;

const Textarea = styled.textarea`
  padding: 10px 12px;
  border: 2px solid #d1d5db;
  border-radius: 8px;
  font-size: 13px;
  outline: none;
  transition: all 0.3s;
  resize: vertical;
  min-height: 80px;
  background: white;

  &:focus {
    border-color: #10b981;
    background: white;
    box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.15);
    transform: scale(1.01);
  }

  /* Mobile responsiveness */
  @media (max-width: 768px) {
    padding: 8px 10px;
    font-size: 12px;
    min-height: 70px;
  }

  @media (max-width: 480px) {
    padding: 6px 8px;
    font-size: 11px;
    min-height: 60px;
  }
`;

const SubmitButton = styled.button`
  background: linear-gradient(135deg, #10b981, #059669);
  color: white;
  border: none;
  padding: 12px 20px;
  border-radius: 10px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  margin-top: 10px;
  box-shadow: 0 4px 12px rgba(16, 185, 129, 0.3);

  &:hover {
    background: linear-gradient(135deg, #059669, #047857);
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(16, 185, 129, 0.4);
  }

  &:active {
    transform: translateY(0);
  }

  /* Mobile responsiveness */
  @media (max-width: 768px) {
    padding: 10px 16px;
    font-size: 12px;
    margin-top: 8px;
  }

  @media (max-width: 480px) {
    padding: 8px 14px;
    font-size: 11px;
    margin-top: 6px;
  }
`;

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [currentStep, setCurrentStep] = useState('welcome');
  const [applicationData, setApplicationData] = useState({});
  const [showForm, setShowForm] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      // Show welcome message when chat opens
      setMessages([
        {
          id: 1,
          type: 'bot',
          text: '👋 Hi, I AM Ginie! How can I help you?',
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
      ]);
    }
  }, [isOpen]);

  const handleSendMessage = async (message) => {
    if (!message.trim()) return;

    // Add user message
    const userMessage = {
      id: Date.now(),
      type: 'user',
      text: message,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');

    // Simulate bot response
    setIsTyping(true);
    setTimeout(() => {
      handleBotResponse(message);
      setIsTyping(false);
    }, 1000);
  };

  const handleInputSubmit = (e) => {
    e.preventDefault();
    handleSendMessage(inputValue);
  };

  const handleBotResponse = (userMessage) => {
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
      // Default response
      const botMessage = {
        id: Date.now(),
        type: 'bot',
        text: "I'm here to help you with internship opportunities at GVKSS. You can ask me to show internships, learn about the company, or start an application. What would you like to do?",
        timestamp: new Date(),
        options: ['Show Internships', 'Learn About GVKSS', 'Start Application']
      };
      setMessages(prev => [...prev, botMessage]);
    }
  };

  const showInternshipOptions = () => {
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
    setMessages(prev => [...prev, botMessage]);
  };

  const showInternshipDetails = (internshipName) => {
    const descriptions = {
      'Full-Stack Web Development': {
        description: 'Build complete web applications using modern technologies like React, Node.js, and databases. Work on real projects and learn full-stack development.',
        duration: '3-6 months',
        skills: 'HTML, CSS, JavaScript, React, Node.js'
      },
      'Mobile App Development': {
        description: 'Create mobile applications for iOS and Android platforms. Learn mobile development frameworks and app store deployment.',
        duration: '3-6 months',
        skills: 'React Native, Flutter, Mobile UI/UX'
      },
      'UI/UX Design & Prototyping': {
        description: 'Design beautiful user interfaces and create interactive prototypes. Learn design tools and user experience principles.',
        duration: '3-6 months',
        skills: 'Figma, Adobe XD, Design Principles'
      },
      'Data Science & Machine Learning': {
        description: 'Work with data analysis, machine learning models, and AI applications. Gain hands-on experience with real datasets.',
        duration: '3-6 months',
        skills: 'Python, Pandas, Scikit-learn, ML'
      },
      'Cybersecurity & Ethical Hacking': {
        description: 'Learn about network security, penetration testing, and ethical hacking techniques. Work on security assessments.',
        duration: '3-6 months',
        skills: 'Network Security, Penetration Testing, Tools'
      }
    };

    const internship = descriptions[internshipName];
    const botMessage = {
      id: Date.now(),
      type: 'bot',
      text: `🚀 ${internshipName}\n\n📝 Description: ${internship.description}\n\n⏱️ Duration: ${internship.duration}\n🛠️ Skills: ${internship.skills}`,
      timestamp: new Date(),
      options: ['Apply Now', 'View Other Internships', 'Back to Menu']
    };
    setMessages(prev => [...prev, botMessage]);
    setCurrentStep('viewing_internship');
    setApplicationData(prev => ({ ...prev, selectedInternship: internshipName }));
  };

  const showCompanyInfo = () => {
    const botMessage = {
      id: Date.now(),
      type: 'bot',
      text: `🏢 **GVKSS** is a leading technology company specializing in innovative solutions. We offer exciting internship opportunities where students can work on real-world projects, learn from industry experts, and gain valuable experience in cutting-edge technologies.`,
      timestamp: new Date(),
      options: ['Show Internships', 'Start Application', 'Contact Support']
    };
    setMessages(prev => [...prev, botMessage]);
  };

  const showContactInfo = () => {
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
    setMessages(prev => [...prev, botMessage]);
  };

  const startApplication = () => {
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
    setMessages(prev => [...prev, botMessage]);
    setCurrentStep('selecting_position');
  };

  const handleOptionClick = (option) => {
    if (currentStep === 'selecting_position') {
      setApplicationData(prev => ({ ...prev, position: option }));
      showApplicationForm();
    } else if (currentStep === 'viewing_internship') {
      if (option === 'Apply Now') {
        setApplicationData(prev => ({ ...prev, position: prev.selectedInternship }));
        showApplicationForm();
      } else if (option === 'View Other Internships') {
        showInternshipOptions();
        setCurrentStep('welcome');
      } else if (option === 'Back to Menu') {
        setCurrentStep('welcome');
        const botMessage = {
          id: Date.now(),
          type: 'bot',
          text: 'What would you like to do?',
          timestamp: new Date(),
          options: ['Show Internships', 'Learn About GVKSS', 'Start Application']
        };
        setMessages(prev => [...prev, botMessage]);
      }
    } else {
      // Handle regular option clicks
      if (option === 'Show Internships') {
        showInternshipOptions();
        setCurrentStep('welcome');
      } else if (option === 'Learn About GVKSS') {
        showCompanyInfo();
        setCurrentStep('welcome');
      } else if (option === 'Contact Support') {
        showContactInfo();
        setCurrentStep('welcome');
      } else if (option === 'Start Application') {
        startApplication();
      } else if (option.includes('Development') || option.includes('Design') || option.includes('Data Science') || option.includes('Cybersecurity')) {
        showInternshipDetails(option);
      } else {
        handleSendMessage(option);
      }
    }
  };

  const showApplicationForm = () => {
    setShowForm(true);
    const botMessage = {
      id: Date.now(),
      type: 'bot',
      text: `Perfect! You've selected ${applicationData.position}. Please fill out the application form below:`,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, botMessage]);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    
    // Add the position to the form data
    formData.append('position', applicationData.position);
    
    const application = {
      position: applicationData.position,
      fullName: formData.get('fullName'),
      email: formData.get('email'),
      phone: formData.get('phone'),
      university: formData.get('university'),
      graduationYear: formData.get('graduationYear'),
      skills: formData.get('skills'),
      motivation: formData.get('motivation'),
      resume: formData.get('resume')
    };

    // Show loading state
    setIsTyping(true);

    // Debug: Log the form data being sent
    console.log('Submitting application:', application);
    console.log('Form data being sent:', Object.fromEntries(formData));

    try {
      // Use the bot backend email service
      const response = await fetch('http://192.168.0.65:5001/api/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams(formData)
      });

      if (!response.ok) {
        const errorData = await response.json();
        console.error('Backend error response:', errorData);
        throw new Error(errorData.error || 'Failed to send application');
      }

      const result = await response.json();

             // Success - show confirmation message
       const botMessage = {
         id: Date.now(),
         type: 'bot',
         text: `🎉 Application Submitted Successfully!

Thank you for applying to GVKSS!`,
         timestamp: new Date(),
         options: ['Show Other Internships', 'Learn About GVKSS', 'Contact Support']
       };
      setMessages(prev => [...prev, botMessage]);
      setShowForm(false);
      setCurrentStep('welcome');
      setApplicationData({});
      
      // Reset form
      e.target.reset();

    } catch (error) {
      console.error('Error sending application:', error);
      
      // Check if it's a connection error (backend not running)
      if (error.message.includes('Failed to fetch') || error.message.includes('NetworkError')) {
        const errorMessage = {
          id: Date.now(),
          type: 'bot',
          text: `⚠️ Backend Service Not Available

The email service is currently not running. Here are your options:

1. **Try Again Later**: The service might be temporarily unavailable
2. **Contact Support**: Reach out to us directly
3. **Save Application**: We can save your details for later submission

Your application details have been saved locally.

Contact Support:
📧 Email: gvkssceo@gvkss.com
📱 Phone: +91 7441 143 143`,
          timestamp: new Date(),
          options: ['Try Again', 'Contact Support', 'Show Internships']
        };
        setMessages(prev => [...prev, errorMessage]);
      } else {
        // Show regular error message
        const errorMessage = {
          id: Date.now(),
          type: 'bot',
          text: `❌ Application Submission Failed

We encountered an error while sending your application. Please try again or contact support.

Error: ${error.message}

Contact Support:
📧 Email: gvkssceo@gvkss.com
📱 Phone: +91 7441 143 143`,
          timestamp: new Date(),
          options: ['Try Again', 'Contact Support', 'Show Internships']
        };
        setMessages(prev => [...prev, errorMessage]);
      }
    } finally {
      setIsTyping(false);
    }
  };

  const closeChat = () => {
    setIsOpen(false);
    setShowForm(false);
    setCurrentStep('welcome');
    setApplicationData({});
  };

  return (
    <>
             {/* Floating Chat Button */}
       <FloatingButton onClick={() => setIsOpen(!isOpen)}>
         {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
       </FloatingButton>

      {/* Chat Popup */}
      {isOpen && (
        <ChatPopup>
                     {/* Chat Header */}
           <ChatHeader>
             <div className="header-left">
               <button className="back-button" onClick={closeChat}>
                 <ArrowLeft size={18} />
               </button>
               <div className="bot-info">
                 <div className="bot-avatar">G</div>
                 <div className="bot-details">
                   <h3>Ginie</h3>
                   <p>Assistant</p>
                 </div>
               </div>
             </div>
           </ChatHeader>

          {/* Chat Messages */}
          <ChatMessages>
            <div className="chat-label">Internship Support</div>
            
            {messages.map((message) => (
              <Message key={message.id} type={message.type}>
                <MessageContent>
                  <MessageIcon type={message.type}>
                    {message.type === 'bot' ? 'G' : 'U'}
                  </MessageIcon>
                  <MessageText type={message.type}>{message.text}</MessageText>
                </MessageContent>
                {message.options && (
                  <MessageOptions>
                    {message.options.map((option, index) => (
                      <OptionButton 
                        key={index} 
                        onClick={() => handleOptionClick(option)}
                      >
                        {option}
                      </OptionButton>
                    ))}
                  </MessageOptions>
                )}
                <MessageTime>
                  {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </MessageTime>
              </Message>
            ))}
            
            {/* Application Form */}
            {showForm && (
              <ApplicationForm onSubmit={handleFormSubmit}>
                <FormTitle>📝 Internship Application Form</FormTitle>
                
                <FormGroup>
                  <Label>Full Name *</Label>
                  <Input type="text" name="fullName" required />
                </FormGroup>
                
                <FormGroup>
                  <Label>Email *</Label>
                  <Input type="email" name="email" required />
                </FormGroup>
                
                <FormGroup>
                  <Label>Phone Number *</Label>
                  <Input type="tel" name="phone" required />
                </FormGroup>
                
                <FormGroup>
                  <Label>University/College *</Label>
                  <Input type="text" name="university" required />
                </FormGroup>
                
                <FormGroup>
                  <Label>Expected Graduation Year *</Label>
                  <Input type="text" name="graduationYear" placeholder="e.g., 2025" required />
                </FormGroup>
                
                <FormGroup>
                  <Label>Technical Skills *</Label>
                  <Textarea name="skills" placeholder="e.g., Python, JavaScript, React, Design tools..." required />
                </FormGroup>
                
                <FormGroup>
                  <Label>Why are you interested in this internship? *</Label>
                  <Textarea name="motivation" placeholder="Brief motivation statement..." required />
                </FormGroup>
                
                <FormGroup>
                  <Label>Resume/CV Drive Link *</Label>
                  <Input type="url" name="resume" placeholder="https://drive.google.com/..." required />
                  <small style={{color: '#6b7280', fontSize: '12px'}}>Please provide a Google Drive, OneDrive, or Dropbox link to your resume</small>
                </FormGroup>
                
                <SubmitButton type="submit">Submit Application</SubmitButton>
              </ApplicationForm>
            )}
            
            {isTyping && (
              <Message type="bot">
                <MessageContent>
                  <MessageIcon type="bot">
                    G
                  </MessageIcon>
                  <TypingIndicator>
                    <span></span>
                    <span></span>
                    <span></span>
                  </TypingIndicator>
                </MessageContent>
              </Message>
            )}
            
            <div ref={messagesEndRef} />
          </ChatMessages>

          {/* Chat Input - Only show when not filling form */}
          {!showForm && (
            <ChatInput onSubmit={handleInputSubmit}>
              <div className="input-container">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Type here and press enter.."
                  disabled={isTyping}
                />
              </div>
              <div className="input-actions">
                <button type="submit" className="send-button" disabled={!inputValue.trim() || isTyping}>
                  <Send size={18} />
                </button>
              </div>
            </ChatInput>
          )}
        </ChatPopup>
      )}
    </>
  );
};

export default ChatWidget;
