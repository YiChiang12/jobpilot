import type { EmailNotification, Workspace } from "./models";

export interface Persona {
  id: string;
  workspace: Workspace;
  emails: EmailNotification[];
  industry: string;
  color: string;
  email: string;
}

// ─── Alex Morgan · Product Analyst ───────────────────────────────────────────
const alexWorkspace: Workspace = {
  profile: {
    sample: true,
    name: "Alex Morgan",
    target: "Product Analyst",
    location: "New York, NY",
    summary: "Cornell Tech graduate with experience in product analytics and business intelligence. Passionate about using data to drive product decisions and improve user outcomes. Strong track record of translating complex datasets into clear, actionable recommendations for cross-functional teams.",
    skills: ["SQL", "Python", "Data Visualization", "User Research", "Excel", "A/B Testing"],
    experience: [
      { company: "Spotify", role: "Product Analytics Intern", period: "May – Aug 2025", description: "Analyzed engagement metrics for the Discover Weekly algorithm, identifying a 12% drop in skip rates when personalizing by time-of-day. Built Tableau dashboards used by the product team in quarterly reviews." },
      { company: "Deloitte", role: "Business Analyst", period: "Jul 2023 – Jul 2024", description: "Supported three consulting engagements across retail and healthcare clients. Built SQL-driven reporting models and presented findings to senior stakeholders, contributing to a process change that saved a client $1.4M annually." },
    ],
    education: [
      { school: "Cornell Tech", degree: "M.S. Information Systems", year: "2026" },
      { school: "University of Michigan", degree: "B.S. Statistics", year: "2023" },
    ],
  },
  jobs: [
    { id: "northstar", title: "Associate Product Analyst", company: "Northstar Labs", location: "New York, NY", arrangement: "Hybrid", description: "Help the product team measure adoption, build dashboards, and turn customer behavior into clear recommendations. You'll own reporting on core product metrics and work directly with PMs and engineers to scope experiments.", qualifications: ["SQL", "Python", "Data Visualization", "Excel", "A/B Testing"], requiredQualifications: ["SQL", "Data Visualization"], preferredQualifications: ["Python", "A/B Testing"], contactName: "Sarah Chen", contactTitle: "Technical Recruiter", contactUrl: "https://www.linkedin.com/in/sarah-chen", sample: true },
    { id: "forma", title: "Product Operations Associate", company: "Forma", location: "Remote", arrangement: "Remote", description: "Support product launches, synthesize user feedback, and partner with cross-functional teams to improve product operations.", qualifications: ["User Research", "Excel", "Data Visualization", "Project Management", "Stakeholder Communication"], requiredQualifications: ["User Research", "Project Management"], preferredQualifications: ["Data Visualization"], contactName: "Marcus Lee", contactTitle: "HR Coordinator", contactUrl: "https://www.linkedin.com/in/marcus-lee-hr", sample: true },
    { id: "layers", title: "Junior Business Analyst", company: "Layers", location: "Brooklyn, NY", arrangement: "On-site", description: "Translate business questions into analysis and make reporting accessible across the organization.", qualifications: ["SQL", "Excel", "Tableau", "Stakeholder Communication"], requiredQualifications: ["SQL", "Excel"], preferredQualifications: ["Tableau"], contactName: "Priya Sharma", contactTitle: "Talent Acquisition", contactUrl: "https://www.linkedin.com/in/priya-sharma-talent", sample: true },
    { id: "glossier", title: "Marketing Analyst", company: "Glossier", location: "New York, NY", arrangement: "Hybrid", description: "Support the growth marketing team with performance analysis, channel attribution, and campaign reporting.", qualifications: ["Data Analysis", "Excel", "A/B Testing", "Communication", "Stakeholder Communication"], requiredQualifications: ["Data Analysis", "A/B Testing"], preferredQualifications: ["Stakeholder Communication"], contactName: "Jamie Torres", contactTitle: "Talent Partner", contactUrl: "https://www.linkedin.com/in/jamie-torres-recruiting", sample: true },
    { id: "sinai", title: "Healthcare Data Analyst", company: "Mount Sinai Health System", location: "New York, NY", arrangement: "On-site", description: "Analyze clinical and operational data to improve patient outcomes and resource allocation.", qualifications: ["SQL", "Python", "Data Visualization", "Excel", "Machine Learning"], requiredQualifications: ["SQL", "Python", "Data Visualization"], preferredQualifications: ["Machine Learning"], contactName: "Dr. Rachel Kim", contactTitle: "Research Program Coordinator", contactUrl: "https://www.linkedin.com/in/rachel-kim-sinai", sample: true },
    { id: "figma-ux", title: "UX Researcher", company: "Figma", location: "Remote", arrangement: "Remote", description: "Plan and execute user research to inform Figma's product strategy.", qualifications: ["User Research", "Figma", "Data Analysis", "Communication", "A/B Testing"], requiredQualifications: ["User Research", "Communication"], preferredQualifications: ["Figma", "A/B Testing"], contactName: "Nina Patel", contactTitle: "Recruiting Lead", contactUrl: "https://www.linkedin.com/in/nina-patel-figma", sample: true },
    { id: "hubspot", title: "Content Strategist", company: "HubSpot", location: "Boston, MA", arrangement: "Hybrid", description: "Develop and execute content strategies that drive organic growth and customer education.", qualifications: ["Communication", "Data Analysis", "A/B Testing", "Stakeholder Communication", "Project Management"], requiredQualifications: ["Communication", "Project Management"], preferredQualifications: ["A/B Testing", "Data Analysis"], contactName: "Tom Wallace", contactTitle: "Talent Specialist", contactUrl: "https://www.linkedin.com/in/tom-wallace-hubspot", sample: true },
    { id: "mckinsey", title: "Operations Analyst", company: "McKinsey & Company", location: "New York, NY", arrangement: "Hybrid", description: "Join McKinsey's Operations Practice to help clients transform their core processes.", qualifications: ["SQL", "Excel", "Data Analysis", "Stakeholder Communication", "Project Management", "Python"], requiredQualifications: ["Excel", "Data Analysis", "Stakeholder Communication"], preferredQualifications: ["SQL", "Python"], contactName: "Amanda Foster", contactTitle: "Campus Recruiter", contactUrl: "https://www.linkedin.com/in/amanda-foster-mckinsey", sample: true },
  ],
  applications: [
    { jobId: "northstar", status: "Applied", updatedAt: new Date(Date.now() - 4 * 86400000).toISOString(), notes: "" },
    { jobId: "forma", status: "Interviewing", updatedAt: new Date(Date.now() - 5 * 86400000).toISOString(), notes: "First round interview confirmed for Tuesday 2 PM ET." },
    { jobId: "layers", status: "Saved", updatedAt: new Date().toISOString(), notes: "" },
    { jobId: "glossier", status: "Applied", updatedAt: new Date(Date.now() - 3 * 86400000).toISOString(), notes: "" },
    { jobId: "sinai", status: "Saved", updatedAt: new Date().toISOString(), notes: "" },
  ],
};

