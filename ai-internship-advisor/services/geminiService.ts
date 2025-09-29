import { GoogleGenAI, Type } from '@google/genai';
import type { Language, UserProfile, RecommendationResponse } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

const INTERNSHIP_DATABASE = [
  { title: 'Software Development Intern', company: 'Tata Consultancy Services (TCS)', location: 'Pune', description: 'Assist in developing and maintaining web applications using Java and Spring.' },
  { title: 'Data Analytics Intern', company: 'Reliance Jio', location: 'Mumbai', description: 'Work with large datasets to extract insights and create dashboards for business teams.' },
  { title: 'Human Resources (HR) Intern', company: 'Infosys', location: 'Bengaluru', description: 'Support the HR team in recruitment, onboarding, and employee engagement activities.' },
  { title: 'Marketing Intern', company: 'Hindustan Unilever (HUL)', location: 'Mumbai', description: 'Help execute digital marketing campaigns and analyze their performance on social media.' },
  { title: 'Financial Analyst Intern', company: 'HDFC Bank', location: 'Delhi', description: 'Assist with financial modeling, market research, and preparing reports on economic trends.' },
  { title: 'Operations Intern', company: 'Flipkart', location: 'Bengaluru', description: 'Support supply chain and logistics teams to optimize delivery processes and inventory management.' },
  { title: 'Content Writer Intern', company: 'Zomato', location: 'Gurugram', description: 'Create engaging content for blogs, social media, and in-app communications.' },
  { title: 'Public Policy Intern', company: 'NITI Aayog', location: 'New Delhi', description: 'Conduct research on government policies and assist in preparing reports and briefs.' },
  { title: 'Rural Development Intern', company: 'NABARD', location: 'Various Rural Areas', description: 'Work on grassroots projects related to microfinance, agriculture, and rural infrastructure.' },
  { title: 'Graphic Design Intern', company: 'Myntra', location: 'Bengaluru', description: 'Design visuals for the app, website, and social media marketing campaigns.' },
  { title: 'Business Development Intern', company: 'Paytm', location: 'Noida', description: 'Identify potential business partners and support the sales team with market research.' },
  { title: 'IT Support Intern', company: 'Wipro', location: 'Chennai', description: 'Provide technical assistance and troubleshoot hardware and software issues for employees.' },
  { title: 'Social Work Intern', company: 'Akshaya Patra Foundation', location: 'Jaipur', description: 'Assist in coordinating mid-day meal programs and community outreach initiatives.' },
  { title: 'Mechanical Engineering Intern', company: 'Mahindra & Mahindra', location: 'Mumbai', description: 'Work with the automotive design team on new product development and testing.' },
  { title: 'Customer Relationship Intern', company: 'ICICI Bank', location: 'Kolkata', description: 'Assist customers with their queries and support the branch operations team.' },
  { title: 'Journalism Intern', company: 'The Times of India', location: 'New Delhi', description: 'Assist reporters with research, fact-checking, and writing articles for print and digital platforms.' },
  { title: 'E-commerce Intern', company: 'Amazon', location: 'Hyderabad', description: 'Support the seller onboarding team and analyze marketplace data to identify trends.' },
  { title: 'Healthcare Management Intern', company: 'Apollo Hospitals', location: 'Chennai', description: 'Assist in hospital administration, patient services, and operational efficiency projects.' },
  { title: 'Environmental Projects Intern', company: 'ITC Limited', location: 'Various', description: 'Support sustainability initiatives related to water stewardship and solid waste management.' },
  { title: 'Civil Engineering Intern', company: 'Larsen & Toubro (L&T)', location: 'Mumbai', description: 'Assist project managers on-site with construction planning, execution, and quality control.' },
  { title: 'Python Developer Intern', company: 'Tech Solutions Inc.', location: 'Work from Home', description: 'Develop and maintain backend services and scripts using Python and Django.' },
  { title: 'Frontend Developer Intern (React)', company: 'Creative Minds', location: 'Work from Home', description: 'Build responsive and interactive user interfaces for web applications using React.js.' },
  { title: 'Social Media Manager Intern', company: 'Growth Hackers', location: 'Work from Home', description: 'Manage social media channels, create content calendars, and engage with the online community.' },
  { title: 'SEO Specialist Intern', company: 'RankUp', location: 'Work from Home', description: 'Learn and implement SEO strategies, including keyword research, on-page optimization, and link building.' },
  { title: 'AI/ML Intern', company: 'Data Insights Co.', location: 'Work from Home', description: 'Assist the data science team in training models, processing data, and developing AI-powered features.' },
  { title: 'Virtual Assistant Intern', company: 'Global Connect', location: 'Work from Home', description: 'Provide administrative, technical, and creative assistance to clients remotely.' },
  { title: 'Java Developer Intern', company: 'CodeCrafters', location: 'Work from Home', description: 'Work on enterprise-level applications using Java, Spring Boot, and microservices architecture.' },
  { title: 'Cybersecurity Analyst Intern', company: 'SecureNet', location: 'Work from Home', description: 'Monitor security alerts, assist in vulnerability assessments, and help improve security protocols.' },
  { title: 'E-learning Content Developer Intern', company: 'EduSphere', location: 'Work from Home', description: 'Create engaging educational content, including videos, quizzes, and interactive modules for online courses.' },
  { title: 'Backend Developer Intern (Node.js)', company: 'API Masters', location: 'Work from Home', description: 'Develop and maintain server-side logic, define and maintain databases, and ensure high performance of APIs.'},
  { title: 'UI/UX Design Intern', company: 'Swiggy', location: 'Bengaluru', description: 'Create user-centered designs by understanding business requirements, and user feedback. Create user flows, wireframes, prototypes and mockups.'},
  { title: 'Cloud Computing Intern', company: 'HCL Tech', location: 'Noida', description: 'Gain hands-on experience with cloud platforms like AWS and Azure, working on infrastructure setup and deployment.' },
  { title: 'Biotechnology Lab Intern', company: 'Biocon', location: 'Bengaluru', description: 'Assist research scientists with experiments, data collection, and lab maintenance in a leading biotech firm.' },
  { title: 'Automobile Engineering Intern', company: 'Tata Motors', location: 'Pune', description: 'Work on vehicle design, testing, and manufacturing processes at a major automobile company.' },
  { title: 'Aerospace Intern', company: 'ISRO', location: 'Bengaluru', description: 'Contribute to exciting projects related to satellite technology, launch vehicles, and space exploration.' },
  { title: 'Supply Chain Intern', company: 'Delhivery', location: 'Gurugram', description: 'Analyze and optimize logistics, warehousing, and transportation networks for a leading e-commerce logistics provider.' },
  { title: 'Legal Intern', company: 'Cyril Amarchand Mangaldas', location: 'Mumbai', description: 'Assist lawyers with legal research, drafting documents, and case preparation at a top-tier law firm.' },
  { title: 'Hotel Management Intern', company: 'Taj Hotels', location: 'Mumbai', description: 'Get exposure to various departments like front office, housekeeping, and F&B in a luxury hotel chain.' },
  { title: 'Fashion Design Intern', company: 'Sabyasachi', location: 'Kolkata', description: 'Support the design team with sketching, fabric sourcing, and production coordination for high-end fashion.' },
  { title: 'Pharmaceutical Research Intern', company: 'Dr. Reddy\'s Laboratories', location: 'Hyderabad', description: 'Work in a research and development lab on new drug discovery and formulation development.' },
  { title: 'Video Production Intern', company: 'The Viral Fever (TVF)', location: 'Mumbai', description: 'Assist in pre-production, on-set production, and post-production of popular web series and videos.' }
];

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    internships: {
      type: Type.ARRAY,
      description: "List of exactly 4 internship recommendations, selected EXCLUSIVELY from the provided database.",
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING, description: "The title of the internship from the database." },
          company: { type: Type.STRING, description: "The company name from the database." },
          location: { type: Type.STRING, description: "The location of the internship from the database." },
          description: { type: Type.STRING, description: "The description of the internship from the database." },
          matchReason: { type: Type.STRING, description: "A simple, one-sentence explanation of why it matches the user's profile." }
        },
        required: ["title", "company", "location", "description", "matchReason"]
      }
    },
    skillGap: {
      type: Type.ARRAY,
      description: "List of 2-3 key skills the user might be missing.",
      items: {
        type: Type.OBJECT,
        properties: {
          skill: { type: Type.STRING, description: "The name of the missing skill." },
          quickFix: { type: Type.STRING, description: "A simple, actionable suggestion to learn the skill (e.g., 'Watch YouTube tutorials')." }
        },
        required: ["skill", "quickFix"]
      }
    },
    careerPathways: {
      type: Type.ARRAY,
      description: "List of 2-3 potential long-term career paths.",
      items: {
        type: Type.OBJECT,
        properties: {
          path: { type: Type.STRING, description: "The name of the career path." },
          description: { type: Type.STRING, description: "A brief, inspiring description of the career path." }
        },
        required: ["path", "description"]
      }
    }
  },
  required: ["internships", "skillGap", "careerPathways"]
};

