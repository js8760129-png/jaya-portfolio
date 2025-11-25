// AI Search Functionality with Gemini API
// Note: For production, use a backend proxy. This is a client-side implementation.

const GEMINI_API_KEY = 'AIzaSyCHVsJGY4tmUqqRT8jEmFUEN79C8AlNCbI';
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent';

// Portfolio knowledge base for fallback
const portfolioKnowledge = {
    experience: "Jaya has 2+ years of experience as a Market Analyst. Currently at Accion Labs (Sep 2024-Present), he drives international market expansion, generated 50+ enterprise leads in NA & SEA, and improved lead-to-meeting conversion by 25%. Previously at Subex Ltd (May-Aug 2024) as Consultant - Marketing.",

    skills: "Jaya's expertise includes:\n• CRM & Sales: HubSpot, ZoomInfo, Apollo.io, Seamless.ai, Lusha, LinkedIn Sales Navigator\n• Market Intelligence: Crunchbase, PitchBook, Statista, Gartner, SimilarWeb, Tracxn\n• Analytics: Excel (Advanced), Power BI, Tableau, Portfolio Analysis, Benchmarking",

    projects: "Jaya developed an Email Automation system for Lead Generation using Microsoft Power Automate and AI agents. Key features include:\n• Automated lead qualification & scoring\n• AI-powered email personalization\n• Real-time CRM synchronization\n• Results: 40% increase in response rates",

    education: "Jaya holds an MBA in Marketing & HR from SJIB Institute of Management Studies (2022) and a B.Sc in Computer Science from Karpagam Academy of Higher Education (2020).",

    contact: "You can reach Jaya at:\n• Email: jaysurya0825@gmail.com\n• LinkedIn: https://www.linkedin.com/in/jay-surya-e-5795b3221\n• Location: Bangalore, India",

    current_role: "Jaya is currently working as a Market Analyst at Accion Labs (Sep 2024 - Present), where he focuses on international market expansion, enterprise lead generation, and private equity research.",

    achievements: "Key achievements include:\n• Generated 50+ enterprise leads in North America & Southeast Asia\n• Improved lead-to-meeting conversion rate by 25%\n• Developed AI-powered email automation increasing response rates by 40%\n• Expertise in B2B lead generation and competitive intelligence"
};

// Portfolio context for AI
const portfolioContext = `You are an AI assistant for Jaya Surya E's professional portfolio. 

PROFESSIONAL SUMMARY:
Jaya Surya E is a Market Analyst & GTM Strategist with 2+ years of experience specializing in B2B lead generation, competitive intelligence, and private equity research.

CURRENT ROLE (Sep 2024 - Present):
Accion Labs - Market Analyst
- Generated 50+ enterprise leads in NA & SEA
- Improved lead-to-meeting conversion by 25%
- Driving international market expansion
- Conducting in-depth PE & portfolio company research

PREVIOUS (May-Aug 2024):
Subex Ltd - Consultant Marketing
- Regional lead generation for India & SEA
- Enterprise sales support with product demos

SKILLS:
CRM & Sales: HubSpot, ZoomInfo, Apollo.io, Seamless.ai, Lusha, LinkedIn Sales Navigator
Market Intelligence: Crunchbase, PitchBook, Statista, Gartner, SimilarWeb, Tracxn
Analytics: Excel (Advanced), Power BI, Tableau

FEATURED PROJECT:
Email Automation for Lead Generation using Power Automate AI Agents
- Automated lead qualification & scoring
- AI-powered email personalization
- Real-time CRM synchronization
- 40% increase in response rates

EDUCATION:
MBA in Marketing & HR - SJIB Institute (2022)
B.Sc Computer Science - Karpagam Academy (2020)

CONTACT:
Email: jaysurya0825@gmail.com
LinkedIn: https://www.linkedin.com/in/jay-surya-e-5795b3221
Location: Bangalore, India

Answer questions professionally and concisely.`;