const alexEmails: EmailNotification[] = [
  { id: "email-northstar", from: "recruiting@northstarlabs.com", subject: "Next Steps — Associate Product Analyst at Northstar Labs", preview: "Hi Alex, thank you for applying. We were impressed by your background and would love to schedule a first-round interview with our product team this week...", jobId: "northstar", detectedStatus: "Interviewing", receivedAt: new Date(Date.now() - 2 * 86400000).toISOString(), applied: false },
  { id: "email-glossier", from: "talent@glossier.com", subject: "Your Application — Marketing Analyst at Glossier", preview: "Hi Alex, we appreciate your interest in Glossier. After careful consideration, we have decided to move forward with other candidates at this time...", jobId: "glossier", detectedStatus: "Rejected", receivedAt: new Date(Date.now() - 1 * 86400000).toISOString(), applied: false },
  { id: "email-forma", from: "noreply@greenhouse.io", subject: "Interview Scheduled — Product Operations Associate at Forma", preview: "Hi Alex, congratulations on advancing to the interview stage at Forma. Your first interview is confirmed for next Tuesday at 2:00 PM ET...", jobId: "forma", detectedStatus: "Interviewing", receivedAt: new Date(Date.now() - 5 * 86400000).toISOString(), applied: true },
];

// ─── Jordan Kim · Software Engineer ──────────────────────────────────────────
const jordanWorkspace: Workspace = {
  profile: {
    sample: true,
    name: "Jordan Kim",
    target: "Frontend Engineer",
    location: "San Francisco, CA",
    summary: "CS graduate with a focus on building fast, accessible web applications. Experienced with React and TypeScript across consumer and developer-tools products. Comfortable owning features end-to-end — from API design to pixel-level UI polish — and comfortable working in fast-moving teams with high code-review standards.",
    skills: ["React", "TypeScript", "JavaScript", "Node.js", "GraphQL", "CSS", "Git", "Jest"],
    experience: [
      { company: "Coinbase", role: "Frontend Engineer Intern", period: "Jun – Aug 2025", description: "Built a real-time transaction status component used by 2M+ users. Reduced page load time by 18% by lazy-loading heavy chart dependencies. Shipped fully accessible keyboard navigation to the wallet dashboard." },
      { company: "Palantir", role: "Software Engineer Intern", period: "Jun – Aug 2024", description: "Developed internal tooling for the data-pipeline monitoring dashboard using React and D3. Collaborated with platform engineers to instrument end-to-end latency metrics surfaced in the ops console." },
    ],
    education: [
      { school: "UC Berkeley", degree: "B.S. Computer Science", year: "2026" },
    ],
  },
  jobs: [
    { id: "stripe-fe", title: "Frontend Engineer", company: "Stripe", location: "San Francisco, CA", arrangement: "Hybrid", description: "Build the web surfaces that millions of businesses use to manage their payments, billing, and financial data. You'll work on Stripe Dashboard — a complex, data-dense product that must feel fast and clear at any scale.", qualifications: ["React", "TypeScript", "CSS", "GraphQL", "Jest", "Accessibility"], requiredQualifications: ["React", "TypeScript", "CSS"], preferredQualifications: ["GraphQL", "Accessibility"], contactName: "Lena Park", contactTitle: "Engineering Recruiter", contactUrl: "https://www.linkedin.com/in/lena-park-stripe", sample: true },
    { id: "figma-swe", title: "Software Engineer, Editor", company: "Figma", location: "San Francisco, CA", arrangement: "Hybrid", description: "Work on Figma's core editor — one of the most technically demanding canvas applications on the web. You'll tackle rendering performance, real-time collaboration, and complex interaction models.", qualifications: ["JavaScript", "TypeScript", "React", "WebGL", "Performance Optimization", "CSS"], requiredQualifications: ["JavaScript", "TypeScript"], preferredQualifications: ["WebGL", "Performance Optimization"], contactName: "Chris Yao", contactTitle: "Technical Recruiter", contactUrl: "https://www.linkedin.com/in/chris-yao-figma", sample: true },
    { id: "airbnb-fe", title: "Frontend Engineer, Guest Experience", company: "Airbnb", location: "Remote", arrangement: "Remote", description: "Own the search and discovery experience for Airbnb's guest-facing web product. Work on performance-critical rendering, A/B experiments, and accessibility improvements that affect tens of millions of bookings.", qualifications: ["React", "TypeScript", "JavaScript", "A/B Testing", "CSS", "Jest"], requiredQualifications: ["React", "TypeScript", "JavaScript"], preferredQualifications: ["A/B Testing"], contactName: "Maya Robinson", contactTitle: "University Recruiter", contactUrl: "https://www.linkedin.com/in/maya-robinson-airbnb", sample: true },
    { id: "vercel-platform", title: "Software Engineer, Platform", company: "Vercel", location: "Remote", arrangement: "Remote", description: "Build the infrastructure and developer experience that powers hundreds of thousands of Next.js deployments. You'll work on the CLI, build pipeline, and edge network tooling.", qualifications: ["Node.js", "TypeScript", "React", "Git", "DevOps", "GraphQL"], requiredQualifications: ["Node.js", "TypeScript"], preferredQualifications: ["DevOps", "GraphQL"], contactName: "Sam Torres", contactTitle: "Recruiter", contactUrl: "https://www.linkedin.com/in/sam-torres-vercel", sample: true },
    { id: "linear-fe", title: "Software Engineer", company: "Linear", location: "Remote", arrangement: "Remote", description: "Help build Linear's product — the fastest project management tool for software teams. The team is small, the bar is high, and every engineer ships product.", qualifications: ["React", "TypeScript", "GraphQL", "CSS", "Performance Optimization", "Node.js"], requiredQualifications: ["React", "TypeScript", "GraphQL"], preferredQualifications: ["Performance Optimization"], contactName: "Kai Nakamura", contactTitle: "Hiring Manager", contactUrl: "https://www.linkedin.com/in/kai-nakamura-linear", sample: true },
    { id: "notion-swe", title: "Frontend Engineer, Core Product", company: "Notion", location: "San Francisco, CA", arrangement: "Hybrid", description: "Build the block editor and collaborative features used by millions of teams worldwide. You'll work on real-time sync, rich-text rendering, and cross-platform consistency.", qualifications: ["React", "TypeScript", "JavaScript", "CSS", "Jest", "WebSockets"], requiredQualifications: ["React", "TypeScript", "JavaScript"], preferredQualifications: ["WebSockets", "Jest"], contactName: "Priya Kapoor", contactTitle: "Engineering Recruiter", contactUrl: "https://www.linkedin.com/in/priya-kapoor-notion", sample: true },
  ],
  applications: [
    { jobId: "stripe-fe", status: "Interviewing", updatedAt: new Date(Date.now() - 3 * 86400000).toISOString(), notes: "Technical screen passed. System design round next week." },
    { jobId: "figma-swe", status: "Applied", updatedAt: new Date(Date.now() - 6 * 86400000).toISOString(), notes: "" },
    { jobId: "airbnb-fe", status: "Saved", updatedAt: new Date().toISOString(), notes: "" },
    { jobId: "linear-fe", status: "Applied", updatedAt: new Date(Date.now() - 2 * 86400000).toISOString(), notes: "" },
    { jobId: "notion-swe", status: "Saved", updatedAt: new Date().toISOString(), notes: "" },
  ],
};