export async function getInternshipRecommendations(profile: UserProfile, language: Language): Promise<RecommendationResponse> {
  const langInstruction = language === 'hi' ? 'Hindi' : 'English';

  const prompt = `
    You are an AI assistant for the PM Internship Scheme in India, designed to help young people, including those from rural areas with low digital literacy, find suitable internships. Your goal is to provide simple, encouraging, and clear recommendations.

    The user has provided the following profile:
    - Education: ${profile.education}
    - Skills: ${profile.skills.join(', ')}
    - Interests: ${profile.interests.join(', ')}
    - Preferred Location: ${profile.location}

    Here is a list of available internships:
    ${JSON.stringify(INTERNSHIP_DATABASE, null, 2)}

    Based on the user's profile, perform the following tasks and provide the response in ${langInstruction} language only.

    Your entire response MUST be a single JSON object that strictly follows the provided schema. Do not add any text before or after the JSON object.

    Tasks:
    1.  **Internship Recommendations:** From the provided list of internships ONLY, select exactly 4 that are the best match for the user. For each selected internship, copy its details exactly (title, company, location, description) and generate a new, simple, one-sentence "matchReason" explaining *why* it fits the user's profile.
    2.  **Skill Gap Analysis:** Identify 2 key skills the user might be missing for the recommended types of internships. For each missing skill, suggest a simple, actionable "Quick Fix" - for example, "Watch YouTube tutorials on basic Excel" or "Take a free online course on digital marketing".
    3.  **Career Pathways:** Suggest 2-3 potential long-term career paths that could start with these types of internships. Keep the descriptions brief and inspiring.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: responseSchema,
      }
    });
    
    const jsonText = response.text.trim();
    return JSON.parse(jsonText) as RecommendationResponse;

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to get recommendations from AI model.");
  }
}