// Initialize AI Search
document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('aiSearchInput');
    const searchBtn = document.getElementById('aiSearchBtn');
    const searchResults = document.getElementById('aiSearchResults');
    const suggestionBtns = document.querySelectorAll('.suggestion-btn');

    // Search button click
    if (searchBtn) {
        searchBtn.addEventListener('click', performSearch);
    }

    // Enter key press
    if (searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
    }

    // Suggestion buttons
    suggestionBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const query = btn.getAttribute('data-query');
            searchInput.value = query;
            performSearch();
        });
    });

    async function performSearch() {
        const query = searchInput.value.trim();
        if (!query) return;

        // Show loading state
        searchResults.innerHTML = `
            <div class="ai-loading">
                <i class="fas fa-circle-notch fa-spin"></i>
                <p>Searching with AI...</p>
            </div>
        `;
        searchResults.style.display = 'block';

        try {
            // Try Gemini API first
            const response = await callGeminiAPI(query);
            displayResult(response);
        } catch (error) {
            console.log('Using fallback knowledge base:', error.message);
            // Fallback to knowledge base
            const fallbackResponse = generateFallbackResponse(query);
            displayResult(fallbackResponse);
        }
    }

    async function callGeminiAPI(query) {
        const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                contents: [{
                    parts: [{
                        text: `${portfolioContext}\n\nUser Question: ${query}\n\nProvide a helpful, professional answer.`
                    }]
                }],
                generationConfig: {
                    temperature: 0.7,
                    maxOutputTokens: 500,
                }
            })
        });

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            throw new Error(errorData.error?.message || 'API request failed');
        }

        const data = await response.json();
        return data.candidates[0].content.parts[0].text;
    }

    function generateFallbackResponse(query) {
        const lowerQuery = query.toLowerCase();

        // Check for keywords and return relevant information
        if (lowerQuery.includes('experience') || lowerQuery.includes('work') || lowerQuery.includes('job') || lowerQuery.includes('role')) {
            return portfolioKnowledge.experience + "\n\n" + portfolioKnowledge.current_role;
        }

        if (lowerQuery.includes('skill') || lowerQuery.includes('tool') || lowerQuery.includes('technology') || lowerQuery.includes('expertise')) {
            return portfolioKnowledge.skills;
        }

        if (lowerQuery.includes('project') || lowerQuery.includes('automation') || lowerQuery.includes('email')) {
            return portfolioKnowledge.projects;
        }

        if (lowerQuery.includes('education') || lowerQuery.includes('degree') || lowerQuery.includes('mba') || lowerQuery.includes('study') || lowerQuery.includes('university')) {
            return portfolioKnowledge.education;
        }

        if (lowerQuery.includes('contact') || lowerQuery.includes('email') || lowerQuery.includes('reach') || lowerQuery.includes('linkedin') || lowerQuery.includes('connect')) {
            return portfolioKnowledge.contact;
        }

        if (lowerQuery.includes('achievement') || lowerQuery.includes('accomplish') || lowerQuery.includes('success')) {
            return portfolioKnowledge.achievements;
        }

        if (lowerQuery.includes('accion') || lowerQuery.includes('current')) {
            return portfolioKnowledge.current_role;
        }

        // Default comprehensive response
        return `Based on your question about "${query}", here's what you should know about Jaya:\n\n${portfolioKnowledge.experience}\n\n${portfolioKnowledge.achievements}\n\nFor more specific information, try asking about his experience, skills, projects, education, or contact details.`;
    }

    function displayResult(text) {
        searchResults.innerHTML = `
            <div class="ai-result">
                <div class="ai-result-header">
                    <i class="fas fa-brain"></i>
                    <span>AI Response</span>
                </div>
                <div class="ai-result-content">
                    ${formatResponse(text)}
                </div>
                <div class="ai-result-footer">
                    <i class="fas fa-info-circle"></i>
                    <span>Powered by AI Knowledge Base</span>
                </div>
            </div>
        `;
    }

    function formatResponse(text) {
        // Convert markdown-style formatting and line breaks to HTML
        let formatted = text
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.*?)\*/g, '<em>$1</em>')
            .replace(/•/g, '<br>•')
            .replace(/\n\n/g, '</p><p>')
            .replace(/\n/g, '<br>');

        return `<p>${formatted}</p>`;
    }
});