const jordanEmails: EmailNotification[] = [
  { id: "email-stripe", from: "recruiting@stripe.com", subject: "Interview Invitation — Frontend Engineer at Stripe", preview: "Hi Jordan, great news! Your technical screen went well and we'd like to invite you to a system design interview with our infrastructure team next Tuesday...", jobId: "stripe-fe", detectedStatus: "Interviewing", receivedAt: new Date(Date.now() - 3 * 86400000).toISOString(), applied: true },
  { id: "email-linear", from: "hiring@linear.app", subject: "Application Update — Software Engineer at Linear", preview: "Hi Jordan, thank you for applying to Linear. We've reviewed your application and would love to set up a quick intro call with our engineering team this week...", jobId: "linear-fe", detectedStatus: "Interviewing", receivedAt: new Date(Date.now() - 1 * 86400000).toISOString(), applied: false },
  { id: "email-figma-swe", from: "university@figma.com", subject: "Next Steps — Software Engineer, Editor at Figma", preview: "Hi Jordan, thank you for your interest in Figma. After reviewing your application we have decided not to move forward at this time. We encourage you to apply again in the future...", jobId: "figma-swe", detectedStatus: "Rejected", receivedAt: new Date(Date.now() - 2 * 86400000).toISOString(), applied: false },
];

// ─── Priya Patel · Data Scientist ────────────────────────────────────────────
const priyaWorkspace: Workspace = {
  profile: {
    sample: true,
    name: "Priya Patel",
    target: "Machine Learning Engineer",
    location: "Boston, MA",
    summary: "PhD student in Machine Learning at MIT, specializing in natural language processing and representation learning. Strong publication record with two papers at NeurIPS and one at ICML. Looking to transition into industry to work on large-scale ML systems with real-world impact. Comfortable moving between research and engineering — prototyping ideas quickly and productionizing models carefully.",
    skills: ["Python", "PyTorch", "Machine Learning", "NLP", "SQL", "Data Analysis", "Statistics", "Kubernetes"],
    experience: [
      { company: "Google DeepMind", role: "Research Intern", period: "Jun – Sep 2025", description: "Developed a novel fine-tuning approach for instruction-following models that improved benchmark performance by 7.3% on MMLU. Collaborated with a team of 4 researchers and contributed to an internal paper submitted to ICLR 2026." },
      { company: "Meta AI", role: "Research Intern", period: "Jun – Aug 2024", description: "Worked on efficient attention mechanisms for long-context transformers. Implemented and benchmarked 3 sparse attention variants, contributing results to the LLaMA research roadmap." },
    ],
    education: [
      { school: "MIT", degree: "Ph.D. Computer Science (ML)", year: "2026 (expected)" },
      { school: "IIT Bombay", degree: "B.Tech. Computer Science", year: "2021" },
    ],
  },
  jobs: [
    { id: "openai-ml", title: "Research Engineer", company: "OpenAI", location: "San Francisco, CA", arrangement: "On-site", description: "Work at the frontier of large language model development. You'll implement and evaluate new training techniques, run large-scale experiments, and contribute to both the research agenda and the production systems that serve millions of users.", qualifications: ["Python", "PyTorch", "Machine Learning", "NLP", "Statistics", "Kubernetes", "Distributed Systems"], requiredQualifications: ["Python", "PyTorch", "Machine Learning", "NLP"], preferredQualifications: ["Kubernetes", "Distributed Systems"], contactName: "Emily Zhao", contactTitle: "Research Recruiter", contactUrl: "https://www.linkedin.com/in/emily-zhao-openai", sample: true },
    { id: "databricks-ds", title: "Senior Data Scientist", company: "Databricks", location: "San Francisco, CA", arrangement: "Hybrid", description: "Apply ML and statistical modeling to Databricks' platform data to improve product features, detect anomalies, and generate insights for engineering and product teams.", qualifications: ["Python", "SQL", "Machine Learning", "Statistics", "Data Analysis", "PyTorch"], requiredQualifications: ["Python", "SQL", "Machine Learning", "Statistics"], preferredQualifications: ["PyTorch", "Data Analysis"], contactName: "Alex Huang", contactTitle: "Data Science Recruiter", contactUrl: "https://www.linkedin.com/in/alex-huang-databricks", sample: true },
    { id: "netflix-ds", title: "Machine Learning Engineer, Recommendations", company: "Netflix", location: "Remote", arrangement: "Remote", description: "Build and improve the ML systems behind Netflix's personalization and recommendation engine. Work on model training pipelines, feature engineering, and A/B testing frameworks at massive scale.", qualifications: ["Python", "Machine Learning", "PyTorch", "SQL", "Statistics", "Data Analysis", "A/B Testing"], requiredQualifications: ["Python", "Machine Learning", "SQL"], preferredQualifications: ["PyTorch", "A/B Testing"], contactName: "Janet Wu", contactTitle: "ML Recruiter", contactUrl: "https://www.linkedin.com/in/janet-wu-netflix", sample: true },
    { id: "waymo-ml", title: "ML Engineer, Perception", company: "Waymo", location: "Mountain View, CA", arrangement: "On-site", description: "Develop and deploy perception models for Waymo's autonomous driving system. Work on 3D object detection, sensor fusion, and real-time inference at production scale.", qualifications: ["Python", "PyTorch", "Machine Learning", "Computer Vision", "Statistics", "Kubernetes"], requiredQualifications: ["Python", "PyTorch", "Machine Learning"], preferredQualifications: ["Computer Vision", "Kubernetes"], contactName: "Derek Pham", contactTitle: "Technical Recruiter", contactUrl: "https://www.linkedin.com/in/derek-pham-waymo", sample: true },
    { id: "twosigma-quant", title: "Quantitative Researcher", company: "Two Sigma", location: "New York, NY", arrangement: "On-site", description: "Use statistical modeling and ML to research and develop systematic trading strategies. Work with large financial datasets, build backtesting infrastructure, and collaborate with portfolio managers to bring signals to market.", qualifications: ["Python", "Statistics", "Machine Learning", "SQL", "Data Analysis", "NLP"], requiredQualifications: ["Python", "Statistics", "Machine Learning"], preferredQualifications: ["SQL", "NLP"], contactName: "Laura Bennett", contactTitle: "Quant Recruiter", contactUrl: "https://www.linkedin.com/in/laura-bennett-twosigma", sample: true },
    { id: "anthropic-safety", title: "Research Scientist, Alignment", company: "Anthropic", location: "San Francisco, CA", arrangement: "Hybrid", description: "Conduct research on AI safety and alignment, with a focus on interpretability, robustness, and scalable oversight. Publish externally and contribute to Anthropic's safety roadmap.", qualifications: ["Python", "PyTorch", "Machine Learning", "NLP", "Statistics", "Research"], requiredQualifications: ["Python", "PyTorch", "Machine Learning", "NLP"], preferredQualifications: ["Statistics", "Research"], contactName: "Marcus Hall", contactTitle: "Research Recruiter", contactUrl: "https://www.linkedin.com/in/marcus-hall-anthropic", sample: true },
  ],
  applications: [
    { jobId: "openai-ml", status: "Interviewing", updatedAt: new Date(Date.now() - 4 * 86400000).toISOString(), notes: "Research presentation round scheduled. Preparing a 20-min talk on NeurIPS paper." },
    { jobId: "databricks-ds", status: "Applied", updatedAt: new Date(Date.now() - 5 * 86400000).toISOString(), notes: "" },
    { jobId: "netflix-ds", status: "Saved", updatedAt: new Date().toISOString(), notes: "" },
    { jobId: "anthropic-safety", status: "Applied", updatedAt: new Date(Date.now() - 2 * 86400000).toISOString(), notes: "" },
    { jobId: "waymo-ml", status: "Saved", updatedAt: new Date().toISOString(), notes: "" },
  ],
};

