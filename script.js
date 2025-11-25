document.addEventListener('DOMContentLoaded', () => {
    // Initialize AOS Animation Library
    AOS.init({
        duration: 800,
        offset: 100,
        once: true,
        easing: 'ease-out-cubic'
    });

    // Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(11, 17, 32, 0.95)';
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
        } else {
            navbar.style.background = 'rgba(11, 17, 32, 0.8)';
            navbar.style.boxShadow = 'none';
        }
    });

    // Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // Smooth Scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Bar Chart Animation
    const bars = document.querySelectorAll('.bar');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                bars.forEach((bar, index) => {
                    setTimeout(() => {
                        bar.style.height = bar.getAttribute('style').split(':')[1];
                    }, index * 200);
                });
            }
        });
    }, { threshold: 0.5 });

    const chart = document.querySelector('.bar-chart');
    if (chart) observer.observe(chart);

    // AI Chatbot with Gemini Integration
    const chatbotToggle = document.getElementById('chatbotToggle');
    const chatbot = document.getElementById('chatbot');
    const chatbotClose = document.getElementById('chatbotClose');
    const chatbotInput = document.getElementById('chatbotInput');
    const chatbotSend = document.getElementById('chatbotSend');
    const chatbotMessages = document.getElementById('chatbotMessages');

    // Gemini AI Configuration
    const GEMINI_API_KEY = 'AIzaSyCHVsJGY4tmUqqRT8jEmFUEN79C8AlNCbI';
    const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent';

    // Portfolio Context
    const portfolioContext = `You are an AI assistant for Jaya Surya E's portfolio. 

PROFESSIONAL SUMMARY:
Market Analyst & GTM Strategist with 2+ years experience in B2B lead generation, competitive intelligence, and PE research.

CURRENT ROLE (Sep 2024 - Present):
Accion Labs - Market Analyst
- Generated 50+ enterprise leads in NA & SEA
- Improved lead-to-meeting conversion by 25%
- Driving international market expansion

PREVIOUS (May-Aug 2024):
Subex Ltd - Consultant Marketing
- Regional lead generation for India & SEA
- Enterprise sales support

SKILLS:
CRM: HubSpot, ZoomInfo, Apollo.io, Seamless.ai, Lusha, LinkedIn Sales Nav
Market Intel: Crunchbase, PitchBook, Statista, Gartner, SimilarWeb, Tracxn
Analytics: Excel Advanced, Power BI, Tableau

PROJECT:
Email Automation for Lead Generation using Power Automate AI Agents
- Automated lead qualification & scoring
- AI-powered personalization
- 40% increase in response rates

EDUCATION:
MBA Marketing & HR - SJIB Institute (2022)
B.Sc Computer Science - Karpagam Academy (2020)

CONTACT:
Email: jaysurya0825@gmail.com
LinkedIn: https://www.linkedin.com/in/jay-surya-e-5795b3221
Location: Bangalore, India

Answer professionally and concisely.`;

    // Toggle chatbot
    if (chatbotToggle) {
        chatbotToggle.addEventListener('click', () => {
            chatbot.classList.add('active');
        });
    }

    if (chatbotClose) {
        chatbotClose.addEventListener('click', () => {
            chatbot.classList.remove('active');
        });
    }

    // Send message
    async function sendMessage() {
        const message = chatbotInput.value.trim();
        if (!message) return;

        addMessage(message, 'user');
        chatbotInput.value = '';

        const typingDiv = addTypingIndicator();

        try {
            if (GEMINI_API_KEY === 'YOUR_GEMINI_API_KEY_HERE') {
                setTimeout(() => {
                    removeTypingIndicator(typingDiv);
                    const response = generateSimpleResponse(message);
                    addMessage(response, 'bot');
                }, 800);
                return;
            }

            const response = await callGeminiAI(message);
            removeTypingIndicator(typingDiv);
            addMessage(response, 'bot');
        } catch (error) {
            console.error('AI Error:', error);
            removeTypingIndicator(typingDiv);
            const fallback = generateSimpleResponse(message);
            addMessage(fallback, 'bot');
        }
    }

    // Call Gemini AI
    async function callGeminiAI(userMessage) {
        const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{
                    parts: [{
                        text: `${portfolioContext}\n\nUser: ${userMessage}\n\nAssistant:`
                    }]
                }],
                generationConfig: {
                    temperature: 0.7,
                    maxOutputTokens: 500
                }
            })
        });

        if (!response.ok) throw new Error('API Error');
        const data = await response.json();
        return data.candidates[0].content.parts[0].text;
    }

    // Simple fallback responses
    function generateSimpleResponse(message) {
        const msg = message.toLowerCase();

        if (msg.includes('experience') || msg.includes('work')) {
            return "Jaya has 2+ years as a Market Analyst. Currently at Accion Labs (Sep 2024-Present) driving international expansion with 50+ enterprise leads in NA & SEA, 25% conversion improvement. Previously at Subex Ltd (May-Aug 2024) as Marketing Consultant.";
        }
        if (msg.includes('skill') || msg.includes('tool')) {
            return "Jaya's expertise includes CRM tools (HubSpot, ZoomInfo, Apollo.io, Seamless.ai, Lusha, LinkedIn Sales Nav), Market Intelligence (Crunchbase, PitchBook, Statista, Gartner, SimilarWeb, Tracxn), and Analytics (Excel Advanced, Power BI, Tableau).";
        }
        if (msg.includes('project') || msg.includes('automation')) {
            return "Jaya built an Email Automation system for Lead Generation using Power Automate AI Agents with automated qualification, AI personalization, real-time CRM sync, achieving 40% higher response rates.";
        }
        if (msg.includes('education') || msg.includes('mba')) {
            return "Jaya holds an MBA in Marketing & HR from SJIB Institute (2022) and B.Sc Computer Science from Karpagam Academy (2020).";
        }
        if (msg.includes('contact') || msg.includes('email') || msg.includes('reach')) {
            return "Contact Jaya at jaysurya0825@gmail.com or LinkedIn: https://www.linkedin.com/in/jay-surya-e-5795b3221. Based in Bangalore, India.";
        }
        if (msg.includes('hello') || msg.includes('hi')) {
            return "Hello! 👋 I'm Jaya's AI assistant. Ask me about his experience, skills, projects, or how to contact him!";
        }
        return "I can help with Jaya's experience, skills, projects, education, or contact info. What would you like to know?";
    }

    if (chatbotSend) {
        chatbotSend.addEventListener('click', sendMessage);
    }

    if (chatbotInput) {
        chatbotInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') sendMessage();
        });
    }

    // Quick buttons
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('quick-btn')) {
            chatbotInput.value = e.target.getAttribute('data-question');
            sendMessage();
        }
    });

    function addMessage(text, type) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${type}-message`;

        const avatar = document.createElement('div');
        avatar.className = 'message-avatar';
        avatar.innerHTML = type === 'bot' ? '<i class="fas fa-robot"></i>' : '<i class="fas fa-user"></i>';

        const content = document.createElement('div');
        content.className = 'message-content';
        content.innerHTML = `<p>${text}</p>`;

        messageDiv.appendChild(avatar);
        messageDiv.appendChild(content);
        chatbotMessages.appendChild(messageDiv);
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    }

    function addTypingIndicator() {
        const typing = document.createElement('div');
        typing.className = 'message bot-message';
        typing.id = 'typing';

        const avatar = document.createElement('div');
        avatar.className = 'message-avatar';
        avatar.innerHTML = '<i class="fas fa-robot"></i>';

        const content = document.createElement('div');
        content.className = 'message-content';
        content.innerHTML = '<p>Thinking...</p>';

        typing.appendChild(avatar);
        typing.appendChild(content);
        chatbotMessages.appendChild(typing);
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
        return typing;
    }

    function removeTypingIndicator(typing) {
        if (typing && typing.parentNode) {
            typing.parentNode.removeChild(typing);
        }
    }
});
