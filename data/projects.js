export const projectList = [
  {
  title: "SiteForge",
  slug: "siteforge",
  seoTitle: "SiteForge – AI Website Builder",
  description: "An AI website builder that generates website code from natural language prompts using OpenRouter, the MERN stack and a live sandbox preview.",

  longDescription: "SiteForge is my full-stack AI website builder for turning a plain-language request into a live website preview. A React frontend sends the prompt to an Express and Node.js REST API, which uses OpenRouter to request website code from large language models (LLMs). The generated code runs in an isolated sandbox so users can view the result without running it directly in the application. JWT authentication and MongoDB support account and project management. The project connects generative AI with backend API design, sandbox execution and a practical frontend workflow.",

  image: "/images/siteforge.jpeg",
  imageAlt: "SiteForge interface showing a website generation prompt and live storefront preview",

  github: "https://github.com/YUVRAJSINGH3112/SiteForge",

  live: "https://siteforge-client.onrender.com/",

  tags: [
    "MERN Stack",
    "AI/GenAI",
    "OpenRouter API",
    "LLM Integration",
    "React.js",
    "Node.js",
    "MongoDB",
    "Express.js",
    "Sandbox Execution",
    "JWT Authentication"
  ],

  features: [
    "AI-powered website generation using natural language prompts",
    "OpenRouter API integration for intelligent code generation",
    "Dynamic website generation based on user requirements",
    "Sandbox-based website execution and live preview",
    "Secure user authentication using JWT",
    "Full-stack architecture with React.js and Node.js",
    "REST API integration between frontend and backend",
    "MongoDB database integration for application data"
  ],

  functionality: [
    "Accepts natural language prompts from users",
    "Sends user requirements to the backend through REST APIs",
    "Backend communicates with OpenRouter API to generate website code",
    "Processes AI-generated code and prepares it for sandbox execution",
    "Runs generated websites in an isolated sandbox environment",
    "Provides users with a live preview of generated websites",
    "Handles user registration and login using JWT authentication",
    "Stores and manages application data using MongoDB and Mongoose",
    "Connects frontend, backend, database, and AI services into one workflow"
  ],

  isFeatured: true,
  type: "personal"
},
{
  title: "AlertX",
  slug: "alertx",
  seoTitle: "AlertX – Real-Time Accident Detection",
  description: "An accident detection and emergency alert project using mobile motion sensors, WebSockets and live geolocation for nearby responders.",
  longDescription: "AlertX explores how mobile accelerometer data and real-time backend communication can support accident detection and emergency response. When the device detects unusual motion or a possible crash, the application triggers an alert through a WebSocket connection. Its location-based notification workflow targets hospitals and police within a 10 km radius. Separate user and responder dashboards display the alert and live location. The project combines sensor analysis, geolocation filtering and a persistent client-server connection to demonstrate an automated emergency notification workflow.",
  image: "/images/AlertX.webp",
  imageAlt: "Map with location markers illustrating AlertX's location-based emergency alerts",
  github: "https://github.com/YUVRAJSINGH3112/accident-detection",
  live: "https://alertx.vercel.app",
  tags: [
    "AI",
    "Real-time",
    "WebSockets",
    "Geolocation",
    "Emergency Tech",
    "Sensor Data"
  ],
  
  features: [
    "Accident detection using mobile accelerometer and motion analysis",
    "Real-time alert system powered by WebSockets",
    "Automatic live location sharing with authorities",
    "10km radius-based smart emergency notification system",
    "Dual dashboard for users and emergency responders",
    "Instant emergency trigger without manual input",
    "Low-latency communication for faster response time"
  ],
  
  functionality: [
    "Continuously monitors user motion using accelerometer data",
    "Detects abnormal spikes or crash patterns",
    "Triggers an emergency event upon detection",
    "Sends real-time alerts via WebSocket to backend server",
    "Filters and notifies nearby hospitals and police within 10km radius",
    "Displays user’s live location on authority dashboard",
    "Enables responders to track and reach the user quickly"
  ],
  
  isFeatured: true,
  type: "personal"
},
{
  title: "FoodEase",
  slug: "foodease",
  seoTitle: "FoodEase – AWS Food Ordering Platform",
  description: "A full-stack food ordering application with Express REST APIs, JWT authentication, MongoDB Atlas and AWS deployment via GitHub Actions.",
  
  longDescription:
    "FoodEase is a cloud-based full-stack food ordering project where users can browse restaurants, explore menus, place orders and manage their profiles. The React frontend communicates with an Express REST API backed by MongoDB Atlas, with JWT authentication and role-based access control. The deployment separates frontend hosting on Amazon S3 from backend services on Amazon EC2, using Nginx as a reverse proxy and PM2 to manage backend processes. GitHub Actions automates the deployment workflow. The project demonstrates backend engineering, cloud infrastructure and CI/CD in a complete ordering application.",
  
  image: null,
  imageAlt: null,
  
  github: "",
  live: "",

  tags: [
    "AWS",
    "Cloud",
    "React",
    "Node.js",
    "MongoDB",
    "Express.js",
    "JWT",
    "CI/CD",
    "Scalable Architecture",
    "DevOps"
  ],

  features: [
    "Responsive Swiggy-inspired modern user interface",
    "Secure JWT authentication and authorization",
    "Restaurant and menu browsing system",
    "Cloud-hosted backend on Amazon EC2",
    "Frontend hosted using Amazon S3",
    "Automated deployment with GitHub Actions (CI/CD)",
    "Nginx reverse proxy with PM2 process management",
    "MongoDB Atlas cloud database integration",
    "RESTful API architecture",
    "Highly scalable cloud deployment on AWS"
  ],

  functionality: [
    "Allows users to register and securely log in",
    "Displays restaurants and categorized food menus",
    "Enables users to browse and place food orders",
    "Authenticates users using JWT-based security",
    "Processes client requests through Express REST APIs",
    "Stores application data in MongoDB Atlas",
    "Serves frontend from Amazon S3",
    "Hosts backend services on Amazon EC2",
    "Uses Nginx as a reverse proxy for efficient request routing",
    "Maintains backend processes using PM2",
    "Automatically deploys new code through GitHub Actions CI/CD pipeline",
    "Supports scalable cloud infrastructure for production workloads"
  ],

  skills: [
    "React.js",
    "Node.js",
    "Express.js",
    "MongoDB Atlas",
    "JWT Authentication",
    "REST APIs",
    "AWS EC2",
    "AWS S3",
    "Nginx",
    "PM2",
    "GitHub Actions",
    "CI/CD",
    "Cloud Deployment",
    "DevOps",
    "Scalable Architecture"
  ],

  isFeatured: true,
  type: "personal"
},
{
  title: "Voxera",
  slug: "voxera",
  seoTitle: "Voxera – Agentic AI & Voice Agents",
  description: "An agentic AI platform for building chatbots and voice agents with tool-based actions, RAG knowledge bases and a unified management dashboard.",
  
  longDescription: "Voxera is an agentic AI project designed to help developers create and integrate conversational chatbots and voice agents. Bots can perform tool-based actions and use retrieval-augmented generation (RAG) to answer questions using a custom knowledge base. The voice workflow converts speech to text, processes the query and returns a spoken response, providing an alternative to traditional IVR interactions. A unified dashboard manages multiple bots, conversation history, analytics and model switching. Voxera brings together AI agent orchestration, knowledge retrieval and conversational interfaces in one integration workflow.",

  image: "/images/Voxera.png",
  imageAlt: "Voxera illustration with AI chatbot, voice agent, RAG knowledge base and model switching features",
  github: "",
  live: "https://splendorous-blancmange-eaa8bd.netlify.app/",

  tags: [
    "AI",
    "Agentic AI",
    "RAG",
    "Voice AI",
    "Chatbots",
    "SaaS",
    "WebSockets",
    "Automation"
  ],

  features: [
    "Agentic AI chatbots with tool-based action capabilities",
    "Agentic AI voicebots as a scalable alternative to traditional IVR systems",
    "RAG-powered bots using custom knowledge bases",
    "Plug-and-play chatbot and voicebot integration",
    "One-click AI model switching without additional configuration",
    "Support for multiple AI models",
    "Unified dashboard for managing chat and voice bots",
    "Per-user conversation tracking and session history",
    "Advanced analytics and real-time monitoring",
    "Ability to create, deploy, and manage multiple bots simultaneously"
  ],

  functionality: [
    "Users create a bot using the Voxera platform dashboard",
    "Add a custom knowledge base to enable RAG-based responses",
    "Select or switch AI models with a single click",
    "Integrate the bot into applications using a simple component or API",
    "Chatbots and voicebots interact with users in real time",
    "Voice input is converted to text using speech recognition systems",
    "AI processes queries and generates context-aware responses",
    "Responses are delivered as text or converted into voice output",
    "All interactions are tracked and analyzed in the dashboard",
    "Supports scaling across multiple bots and high user traffic scenarios"
  ],

  isFeatured: true,
  type: "personal"
},
{
  title: "Developer Portfolio",
  slug: "developer-portfolio",
  seoTitle: "Building a Next.js Developer Portfolio",
  description: "A Next.js and React portfolio project featuring server-rendered project pages, responsive layouts, interactive 3D particles and smooth scrolling.",

  longDescription: "This Next.js portfolio is the website I built to present my work as an AI engineer and software developer. The React application uses the Next.js App Router, reusable components and data-driven project pages to organize experience, skills, certifications and project details. Interactive 3D particles, smooth scrolling and theme controls create the visual experience, while server-rendered page content makes the project descriptions and navigation accessible without JavaScript. The project demonstrates frontend development, responsive design, structured metadata and the integration of interactive graphics with a content-focused website.",

  image: "/images/avatar.png",
  imageAlt: "Illustrated portrait of Yuvraj Singh used in his Next.js portfolio",
  github: "https://github.com/YUVRAJSINGH3112/yuvraj_me",
  live: "https://yuvraj-site.netlify.app/",

  tags: [
    "Frontend",
    "React",
    "Next.js",
    "Portfolio",
    "UI/UX",
    "Responsive Design",
    "Animations",
    "Web Development"
  ],

  features: [
    "Modern futuristic glassmorphism UI design",
    "Fully responsive across all screen sizes",
    "Dynamic project showcase with detailed pages",
    "Smooth animations and transitions for better UX",
    "Reusable and modular component architecture",
    "Integrated GitHub and live project links",
    "Dark theme optimized for aesthetics and readability",
    "Fast loading and performance optimized",
    "Custom sections for skills, projects, and achievements"
  ],

  functionality: [
    "Displays developer information, skills, and experience",
    "Showcases projects with detailed descriptions and links",
    "Allows users to explore live demos and GitHub repositories",
    "Implements smooth scrolling and interactive UI elements",
    "Adapts layout dynamically for mobile and desktop devices",
    "Uses reusable components for scalability and maintainability",
    "Handles navigation between sections seamlessly",
    "Optimized for performance and quick loading",
    "Provides a visually engaging experience to visitors"
  ],

  isFeatured: false,
  type: "personal"
},
{
  title: "DonateHub",
  slug: "donatehub",
  seoTitle: "DonateHub – Razorpay Donation Platform",
  description: "A full-stack donation website with Razorpay checkout, online payment methods, campaign management and donation tracking.",

  longDescription: "DonateHub is a donation website project that integrates Razorpay checkout into an online contribution workflow. Donors select a campaign, enter an amount and complete a payment using supported methods such as UPI, cards or net banking. The application handles payment status and confirmation, with transaction records supporting donation history, contribution tracking and campaign management. The project focuses on payment gateway integration, responsive web development and the backend workflow that connects a donor's checkout to the donation record.",

  image: "/images/DonateHub.png",
  imageAlt: "DonateHub donation illustration showing a green heart and Razorpay payment options",
  github: "https://github.com/YUVRAJSINGH3112/Donation-Website-Project",
  live: "",

  tags: [
    "Web Development",
    "Payment Gateway",
    "Razorpay",
    "Full Stack",
    "FinTech",
    "Donations",
    "Secure Payments"
  ],

  features: [
    "Online donations using Razorpay payment gateway integration",
    "Support for multiple payment methods (UPI, cards, net banking, wallets)",
    "Clean and user-friendly donation interface",
    "Real-time payment status and confirmation",
    "Donation history tracking for users",
    "Campaign-based donation system",
    "Responsive design for all devices",
    "Secure transaction handling and validation",
    "Scalable backend for managing donations and users"
  ],

  functionality: [
    "Users browse available donation campaigns",
    "Select a cause and enter donation amount",
    "Initiate payment through Razorpay checkout",
    "Process payment securely via Razorpay gateway",
    "Receive instant payment confirmation",
    "Store transaction details in backend database",
    "Allow users to view their donation history",
    "Enable admins to track and manage donations",
    "Provide analytics on total donations and campaign performance"
  ],

  isFeatured: false,
  type: "personal"
}
];