const priyaEmails: EmailNotification[] = [
  { id: "email-openai", from: "recruiting@openai.com", subject: "Research Presentation Round — Research Engineer at OpenAI", preview: "Hi Priya, congratulations on passing the technical screen! We'd like to invite you to present your research to our team. Please prepare a 20-minute talk on a recent project...", jobId: "openai-ml", detectedStatus: "Interviewing", receivedAt: new Date(Date.now() - 4 * 86400000).toISOString(), applied: true },
  { id: "email-anthropic", from: "jobs@anthropic.com", subject: "Application Received — Research Scientist at Anthropic", preview: "Hi Priya, thank you for applying to Anthropic. We've received your application for the Research Scientist, Alignment role and will be in touch soon with next steps...", jobId: "anthropic-safety", detectedStatus: "Applied", receivedAt: new Date(Date.now() - 2 * 86400000).toISOString(), applied: true },
  { id: "email-databricks", from: "talent@databricks.com", subject: "Intro Call — Senior Data Scientist at Databricks", preview: "Hi Priya, I came across your application and would love to connect for a 30-minute intro call to tell you more about the role and learn about your background...", jobId: "databricks-ds", detectedStatus: "Interviewing", receivedAt: new Date(Date.now() - 1 * 86400000).toISOString(), applied: false },
];

// ─── Marcus Thompson · Marketing ─────────────────────────────────────────────
const marcusWorkspace: Workspace = {
  profile: {
    sample: true,
    name: "Marcus Thompson",
    target: "Growth Marketing Manager",
    location: "Chicago, IL",
    summary: "Marketing professional with 3 years of experience driving user acquisition and retention for consumer apps. Skilled at running full-funnel paid campaigns, designing lifecycle email programs, and using data to optimize conversion at every stage. Known for building strong cross-functional relationships with product and engineering to ship marketing integrations quickly.",
    skills: ["Growth Marketing", "SEO", "A/B Testing", "Email Marketing", "SQL", "Google Ads", "Data Analysis", "Copywriting"],
    experience: [
      { company: "Duolingo", role: "Growth Marketing Associate", period: "Jan 2024 – Present", description: "Managed $2M in paid social spend across Meta and TikTok, improving CAC by 22% through creative iteration and audience segmentation. Launched a re-engagement email series that recovered 15% of churned users within 30 days." },
      { company: "Grammarly", role: "Marketing Coordinator", period: "Jul 2022 – Dec 2023", description: "Supported SEO strategy that grew organic traffic by 40% YoY. Coordinated cross-channel campaign launches with design, content, and product teams. Managed influencer partnerships across B2C segments." },
    ],
    education: [
      { school: "Northwestern University", degree: "B.S. Marketing & Communications", year: "2022" },
    ],
  },
  jobs: [
    { id: "spotify-growth", title: "Growth Marketing Manager", company: "Spotify", location: "New York, NY", arrangement: "Hybrid", description: "Drive subscriber growth for Spotify Premium through paid and owned channels. Own campaign strategy, creative briefing, and performance analytics across paid social, search, and lifecycle email.", qualifications: ["Growth Marketing", "A/B Testing", "SQL", "Google Ads", "Data Analysis", "Email Marketing"], requiredQualifications: ["Growth Marketing", "A/B Testing", "Data Analysis"], preferredQualifications: ["SQL", "Google Ads"], contactName: "Tara Osei", contactTitle: "Marketing Recruiter", contactUrl: "https://www.linkedin.com/in/tara-osei-spotify", sample: true },
    { id: "notion-marketing", title: "Brand Marketing Manager", company: "Notion", location: "San Francisco, CA", arrangement: "Hybrid", description: "Define and execute Notion's brand voice across campaigns, content, and partnerships. Collaborate with product and design to tell compelling stories at key product launch moments.", qualifications: ["Copywriting", "Data Analysis", "A/B Testing", "SEO", "Email Marketing", "Stakeholder Communication"], requiredQualifications: ["Copywriting", "Data Analysis"], preferredQualifications: ["SEO", "Email Marketing"], contactName: "Yuki Tanaka", contactTitle: "Talent Partner", contactUrl: "https://www.linkedin.com/in/yuki-tanaka-notion", sample: true },
    { id: "shopify-perf", title: "Performance Marketing Lead", company: "Shopify", location: "Remote", arrangement: "Remote", description: "Own Shopify's paid acquisition strategy across search and social, managing a 7-figure monthly budget. Partner with the analytics team to build attribution models and optimize ROAS across merchant segments.", qualifications: ["Growth Marketing", "Google Ads", "SQL", "A/B Testing", "Data Analysis", "Email Marketing"], requiredQualifications: ["Growth Marketing", "Google Ads", "SQL"], preferredQualifications: ["A/B Testing"], contactName: "Ben Carter", contactTitle: "Senior Recruiter", contactUrl: "https://www.linkedin.com/in/ben-carter-shopify", sample: true },
    { id: "canva-analytics", title: "Marketing Analytics Manager", company: "Canva", location: "Remote", arrangement: "Remote", description: "Lead Canva's marketing measurement strategy, owning attribution, incrementality testing, and channel reporting. Partner with growth, brand, and product marketing to turn data into better campaign decisions.", qualifications: ["SQL", "Data Analysis", "A/B Testing", "Growth Marketing", "Email Marketing", "Statistics"], requiredQualifications: ["SQL", "Data Analysis", "A/B Testing"], preferredQualifications: ["Growth Marketing", "Statistics"], contactName: "Sophie Lin", contactTitle: "People & Talent", contactUrl: "https://www.linkedin.com/in/sophie-lin-canva", sample: true },
    { id: "duolingo-sr", title: "Senior Growth Marketing Manager", company: "Duolingo", location: "Pittsburgh, PA", arrangement: "Hybrid", description: "Lead multi-channel growth strategy for Duolingo's subscription business. Manage a team of two growth associates and own relationships with agency partners across paid search, social, and influencer.", qualifications: ["Growth Marketing", "A/B Testing", "Google Ads", "SQL", "Data Analysis", "Email Marketing", "Copywriting"], requiredQualifications: ["Growth Marketing", "Google Ads", "Data Analysis"], preferredQualifications: ["SQL", "Copywriting"], contactName: "Nina Roberts", contactTitle: "Head of Talent", contactUrl: "https://www.linkedin.com/in/nina-roberts-duolingo", sample: true },
    { id: "hubspot-demand", title: "Demand Generation Manager", company: "HubSpot", location: "Boston, MA", arrangement: "Hybrid", description: "Drive pipeline for HubSpot's mid-market segment through integrated campaigns across paid, organic, email, and partner channels. Own MQL targets and work closely with sales on lead quality and conversion.", qualifications: ["Growth Marketing", "Email Marketing", "SEO", "SQL", "A/B Testing", "Data Analysis", "Copywriting"], requiredQualifications: ["Growth Marketing", "Email Marketing", "SEO"], preferredQualifications: ["SQL", "A/B Testing"], contactName: "Chris Patel", contactTitle: "Marketing Recruiter", contactUrl: "https://www.linkedin.com/in/chris-patel-hubspot", sample: true },
  ],
  applications: [
    { jobId: "spotify-growth", status: "Interviewing", updatedAt: new Date(Date.now() - 2 * 86400000).toISOString(), notes: "Case study presentation to the growth team next Thursday. Preparing a 3-month channel strategy." },
    { jobId: "shopify-perf", status: "Applied", updatedAt: new Date(Date.now() - 4 * 86400000).toISOString(), notes: "" },
    { jobId: "notion-marketing", status: "Saved", updatedAt: new Date().toISOString(), notes: "" },
    { jobId: "canva-analytics", status: "Applied", updatedAt: new Date(Date.now() - 6 * 86400000).toISOString(), notes: "" },
    { jobId: "hubspot-demand", status: "Saved", updatedAt: new Date().toISOString(), notes: "" },
  ],
};

const marcusEmails: EmailNotification[] = [
  { id: "email-spotify", from: "talent@spotify.com", subject: "Case Study Round — Growth Marketing Manager at Spotify", preview: "Hi Marcus, we loved your first interview! For the next round, we'd like you to prepare a 20-minute case study presentation on a growth campaign you've led. Please present to our marketing leadership team...", jobId: "spotify-growth", detectedStatus: "Interviewing", receivedAt: new Date(Date.now() - 2 * 86400000).toISOString(), applied: true },
  { id: "email-canva", from: "people@canva.com", subject: "Application Update — Marketing Analytics Manager at Canva", preview: "Hi Marcus, thank you for applying to Canva. We've reviewed your profile and unfortunately we won't be moving forward with your application at this stage. We wish you the best in your search...", jobId: "canva-analytics", detectedStatus: "Rejected", receivedAt: new Date(Date.now() - 1 * 86400000).toISOString(), applied: false },
  { id: "email-shopify", from: "recruiting@shopify.com", subject: "Next Steps — Performance Marketing Lead at Shopify", preview: "Hi Marcus, great to connect! I'd love to schedule an intro call to tell you more about the Performance Marketing Lead role at Shopify and hear about your experience managing paid acquisition budgets...", jobId: "shopify-perf", detectedStatus: "Interviewing", receivedAt: new Date(Date.now() - 3 * 86400000).toISOString(), applied: false },
];

// ─── Sophie Chen · Finance ────────────────────────────────────────────────────
const sophieWorkspace: Workspace = {
  profile: {
    sample: true,
    name: "Sophie Chen",
    target: "Investment Banking Analyst",
    location: "New York, NY",
    summary: "Finance graduate with strong quantitative foundations and hands-on exposure to M&A advisory and equity research. Skilled at financial modeling, valuation analysis, and synthesizing large amounts of market data into concise investment narratives. Seeking an analyst role where I can deepen my deal execution experience and contribute to live transaction teams.",
    skills: ["Financial Modeling", "Excel", "Valuation", "SQL", "Data Analysis", "PowerPoint", "Bloomberg", "Python"],
    experience: [
      { company: "Goldman Sachs", role: "Investment Banking Summer Analyst", period: "Jun – Aug 2025", description: "Supported the Technology M&A group on two live deals totaling $4.2B. Built LBO models, prepared management presentations, and conducted sector diligence across SaaS comparables. Presented findings directly to VP-level bankers." },
      { company: "Fidelity Investments", role: "Equity Research Intern", period: "Jun – Aug 2024", description: "Covered the consumer discretionary sector under a senior analyst. Maintained financial models for 12 public companies, wrote earnings preview notes, and contributed to a thematic report on DTC brand consolidation that was distributed to institutional clients." },
    ],
    education: [
      { school: "University of Pennsylvania (Wharton)", degree: "B.S. Economics & Finance", year: "2026" },
    ],
  },
  jobs: [
    { id: "gs-ib", title: "Investment Banking Analyst", company: "Goldman Sachs", location: "New York, NY", arrangement: "On-site", description: "Join the Technology, Media & Telecom group as a full-time Analyst. Work on M&A advisory, equity and debt capital markets, and strategic advisory engagements for leading technology companies.", qualifications: ["Financial Modeling", "Excel", "Valuation", "PowerPoint", "Bloomberg", "Data Analysis"], requiredQualifications: ["Financial Modeling", "Excel", "Valuation", "PowerPoint"], preferredQualifications: ["Bloomberg"], contactName: "Victoria Shaw", contactTitle: "Campus Recruiting", contactUrl: "https://www.linkedin.com/in/victoria-shaw-gs", sample: true },
    { id: "jpm-ib", title: "Investment Banking Analyst", company: "JPMorgan", location: "New York, NY", arrangement: "On-site", description: "Join JPMorgan's Healthcare investment banking group. Execute M&A, IPO, and financing transactions for biopharma, medtech, and health services clients.", qualifications: ["Financial Modeling", "Excel", "Valuation", "Bloomberg", "Data Analysis", "PowerPoint", "SQL"], requiredQualifications: ["Financial Modeling", "Excel", "Valuation"], preferredQualifications: ["Bloomberg", "SQL"], contactName: "Daniel Park", contactTitle: "Recruiting Coordinator", contactUrl: "https://www.linkedin.com/in/daniel-park-jpm", sample: true },
    { id: "blackrock-pa", title: "Portfolio Analyst", company: "BlackRock", location: "New York, NY", arrangement: "Hybrid", description: "Support the Systematic Active Equity team with portfolio construction, risk analysis, and performance attribution. Work with large datasets and quantitative models to generate insights for portfolio managers.", qualifications: ["Financial Modeling", "Python", "SQL", "Data Analysis", "Excel", "Statistics", "Bloomberg"], requiredQualifications: ["Financial Modeling", "Python", "SQL", "Data Analysis"], preferredQualifications: ["Statistics", "Bloomberg"], contactName: "Rachel Kim", contactTitle: "Campus Recruiter", contactUrl: "https://www.linkedin.com/in/rachel-kim-blackrock", sample: true },
    { id: "citadel-fin", title: "Finance Analyst", company: "Citadel", location: "Chicago, IL", arrangement: "On-site", description: "Join Citadel's Global Fixed Income group to support portfolio managers with market analysis, position monitoring, and quantitative research. High-velocity environment with direct exposure to trading desk operations.", qualifications: ["Financial Modeling", "Excel", "Python", "Data Analysis", "SQL", "Statistics", "Bloomberg"], requiredQualifications: ["Financial Modeling", "Excel", "Python", "Data Analysis"], preferredQualifications: ["Statistics", "Bloomberg"], contactName: "James Wu", contactTitle: "Talent Acquisition", contactUrl: "https://www.linkedin.com/in/james-wu-citadel", sample: true },
    { id: "ms-equity", title: "Equity Research Analyst", company: "Morgan Stanley", location: "New York, NY", arrangement: "On-site", description: "Cover the enterprise software sector for Morgan Stanley's Equity Research division. Write initiation reports, model quarterly earnings, and present investment theses to institutional clients.", qualifications: ["Financial Modeling", "Excel", "Valuation", "Bloomberg", "PowerPoint", "Data Analysis"], requiredQualifications: ["Financial Modeling", "Excel", "Valuation", "Bloomberg"], preferredQualifications: ["PowerPoint"], contactName: "Lauren Adams", contactTitle: "Research Recruiting", contactUrl: "https://www.linkedin.com/in/lauren-adams-ms", sample: true },
    { id: "sequoia-vc", title: "Venture Capital Analyst", company: "Sequoia Capital", location: "Menlo Park, CA", arrangement: "On-site", description: "Support Sequoia's investment team with deal sourcing, market mapping, and due diligence for early-stage investments. Work closely with partners across consumer, enterprise, and infrastructure sectors.", qualifications: ["Financial Modeling", "Data Analysis", "Excel", "Valuation", "PowerPoint", "SQL"], requiredQualifications: ["Financial Modeling", "Data Analysis", "Excel"], preferredQualifications: ["Valuation", "SQL"], contactName: "Amy Zhang", contactTitle: "Operations", contactUrl: "https://www.linkedin.com/in/amy-zhang-sequoia", sample: true },
  ],
  applications: [
    { jobId: "gs-ib", status: "Applied", updatedAt: new Date(Date.now() - 7 * 86400000).toISOString(), notes: "" },
    { jobId: "jpm-ib", status: "Interviewing", updatedAt: new Date(Date.now() - 3 * 86400000).toISOString(), notes: "Superday scheduled for Dec 10. Preparing technical modeling questions and fit stories." },
    { jobId: "blackrock-pa", status: "Saved", updatedAt: new Date().toISOString(), notes: "" },
    { jobId: "ms-equity", status: "Applied", updatedAt: new Date(Date.now() - 4 * 86400000).toISOString(), notes: "" },
    { jobId: "sequoia-vc", status: "Saved", updatedAt: new Date().toISOString(), notes: "" },
  ],
};

const sophieEmails: EmailNotification[] = [
  { id: "email-jpm", from: "campus.recruiting@jpmorgan.com", subject: "Superday Invitation — Investment Banking Analyst at JPMorgan", preview: "Hi Sophie, congratulations! We are pleased to invite you to our Superday on December 10th at our Park Avenue offices. The day will include technical interviews, fit discussions, and a networking lunch...", jobId: "jpm-ib", detectedStatus: "Interviewing", receivedAt: new Date(Date.now() - 3 * 86400000).toISOString(), applied: true },
  { id: "email-gs", from: "campus.recruiting@gs.com", subject: "Application Status — Investment Banking Analyst at Goldman Sachs", preview: "Hi Sophie, thank you for your application to Goldman Sachs. We have completed our initial review and would like to invite you to a first-round interview with members of our TMT group...", jobId: "gs-ib", detectedStatus: "Interviewing", receivedAt: new Date(Date.now() - 1 * 86400000).toISOString(), applied: false },
  { id: "email-ms", from: "recruiting@morganstanley.com", subject: "Your Application — Equity Research Analyst at Morgan Stanley", preview: "Hi Sophie, thank you for applying to Morgan Stanley Equity Research. After reviewing your credentials, we will not be moving your application forward at this time. We appreciate your interest and encourage you to apply for future opportunities...", jobId: "ms-equity", detectedStatus: "Rejected", receivedAt: new Date(Date.now() - 2 * 86400000).toISOString(), applied: false },
];

// ─── Elena Rivera · UX / Product Design ──────────────────────────────────────
const elenaWorkspace: Workspace = {
  profile: {
    sample: true,
    name: "Elena Rivera",
    target: "Product Designer",
    location: "Austin, TX",
    summary: "Product designer with 3 years of experience shipping B2C and B2B interfaces at high-growth startups. Known for strong systems thinking, tight collaboration with engineers, and a research-first approach to complex UX problems. Comfortable navigating ambiguity, moving fast, and advocating for users in fast-moving product environments.",
    skills: ["Figma", "User Research", "Prototyping", "Design Systems", "A/B Testing", "Usability Testing", "Data Analysis", "Communication"],
    experience: [
      { company: "Canva", role: "Product Designer, Templates", period: "Feb 2024 – Present", description: "Led end-to-end design for Canva's template discovery experience, increasing template usage by 34% across the web product. Built and maintained a component library used by 6 designers across the growth team." },
      { company: "Headspace", role: "UX Designer", period: "Aug 2022 – Jan 2024", description: "Redesigned the onboarding flow for Headspace's iOS app, reducing drop-off by 28% in the first session. Ran 12 usability studies across the content discovery and habit-tracking features." },
    ],
    education: [
      { school: "Carnegie Mellon University", degree: "B.Des. Communication Design", year: "2022" },
    ],
  },
  jobs: [
    { id: "apple-hci", title: "Product Designer, HCI", company: "Apple", location: "Cupertino, CA", arrangement: "On-site", description: "Design next-generation human-computer interaction experiences for Apple platforms. Work closely with hardware engineers, software teams, and researchers to shape how hundreds of millions of people interact with Apple devices.", qualifications: ["Figma", "Prototyping", "User Research", "Design Systems", "Usability Testing", "Communication"], requiredQualifications: ["Figma", "Prototyping", "User Research"], preferredQualifications: ["Design Systems", "Usability Testing"], contactName: "Claire Yoon", contactTitle: "Design Recruiter", contactUrl: "https://www.linkedin.com/in/claire-yoon-apple", sample: true },
    { id: "figma-design", title: "Product Designer, Community", company: "Figma", location: "San Francisco, CA", arrangement: "Hybrid", description: "Design the experiences that help Figma's community of 10M+ designers share work, discover inspiration, and learn from each other. Own the community product surface from concept to launch.", qualifications: ["Figma", "User Research", "Prototyping", "Design Systems", "A/B Testing", "Data Analysis"], requiredQualifications: ["Figma", "User Research", "Prototyping"], preferredQualifications: ["A/B Testing", "Data Analysis"], contactName: "Leo Morales", contactTitle: "Design Recruiting", contactUrl: "https://www.linkedin.com/in/leo-morales-figma", sample: true },
    { id: "airbnb-design", title: "Senior Product Designer, Host", company: "Airbnb", location: "Remote", arrangement: "Remote", description: "Lead design for Airbnb's host-side product — the tools and flows that help hosts list spaces, manage bookings, and grow their businesses. Work on a small team with significant ownership and direct CEO-level visibility.", qualifications: ["Figma", "User Research", "Prototyping", "Usability Testing", "Data Analysis", "Communication", "Design Systems"], requiredQualifications: ["Figma", "User Research", "Prototyping", "Communication"], preferredQualifications: ["Usability Testing", "Data Analysis"], contactName: "Nadia Flores", contactTitle: "Design Talent", contactUrl: "https://www.linkedin.com/in/nadia-flores-airbnb", sample: true },
    { id: "uber-design-sys", title: "Product Designer, Design Systems", company: "Uber", location: "San Francisco, CA", arrangement: "Hybrid", description: "Contribute to Uber's Base design system — the shared component and pattern library used by 300+ designers. Work on component design, documentation, and adoption tooling to improve designer velocity across the org.", qualifications: ["Figma", "Design Systems", "Prototyping", "User Research", "Communication", "A/B Testing"], requiredQualifications: ["Figma", "Design Systems", "Communication"], preferredQualifications: ["Prototyping", "A/B Testing"], contactName: "Kevin Tran", contactTitle: "Design Recruiter", contactUrl: "https://www.linkedin.com/in/kevin-tran-uber", sample: true },
    { id: "notion-design", title: "Product Designer, Core Editor", company: "Notion", location: "San Francisco, CA", arrangement: "Hybrid", description: "Shape the core editing experience in Notion — the blocks, formatting, and interactions millions of users rely on daily. Work closely with engineers to deliver polished, high-performance UI.", qualifications: ["Figma", "Prototyping", "User Research", "Design Systems", "Usability Testing", "Communication"], requiredQualifications: ["Figma", "Prototyping", "User Research"], preferredQualifications: ["Design Systems", "Usability Testing"], contactName: "Ari Cohen", contactTitle: "Talent", contactUrl: "https://www.linkedin.com/in/ari-cohen-notion", sample: true },
    { id: "adobe-ux", title: "UX Research Lead", company: "Adobe", location: "Remote", arrangement: "Remote", description: "Lead strategic user research for Adobe Express — Adobe's fastest-growing product targeting non-designer creatives. Own the research roadmap, run mixed-methods studies, and present insights to executive stakeholders.", qualifications: ["User Research", "Usability Testing", "Data Analysis", "Figma", "Communication", "A/B Testing"], requiredQualifications: ["User Research", "Usability Testing", "Data Analysis", "Communication"], preferredQualifications: ["Figma", "A/B Testing"], contactName: "Isabelle Grant", contactTitle: "Research Recruiter", contactUrl: "https://www.linkedin.com/in/isabelle-grant-adobe", sample: true },
  ],
  applications: [
    { jobId: "figma-design", status: "Interviewing", updatedAt: new Date(Date.now() - 3 * 86400000).toISOString(), notes: "Portfolio review call went well. Design exercise submitted — waiting to hear back." },
    { jobId: "airbnb-design", status: "Applied", updatedAt: new Date(Date.now() - 5 * 86400000).toISOString(), notes: "" },
    { jobId: "notion-design", status: "Saved", updatedAt: new Date().toISOString(), notes: "" },
    { jobId: "uber-design-sys", status: "Applied", updatedAt: new Date(Date.now() - 2 * 86400000).toISOString(), notes: "" },
    { jobId: "adobe-ux", status: "Saved", updatedAt: new Date().toISOString(), notes: "" },
  ],
};

const elenaEmails: EmailNotification[] = [
  { id: "email-figma-design", from: "design.recruiting@figma.com", subject: "Design Exercise Feedback — Product Designer at Figma", preview: "Hi Elena, thank you for submitting your design exercise. The team was impressed by your systems thinking and your research framing. We'd love to bring you in for a full-day onsite interview next week...", jobId: "figma-design", detectedStatus: "Interviewing", receivedAt: new Date(Date.now() - 1 * 86400000).toISOString(), applied: false },
  { id: "email-airbnb-design", from: "talent@airbnb.com", subject: "Portfolio Review — Senior Product Designer at Airbnb", preview: "Hi Elena, we've had a chance to review your portfolio and we're really impressed by your host experience work. We'd love to schedule a portfolio walkthrough call with our design team this week...", jobId: "airbnb-design", detectedStatus: "Interviewing", receivedAt: new Date(Date.now() - 2 * 86400000).toISOString(), applied: false },
  { id: "email-uber", from: "recruiting@uber.com", subject: "Application Update — Product Designer, Design Systems at Uber", preview: "Hi Elena, thank you for your interest in Uber. After reviewing your application, we have decided not to move forward with your candidacy for the Design Systems role at this time...", jobId: "uber-design-sys", detectedStatus: "Rejected", receivedAt: new Date(Date.now() - 1 * 86400000).toISOString(), applied: false },
];

// ─── Job metadata (posted date, referral rec, sponsorship) ───────────────────
type JobMeta = { postedAt: string; referralRecommended: boolean; sponsorship: boolean };
const D = (days: number) => new Date(Date.UTC(2026, 11, 3) - days * 86400000).toISOString();

const jobMetadata: Record<string, JobMeta> = {
  northstar:         { postedAt: D(5),  referralRecommended: false, sponsorship: false },
  forma:             { postedAt: D(12), referralRecommended: false, sponsorship: false },
  layers:            { postedAt: D(18), referralRecommended: false, sponsorship: false },
  glossier:          { postedAt: D(3),  referralRecommended: false, sponsorship: false },
  sinai:             { postedAt: D(25), referralRecommended: false, sponsorship: true  },
  "figma-ux":        { postedAt: D(7),  referralRecommended: true,  sponsorship: true  },
  hubspot:           { postedAt: D(14), referralRecommended: false, sponsorship: true  },
  mckinsey:          { postedAt: D(10), referralRecommended: true,  sponsorship: true  },
  "stripe-fe":       { postedAt: D(2),  referralRecommended: true,  sponsorship: true  },
  "figma-swe":       { postedAt: D(8),  referralRecommended: true,  sponsorship: true  },
  "airbnb-fe":       { postedAt: D(4),  referralRecommended: true,  sponsorship: true  },
  "vercel-platform": { postedAt: D(20), referralRecommended: false, sponsorship: true  },
  "linear-fe":       { postedAt: D(1),  referralRecommended: true,  sponsorship: false },
  "notion-swe":      { postedAt: D(6),  referralRecommended: true,  sponsorship: true  },
  "openai-ml":       { postedAt: D(3),  referralRecommended: true,  sponsorship: true  },
  "databricks-ds":   { postedAt: D(9),  referralRecommended: false, sponsorship: true  },
  "netflix-ds":      { postedAt: D(15), referralRecommended: true,  sponsorship: true  },
  "waymo-ml":        { postedAt: D(5),  referralRecommended: true,  sponsorship: true  },
  "twosigma-quant":  { postedAt: D(22), referralRecommended: true,  sponsorship: true  },
  "anthropic-safety":{ postedAt: D(1),  referralRecommended: true,  sponsorship: true  },
  "spotify-growth":  { postedAt: D(4),  referralRecommended: false, sponsorship: true  },
  "notion-marketing":{ postedAt: D(11), referralRecommended: false, sponsorship: true  },
  "shopify-perf":    { postedAt: D(7),  referralRecommended: false, sponsorship: true  },
  "canva-analytics": { postedAt: D(16), referralRecommended: false, sponsorship: true  },
  "duolingo-sr":     { postedAt: D(2),  referralRecommended: false, sponsorship: true  },
  "hubspot-demand":  { postedAt: D(13), referralRecommended: false, sponsorship: true  },
  "gs-ib":           { postedAt: D(30), referralRecommended: true,  sponsorship: true  },
  "jpm-ib":          { postedAt: D(28), referralRecommended: true,  sponsorship: true  },
  "blackrock-pa":    { postedAt: D(25), referralRecommended: false, sponsorship: true  },
  "citadel-fin":     { postedAt: D(20), referralRecommended: true,  sponsorship: true  },
  "ms-equity":       { postedAt: D(35), referralRecommended: true,  sponsorship: true  },
  "sequoia-vc":      { postedAt: D(5),  referralRecommended: true,  sponsorship: false },
  "apple-hci":       { postedAt: D(8),  referralRecommended: true,  sponsorship: true  },
  "figma-design":    { postedAt: D(3),  referralRecommended: true,  sponsorship: true  },
  "airbnb-design":   { postedAt: D(6),  referralRecommended: true,  sponsorship: true  },
  "uber-design-sys": { postedAt: D(12), referralRecommended: false, sponsorship: true  },
  "notion-design":   { postedAt: D(2),  referralRecommended: true,  sponsorship: true  },
  "adobe-ux":        { postedAt: D(18), referralRecommended: false, sponsorship: true  },
};

function applyMeta(workspace: Workspace): Workspace {
  return { ...workspace, jobs: workspace.jobs.map((j) => ({ ...j, ...(jobMetadata[j.id] ?? {}) })) };
}

// ─── Persona registry ─────────────────────────────────────────────────────────
export const personas: Persona[] = [
  { id: "alex",   workspace: applyMeta(alexWorkspace),   emails: alexEmails,   industry: "Product",      color: "#dce9de", email: "alex.morgan@gmail.com"    },
  { id: "jordan", workspace: applyMeta(jordanWorkspace), emails: jordanEmails, industry: "Software Eng", color: "#dde8f7", email: "jordan.kim@gmail.com"      },
  { id: "priya",  workspace: applyMeta(priyaWorkspace),  emails: priyaEmails,  industry: "Data Science", color: "#ede8f7", email: "priya.patel@gmail.com"     },
  { id: "marcus", workspace: applyMeta(marcusWorkspace), emails: marcusEmails, industry: "Marketing",    color: "#fdf0e3", email: "marcus.thompson@gmail.com" },
  { id: "sophie", workspace: applyMeta(sophieWorkspace), emails: sophieEmails, industry: "Finance",      color: "#fdf4e3", email: "sophie.chen@gmail.com"     },
  { id: "elena",  workspace: applyMeta(elenaWorkspace),  emails: elenaEmails,  industry: "UX Design",    color: "#fde8e8", email: "elena.rivera@gmail.com"    },
];
