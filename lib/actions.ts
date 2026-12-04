import type { Status } from "./models";

export interface NextStep {
  type: "connect" | "learn" | "followup" | "prepare" | "referral";
  label: string;
  detail: string;
  url?: string;
  messageTemplate?: string;
}

const jobSteps: Record<string, Partial<Record<Status, NextStep[]>>> = {
  northstar: {
    Saved: [
      { type: "connect", label: "Connect with Sarah Chen on LinkedIn", detail: "Sarah is Northstar Labs' Technical Recruiter. A short note about your analytics background can open the conversation.", url: "https://www.linkedin.com/in/sarah-chen" },
      { type: "referral", label: "Look for a referral in your network", detail: "Check LinkedIn for Cornell Tech or Michigan alumni at Northstar Labs. A referral can move your application to the top of the stack." },
    ],
    Applied: [
      { type: "followup", label: "Follow up with Sarah Chen this week", detail: "It's been a few days since you applied. A short, polite message to Sarah Chen signals continued interest.", url: "https://www.linkedin.com/in/sarah-chen" },
      { type: "prepare", label: "Prepare a data case walkthrough", detail: "Northstar Labs often asks candidates to walk through a past analysis. Have a 5-minute story ready about a SQL or dashboard project." },
    ],
    Interviewing: [
      { type: "prepare", label: "Prepare 3 STAR stories for SQL and dashboards", detail: "Revisit your Spotify and Deloitte experience. Focus on impact — skip-rate drop, stakeholder buy-in, and cost savings." },
      { type: "prepare", label: "Research Northstar Labs' recent product launches", detail: "Look up their product blog and any recent press. Knowing their current focus shows genuine interest in the role." },
      { type: "connect", label: "Send a thank-you note after each round", detail: "Email Sarah Chen within 24 hours after each interview. Keep it brief and reference one specific topic from the conversation.", url: "https://www.linkedin.com/in/sarah-chen" },
    ],
  },
  forma: {
    Saved: [
      { type: "connect", label: "Connect with Marcus Lee on LinkedIn", detail: "Marcus is Forma's HR Coordinator. A direct message mentioning your operations experience is a good starting point.", url: "https://www.linkedin.com/in/marcus-lee-hr" },
      { type: "learn", label: "Brush up on Project Management basics", detail: "Project Management is listed as required. A quick refresher on OKRs and sprint planning will help.", url: "https://www.coursera.org/professional-certificates/google-project-management" },
    ],
    Applied: [
      { type: "followup", label: "Follow up with Marcus Lee by end of week", detail: "Drop a brief LinkedIn message noting your continued interest in the Product Operations role.", url: "https://www.linkedin.com/in/marcus-lee-hr" },
      { type: "prepare", label: "Prepare cross-functional collaboration examples", detail: "Forma's role is about being the connective tissue between teams. Have 2–3 stories ready about coordinating across product, eng, and go-to-market." },
    ],
    Interviewing: [
      { type: "prepare", label: "Review Forma's product and customer base", detail: "Understand what Forma's product does and who their customers are. This context will make your answers land better in the interview." },
      { type: "prepare", label: "Prepare stakeholder communication examples", detail: "The role requires translating between technical and non-technical teams. Have a clear example of when you bridged that gap effectively." },
      { type: "connect", label: "Send a thank-you note after each round", detail: "A short thank-you to Marcus Lee within 24 hours goes a long way. Reference something specific from the conversation.", url: "https://www.linkedin.com/in/marcus-lee-hr" },
    ],
  },
  layers: {
    Saved: [
      { type: "connect", label: "Connect with Priya Sharma on LinkedIn", detail: "Priya handles talent at Layers. A warm outreach mentioning your SQL and reporting background could move things forward.", url: "https://www.linkedin.com/in/priya-sharma-talent" },
      { type: "learn", label: "Learn Tableau — it's listed as preferred", detail: "You're missing Tableau, which Layers prefers. Tableau Public's free training can get you to a working level in a weekend.", url: "https://www.tableau.com/learn/training" },
      { type: "prepare", label: "Review typical BA case interview formats", detail: "Junior BA roles often include a take-home analysis task. Practice summarizing a dataset and presenting findings in 5 slides." },
    ],
    Applied: [
      { type: "followup", label: "Follow up with Priya Sharma this week", detail: "A brief LinkedIn message noting your continued interest in the Junior Business Analyst role.", url: "https://www.linkedin.com/in/priya-sharma-talent" },
      { type: "prepare", label: "Prepare a reporting sample", detail: "Layers will want to see how you think about metrics and presentation. Pull a Deloitte example you can share or walk through." },
    ],
    Interviewing: [
      { type: "prepare", label: "Research Layers' business model", detail: "Understand what problems Layers solves and who their customers are before the interview." },
      { type: "connect", label: "Send a thank-you note after each round", detail: "A short note to Priya Sharma within 24 hours. Reference something specific from the conversation.", url: "https://www.linkedin.com/in/priya-sharma-talent" },
    ],
  },
  glossier: {
    Saved: [
      { type: "connect", label: "Connect with Jamie Torres on LinkedIn", detail: "Jamie is Glossier's Talent Partner. A message referencing your A/B testing and growth marketing experience is a good fit.", url: "https://www.linkedin.com/in/jamie-torres-recruiting" },
      { type: "prepare", label: "Research Glossier's recent campaigns", detail: "Look up their latest product launches on Instagram and their blog. Being fluent in their brand voice matters a lot here." },
    ],
    Applied: [
      { type: "followup", label: "Follow up with Jamie Torres this week", detail: "A brief LinkedIn message noting your continued interest in the Marketing Analyst role.", url: "https://www.linkedin.com/in/jamie-torres-recruiting" },
      { type: "prepare", label: "Prepare a campaign analysis example", detail: "Glossier will likely ask you to walk through a marketing analysis. Prepare a clear before/after story with data from your experience." },
    ],
    Interviewing: [
      { type: "prepare", label: "Prepare A/B test case examples", detail: "Glossier runs frequent creative tests. Walk through an A/B test you designed or analyzed, including how you set it up and what you learned." },
      { type: "connect", label: "Send a thank-you note after each round", detail: "A short thank-you to Jamie Torres within 24 hours. Reference something specific from the conversation.", url: "https://www.linkedin.com/in/jamie-torres-recruiting" },
    ],
  },
  sinai: {
    Saved: [
      { type: "connect", label: "Connect with Dr. Rachel Kim on LinkedIn", detail: "Rachel coordinates research programs at Mount Sinai. A message mentioning your data background and interest in healthcare analytics is a strong opener.", url: "https://www.linkedin.com/in/rachel-kim-sinai" },
      { type: "learn", label: "Learn intro Machine Learning — it's preferred", detail: "Machine Learning is listed as preferred. Kaggle's free intro course covers the basics in about 5 hours.", url: "https://www.kaggle.com/learn/intro-to-machine-learning" },
      { type: "prepare", label: "Read up on healthcare data compliance (HIPAA)", detail: "Roles handling clinical data at health systems will almost certainly ask about HIPAA. A quick read-through will help you speak confidently." },
    ],
    Applied: [
      { type: "followup", label: "Follow up with Dr. Rachel Kim this week", detail: "A brief message to Rachel noting your continued interest in the Healthcare Data Analyst role.", url: "https://www.linkedin.com/in/rachel-kim-sinai" },
    ],
    Interviewing: [
      { type: "prepare", label: "Research Mount Sinai's research programs", detail: "Understanding their current clinical priorities will help you tailor your answers and show genuine interest in healthcare." },
      { type: "connect", label: "Send a thank-you note after each round", detail: "A short thank-you to Dr. Kim within 24 hours. Reference a specific topic from the conversation.", url: "https://www.linkedin.com/in/rachel-kim-sinai" },
    ],
  },
  "figma-ux": {
    Saved: [
      { type: "connect", label: "Connect with Nina Patel on LinkedIn", detail: "Nina is Figma's Recruiting Lead. A note about your user research background and experience with design tools is a natural fit.", url: "https://www.linkedin.com/in/nina-patel-figma" },
      { type: "learn", label: "Get hands-on with Figma's core features", detail: "Even as a researcher, Figma's prototyping and annotation tools are part of daily work. Their free Academy tutorials are the fastest way to get comfortable.", url: "https://www.figma.com/resources/learn-design/" },
    ],
    Applied: [
      { type: "followup", label: "Follow up with Nina Patel this week", detail: "A brief LinkedIn message noting your continued interest in the UX Researcher role at Figma.", url: "https://www.linkedin.com/in/nina-patel-figma" },
    ],
    Interviewing: [
      { type: "prepare", label: "Prepare a research portfolio walkthrough", detail: "Figma will want to see your research process end-to-end. Prepare one study you can walk through in 10 minutes: the question, method, findings, and product impact." },
      { type: "connect", label: "Send a thank-you note after each round", detail: "A short thank-you to Nina Patel within 24 hours. Reference something specific from the conversation.", url: "https://www.linkedin.com/in/nina-patel-figma" },
    ],
  },
  hubspot: {
    Saved: [
      { type: "connect", label: "Connect with Tom Wallace on LinkedIn", detail: "Tom handles talent at HubSpot. A note referencing your interest in content strategy and data-driven growth is a good fit for HubSpot's culture.", url: "https://www.linkedin.com/in/tom-wallace-hubspot" },
      { type: "prepare", label: "Review HubSpot's blog and inbound marketing philosophy", detail: "HubSpot has a strong content culture. Read their blog and inbound marketing methodology before your interview — it shows you understand their world." },
    ],
    Applied: [
      { type: "followup", label: "Follow up with Tom Wallace this week", detail: "A brief LinkedIn message noting your continued interest in the Content Strategist role.", url: "https://www.linkedin.com/in/tom-wallace-hubspot" },
    ],
    Interviewing: [
      { type: "prepare", label: "Prepare a content strategy example", detail: "HubSpot will want to see how you think about audience, format, and measurement. Prepare one content project you can walk through with data." },
      { type: "connect", label: "Send a thank-you note after each round", detail: "A short thank-you to Tom Wallace within 24 hours. Reference something specific from the conversation.", url: "https://www.linkedin.com/in/tom-wallace-hubspot" },
    ],
  },
  mckinsey: {
    Saved: [
      { type: "connect", label: "Connect with Amanda Foster on LinkedIn", detail: "Amanda is McKinsey's Campus Recruiter. A note about your Deloitte background and interest in the Operations Practice is relevant.", url: "https://www.linkedin.com/in/amanda-foster-mckinsey" },
      { type: "prepare", label: "Practice structured case interviews", detail: "McKinsey's interviews are case-heavy. Practice 2–3 structured cases using MECE frameworks. CaseCoach and Case in Point are good starting points." },
      { type: "referral", label: "Look for a McKinsey alum in your network", detail: "A referral from a current or former McKinsey consultant significantly improves your odds. Check Cornell Tech and Michigan alumni networks." },
    ],
    Applied: [
      { type: "followup", label: "Follow up with Amanda Foster this week", detail: "A brief LinkedIn message noting your continued interest in the Operations Analyst role.", url: "https://www.linkedin.com/in/amanda-foster-mckinsey" },
      { type: "prepare", label: "Prepare your 'why McKinsey' story", detail: "McKinsey values candidates who can clearly articulate why consulting, why McKinsey, and why now. Tie it to your Deloitte experience and what you want to build next." },
    ],
    Interviewing: [
      { type: "prepare", label: "Do a timed case mock every day this week", detail: "McKinsey expects fluency under pressure. Do at least one timed case per day leading up to your interview." },
      { type: "connect", label: "Send a thank-you note after each round", detail: "A short thank-you to Amanda Foster within 24 hours. Reference something specific from the conversation.", url: "https://www.linkedin.com/in/amanda-foster-mckinsey" },
    ],
  },
};

// ─── Jordan Kim · SWE jobs ────────────────────────────────────────────────────
const sweSteps: Record<string, Partial<Record<Status, NextStep[]>>> = {
  "stripe-fe": {
    Saved: [
      { type: "connect", label: "Connect with Lena Park on LinkedIn", detail: "Lena is Stripe's Engineering Recruiter. A short note about your Coinbase and Palantir internships and your React/TypeScript experience is a natural fit.", url: "https://www.linkedin.com/in/lena-park-stripe" },
      { type: "prepare", label: "Review Stripe Dashboard's UX before your interview", detail: "Sign up for a Stripe test account and explore the Dashboard. Knowing the product well helps you give concrete answers during system design questions." },
    ],
    Applied: [
      { type: "followup", label: "Follow up with Lena Park this week", detail: "A polite LinkedIn message noting continued interest in the Frontend Engineer role signals you're serious.", url: "https://www.linkedin.com/in/lena-park-stripe" },
      { type: "prepare", label: "Prepare a frontend performance story", detail: "Stripe cares a lot about performance. Revisit your 18% load-time reduction at Coinbase and have a clear technical explanation ready." },
    ],
    Interviewing: [
      { type: "prepare", label: "Practice system design for a data-dense dashboard", detail: "Stripe's system design rounds often focus on rendering large tables, optimistic UI, and real-time updates. Sketch 2–3 tradeoff-driven answers." },
      { type: "prepare", label: "Brush up on accessibility (ARIA, keyboard nav)", detail: "Stripe's Dashboard must be fully accessible. Review WCAG 2.1 and be ready to discuss your keyboard nav work at Coinbase.", url: "https://www.w3.org/WAI/WCAG21/quickref/" },
      { type: "connect", label: "Send a thank-you note after each round", detail: "Email Lena Park within 24 hours after each interview. Reference a specific topic from the conversation.", url: "https://www.linkedin.com/in/lena-park-stripe" },
    ],
  },
  "figma-swe": {
    Saved: [
      { type: "connect", label: "Connect with Chris Yao on LinkedIn", detail: "Chris is Figma's Technical Recruiter for the editor team. Mention your interest in canvas and collaborative UI.", url: "https://www.linkedin.com/in/chris-yao-figma" },
      { type: "learn", label: "Get familiar with WebGL and canvas rendering basics", detail: "Figma's editor is WebGL-based. MDN's canvas tutorial and the WebGL Fundamentals site are good starting points.", url: "https://webglfundamentals.org/" },
    ],
    Applied: [
      { type: "followup", label: "Follow up with Chris Yao this week", detail: "A brief message noting your continued interest and your experience with performance-critical UI.", url: "https://www.linkedin.com/in/chris-yao-figma" },
    ],
    Interviewing: [
      { type: "prepare", label: "Study CRDTs and operational transform basics", detail: "Figma's real-time collaboration is built on these concepts. Even a surface-level understanding shows seriousness about the domain." },
      { type: "connect", label: "Send a thank-you note after each round", detail: "Email Chris Yao within 24 hours. Reference something specific from the technical discussion.", url: "https://www.linkedin.com/in/chris-yao-figma" },
    ],
  },
  "airbnb-fe": {
    Saved: [
      { type: "connect", label: "Connect with Maya Robinson on LinkedIn", detail: "Maya is Airbnb's University Recruiter. A message about your internship experience and interest in consumer-facing products is a good fit.", url: "https://www.linkedin.com/in/maya-robinson-airbnb" },
      { type: "prepare", label: "Research Airbnb's search and discovery experience", detail: "Use the Airbnb app and think about what makes it fast and intuitive. Having a point of view on the product is a plus in interviews." },
    ],
    Applied: [
      { type: "followup", label: "Follow up with Maya Robinson this week", detail: "Drop a brief LinkedIn message noting your continued interest in the Guest Experience role.", url: "https://www.linkedin.com/in/maya-robinson-airbnb" },
    ],
    Interviewing: [
      { type: "prepare", label: "Prepare an A/B testing example from your experience", detail: "Airbnb runs hundreds of experiments. Have a clear example of a UI experiment you ran or contributed to — hypothesis, metric, and outcome." },
      { type: "connect", label: "Send a thank-you note after each round", detail: "A short thank-you to Maya Robinson within 24 hours. Reference a specific topic from the conversation.", url: "https://www.linkedin.com/in/maya-robinson-airbnb" },
    ],
  },
  "vercel-platform": {
    Saved: [
      { type: "connect", label: "Connect with Sam Torres on LinkedIn", detail: "Sam recruits for Vercel's platform team. A note about your Node.js and DevOps exposure will resonate.", url: "https://www.linkedin.com/in/sam-torres-vercel" },
      { type: "learn", label: "Explore the Next.js and Vercel CLI source code on GitHub", detail: "Being familiar with Vercel's open-source tooling gives you instant credibility. Read through the CLI and edge runtime packages.", url: "https://github.com/vercel/next.js" },
    ],
    Applied: [
      { type: "followup", label: "Follow up with Sam Torres this week", detail: "A brief message noting continued interest in the Platform Engineer role.", url: "https://www.linkedin.com/in/sam-torres-vercel" },
    ],
    Interviewing: [
      { type: "prepare", label: "Be ready to discuss build pipeline design", detail: "Vercel cares deeply about build performance and caching. Think through how you'd design a CI/CD pipeline that handles 1M builds/day." },
      { type: "connect", label: "Send a thank-you note after each round", detail: "A short note to Sam Torres within 24 hours after each interview.", url: "https://www.linkedin.com/in/sam-torres-vercel" },
    ],
  },
  "linear-fe": {
    Saved: [
      { type: "connect", label: "Connect with Kai Nakamura on LinkedIn", detail: "Kai is Linear's hiring manager. The team is tiny — a direct, genuine note about why you love Linear's product goes a long way.", url: "https://www.linkedin.com/in/kai-nakamura-linear" },
      { type: "prepare", label: "Use Linear daily for a week before applying", detail: "Linear hires engineers who are genuinely excited about the product. Use it to manage your job search and you'll have specific opinions to share." },
    ],
    Applied: [
      { type: "followup", label: "Follow up with Kai Nakamura this week", detail: "A message sharing a specific thing you appreciate about Linear's product — not generic praise, something precise.", url: "https://www.linkedin.com/in/kai-nakamura-linear" },
    ],
    Interviewing: [
      { type: "prepare", label: "Prepare a 'product feedback' example for Linear", detail: "Linear interviews often include discussing what you'd improve in the product. Come with one well-reasoned, specific critique." },
      { type: "connect", label: "Send a thank-you note after each round", detail: "A short note to Kai Nakamura within 24 hours. Reference the most interesting technical topic you discussed.", url: "https://www.linkedin.com/in/kai-nakamura-linear" },
    ],
  },
  "notion-swe": {
    Saved: [
      { type: "connect", label: "Connect with Priya Kapoor on LinkedIn", detail: "Priya is Notion's Engineering Recruiter. A note about your collaborative UI experience is directly relevant.", url: "https://www.linkedin.com/in/priya-kapoor-notion" },
    ],
    Applied: [
      { type: "followup", label: "Follow up with Priya Kapoor this week", detail: "A brief message noting your continued interest in the Core Product engineer role.", url: "https://www.linkedin.com/in/priya-kapoor-notion" },
    ],
    Interviewing: [
      { type: "prepare", label: "Study WebSocket-based real-time sync patterns", detail: "Notion's sync engine is a core part of the product. Be ready to discuss how you'd handle conflict resolution and offline edits." },
      { type: "connect", label: "Send a thank-you note after each round", detail: "A short thank-you to Priya Kapoor within 24 hours after each interview.", url: "https://www.linkedin.com/in/priya-kapoor-notion" },
    ],
  },
};

// ─── Priya Patel · ML / Data Science jobs ────────────────────────────────────
const mlSteps: Record<string, Partial<Record<Status, NextStep[]>>> = {
  "openai-ml": {
    Saved: [
      { type: "connect", label: "Connect with Emily Zhao on LinkedIn", detail: "Emily recruits for OpenAI's research team. A message mentioning your NeurIPS papers and DeepMind/Meta AI internships is a strong opener.", url: "https://www.linkedin.com/in/emily-zhao-openai" },
      { type: "prepare", label: "Prepare a research talk on your NeurIPS paper", detail: "OpenAI's process typically includes a 20-minute research presentation. Prepare a clear, demo-driven version of your most recent publication." },
    ],
    Applied: [
      { type: "followup", label: "Follow up with Emily Zhao this week", detail: "A brief note highlighting your most recent work and your interest in joining the research team.", url: "https://www.linkedin.com/in/emily-zhao-openai" },
    ],
    Interviewing: [
      { type: "prepare", label: "Prepare to discuss scaling laws and training efficiency", detail: "OpenAI interviews often probe your mental model of how large models scale. Review key papers (Chinchilla, GPT-4 technical report) and form opinions." },
      { type: "prepare", label: "Have 2 ML coding problems ready on PyTorch", detail: "Implement attention from scratch, write a custom CUDA kernel sketch, and be comfortable with autograd internals." },
      { type: "connect", label: "Send a thank-you note after each round", detail: "Email Emily Zhao within 24 hours after each interview. Reference a specific research thread from the conversation.", url: "https://www.linkedin.com/in/emily-zhao-openai" },
    ],
  },
  "databricks-ds": {
    Saved: [
      { type: "connect", label: "Connect with Alex Huang on LinkedIn", detail: "Alex recruits data scientists at Databricks. A message about your ML background and interest in developer-tools data is a natural fit.", url: "https://www.linkedin.com/in/alex-huang-databricks" },
      { type: "learn", label: "Get familiar with Databricks' platform and MLflow", detail: "If you haven't used MLflow, the 1-hour quickstart is worth your time. It signals you understand their product, not just their recruiting.", url: "https://mlflow.org/docs/latest/quickstart.html" },
    ],
    Applied: [
      { type: "followup", label: "Follow up with Alex Huang this week", detail: "A brief message noting your continued interest and a specific Databricks product capability you find compelling.", url: "https://www.linkedin.com/in/alex-huang-databricks" },
    ],
    Interviewing: [
      { type: "prepare", label: "Prepare a full ML pipeline walkthrough", detail: "Databricks will want to see your end-to-end thinking: feature engineering, model selection, evaluation, deployment. Have one past project you can walk through in full." },
      { type: "connect", label: "Send a thank-you note after each round", detail: "A brief note to Alex Huang within 24 hours after each interview.", url: "https://www.linkedin.com/in/alex-huang-databricks" },
    ],
  },
  "netflix-ds": {
    Saved: [
      { type: "connect", label: "Connect with Janet Wu on LinkedIn", detail: "Janet recruits for Netflix's ML team. A message connecting your NLP background to personalization is a good conversation starter.", url: "https://www.linkedin.com/in/janet-wu-netflix" },
      { type: "learn", label: "Read Netflix's recommendation research blog posts", detail: "Netflix publishes detailed engineering blogs about their recommendation system. Reading 2–3 posts will give you language and context for the interview.", url: "https://research.netflix.com/research-area/recommendations" },
    ],
    Applied: [
      { type: "followup", label: "Follow up with Janet Wu this week", detail: "A brief message noting your continued interest and your experience with large-scale ML systems.", url: "https://www.linkedin.com/in/janet-wu-netflix" },
    ],
    Interviewing: [
      { type: "prepare", label: "Be ready to discuss collaborative filtering vs. neural approaches", detail: "Netflix's recommendations team will probe your knowledge of both classical and deep-learning-based recommendation techniques. Know the tradeoffs." },
      { type: "connect", label: "Send a thank-you note after each round", detail: "A brief note to Janet Wu within 24 hours after each interview.", url: "https://www.linkedin.com/in/janet-wu-netflix" },
    ],
  },
  "waymo-ml": {
    Saved: [
      { type: "connect", label: "Connect with Derek Pham on LinkedIn", detail: "Derek recruits technical roles at Waymo. Mention your PyTorch expertise and interest in applied ML in safety-critical systems.", url: "https://www.linkedin.com/in/derek-pham-waymo" },
      { type: "learn", label: "Review 3D object detection fundamentals (PointNet, SECOND)", detail: "Waymo's perception team works with LiDAR and camera fusion. PointNet and SECOND are foundational papers worth reading.", url: "https://arxiv.org/abs/1612.00593" },
    ],
    Applied: [
      { type: "followup", label: "Follow up with Derek Pham this week", detail: "A brief message noting your continued interest in perception ML.", url: "https://www.linkedin.com/in/derek-pham-waymo" },
    ],
    Interviewing: [
      { type: "prepare", label: "Prepare to discuss sensor fusion and latency constraints", detail: "Real-time inference under strict latency budgets is central to Waymo's work. Think through how you'd optimize a model for 10ms inference on-device." },
      { type: "connect", label: "Send a thank-you note after each round", detail: "A brief note to Derek Pham within 24 hours after each interview.", url: "https://www.linkedin.com/in/derek-pham-waymo" },
    ],
  },
  "twosigma-quant": {
    Saved: [
      { type: "connect", label: "Connect with Laura Bennett on LinkedIn", detail: "Laura recruits quantitative researchers at Two Sigma. A message noting your statistics and ML background and interest in systematic strategies is a strong opener.", url: "https://www.linkedin.com/in/laura-bennett-twosigma" },
      { type: "prepare", label: "Brush up on time-series analysis and stationarity", detail: "Two Sigma's interviews are statistics-heavy. Be comfortable with ARIMA, cointegration, and regime detection — not just ML buzzwords." },
    ],
    Applied: [
      { type: "followup", label: "Follow up with Laura Bennett this week", detail: "A brief note noting your continued interest and your quant-relevant skills.", url: "https://www.linkedin.com/in/laura-bennett-twosigma" },
    ],
    Interviewing: [
      { type: "prepare", label: "Practice coding quant problems in Python (pandas, numpy)", detail: "Two Sigma's coding rounds often involve time-series data manipulation. Practice common patterns: rolling windows, event-driven feature engineering, vectorized ops." },
      { type: "connect", label: "Send a thank-you note after each round", detail: "A brief note to Laura Bennett within 24 hours after each interview.", url: "https://www.linkedin.com/in/laura-bennett-twosigma" },
    ],
  },
  "anthropic-safety": {
    Saved: [
      { type: "connect", label: "Connect with Marcus Hall on LinkedIn", detail: "Marcus recruits for Anthropic's research team. A message connecting your NLP work to alignment research questions is a compelling opener.", url: "https://www.linkedin.com/in/marcus-hall-anthropic" },
      { type: "learn", label: "Read Anthropic's core alignment papers", detail: "Constitutional AI and interpretability papers (e.g. Toy Models of Superposition) are central to Anthropic's research agenda. Reading them will shape a sharper conversation.", url: "https://www.anthropic.com/research" },
    ],
    Applied: [
      { type: "followup", label: "Follow up with Marcus Hall this week", detail: "A brief message noting your continued interest and a specific Anthropic research question you find compelling.", url: "https://www.linkedin.com/in/marcus-hall-anthropic" },
    ],
    Interviewing: [
      { type: "prepare", label: "Prepare a 'why alignment matters' narrative", detail: "Anthropic interviews will probe your genuine motivation for safety research. Have a clear, honest answer that connects to your research background." },
      { type: "connect", label: "Send a thank-you note after each round", detail: "A brief note to Marcus Hall within 24 hours after each interview.", url: "https://www.linkedin.com/in/marcus-hall-anthropic" },
    ],
  },
};

// ─── Marcus Thompson · Marketing jobs ────────────────────────────────────────
const marketingSteps: Record<string, Partial<Record<Status, NextStep[]>>> = {
  "spotify-growth": {
    Saved: [
      { type: "connect", label: "Connect with Tara Osei on LinkedIn", detail: "Tara recruits for Spotify's marketing team. A message referencing your Duolingo paid social experience and interest in subscription growth is a natural fit.", url: "https://www.linkedin.com/in/tara-osei-spotify" },
      { type: "prepare", label: "Research Spotify Premium's current subscriber positioning", detail: "Look at Spotify's marketing across paid and owned channels before your interview. Having a point of view on what they're doing well (or not) shows commercial acumen." },
    ],
    Applied: [
      { type: "followup", label: "Follow up with Tara Osei this week", detail: "A brief LinkedIn message noting your continued interest in the Growth Marketing Manager role.", url: "https://www.linkedin.com/in/tara-osei-spotify" },
      { type: "prepare", label: "Build a 1-page paid social performance teardown", detail: "Spotify will want to see how you think about media efficiency. Put together a simple analysis of a paid social campaign: spend, CPM, CTR, conversion, and your recommendations." },
    ],
    Interviewing: [
      { type: "prepare", label: "Prepare a 3-month growth channel strategy case", detail: "Spotify's case study round typically asks for a channel strategy for a new market or product. Prepare a data-driven plan with clear KPIs, budget allocation, and expected outcomes." },
      { type: "connect", label: "Send a thank-you note after each round", detail: "Email Tara Osei within 24 hours after each interview. Reference a specific growth challenge from the conversation.", url: "https://www.linkedin.com/in/tara-osei-spotify" },
    ],
  },
  "notion-marketing": {
    Saved: [
      { type: "connect", label: "Connect with Yuki Tanaka on LinkedIn", detail: "Yuki is Notion's Talent Partner. A message about your brand storytelling experience and consumer-product background is a good fit.", url: "https://www.linkedin.com/in/yuki-tanaka-notion" },
      { type: "prepare", label: "Build a Notion page to plan your job search", detail: "If you're applying for a Notion marketing role, using the product creatively is a signal. Use it actively and you'll have genuine product opinions to share.", url: "https://www.notion.so" },
    ],
    Applied: [
      { type: "followup", label: "Follow up with Yuki Tanaka this week", detail: "A brief message noting your continued interest in the Brand Marketing Manager role.", url: "https://www.linkedin.com/in/yuki-tanaka-notion" },
    ],
    Interviewing: [
      { type: "prepare", label: "Prepare a product launch campaign framework", detail: "Notion will want to see how you'd take a new feature from zero to awareness. Have a simple campaign structure ready: audience, message, channels, metrics." },
      { type: "connect", label: "Send a thank-you note after each round", detail: "A brief note to Yuki Tanaka within 24 hours after each interview.", url: "https://www.linkedin.com/in/yuki-tanaka-notion" },
    ],
  },
  "shopify-perf": {
    Saved: [
      { type: "connect", label: "Connect with Ben Carter on LinkedIn", detail: "Ben recruits for Shopify's performance marketing team. A message about your budget management experience at Duolingo is directly relevant.", url: "https://www.linkedin.com/in/ben-carter-shopify" },
      { type: "learn", label: "Get certified in Google Ads (free, 2 hours)", detail: "Google Ads certification is listed as required. If you haven't certified recently, the Google Skillshop cert refreshes your credentials quickly.", url: "https://skillshop.withgoogle.com/googleads" },
    ],
    Applied: [
      { type: "followup", label: "Follow up with Ben Carter this week", detail: "A brief message noting your continued interest in the Performance Marketing Lead role.", url: "https://www.linkedin.com/in/ben-carter-shopify" },
    ],
    Interviewing: [
      { type: "prepare", label: "Prepare a media mix and attribution talk-track", detail: "Shopify will probe your understanding of multi-touch attribution, incrementality testing, and budget trade-offs across channels. Have a framework ready." },
      { type: "connect", label: "Send a thank-you note after each round", detail: "A brief note to Ben Carter within 24 hours after each interview.", url: "https://www.linkedin.com/in/ben-carter-shopify" },
    ],
  },
  "canva-analytics": {
    Saved: [
      { type: "connect", label: "Connect with Sophie Lin on LinkedIn", detail: "Sophie works in People & Talent at Canva. A message about your SQL and measurement background is a strong fit.", url: "https://www.linkedin.com/in/sophie-lin-canva" },
      { type: "learn", label: "Learn about marketing mix modeling basics", detail: "Marketing mix modeling (MMM) is becoming standard in analytics-heavy marketing orgs. A short read on the fundamentals will help you speak the language.", url: "https://towardsdatascience.com/marketing-mix-modelling-101-ad1c4b7b1991" },
    ],
    Applied: [
      { type: "followup", label: "Follow up with Sophie Lin this week", detail: "A brief message noting your continued interest in the Marketing Analytics Manager role.", url: "https://www.linkedin.com/in/sophie-lin-canva" },
    ],
    Interviewing: [
      { type: "prepare", label: "Prepare an incrementality testing example", detail: "Canva's analytics team will want to know how you've measured true campaign lift. Have a geo-holdout or matched-market test example ready." },
      { type: "connect", label: "Send a thank-you note after each round", detail: "A brief note to Sophie Lin within 24 hours after each interview.", url: "https://www.linkedin.com/in/sophie-lin-canva" },
    ],
  },
  "duolingo-sr": {
    Saved: [
      { type: "connect", label: "Connect with Nina Roberts on LinkedIn", detail: "Nina is Duolingo's Head of Talent. A message noting your Duolingo internship and interest in growing with the team is a natural conversation.", url: "https://www.linkedin.com/in/nina-roberts-duolingo" },
      { type: "referral", label: "Reach out to your Duolingo manager for a referral", detail: "You have an existing relationship at Duolingo from your current role. A referral from your manager or a colleague will carry significant weight for a senior role." },
    ],
    Applied: [
      { type: "followup", label: "Follow up with Nina Roberts this week", detail: "A message noting your continued interest in growing into the Senior Growth Marketing Manager role.", url: "https://www.linkedin.com/in/nina-roberts-duolingo" },
    ],
    Interviewing: [
      { type: "prepare", label: "Prepare a people management story", detail: "The senior role includes managing two associates. Have a clear story about a time you mentored or coordinated work across a small team." },
      { type: "connect", label: "Send a thank-you note after each round", detail: "A brief note to Nina Roberts within 24 hours after each interview.", url: "https://www.linkedin.com/in/nina-roberts-duolingo" },
    ],
  },
  "hubspot-demand": {
    Saved: [
      { type: "connect", label: "Connect with Chris Patel on LinkedIn", detail: "Chris recruits for HubSpot's marketing team. A message about your lifecycle email and demand gen experience is directly relevant.", url: "https://www.linkedin.com/in/chris-patel-hubspot" },
      { type: "prepare", label: "Review HubSpot's inbound marketing methodology", detail: "HubSpot's culture is deeply shaped by inbound marketing principles. Reading their framework before your interview shows you speak their language.", url: "https://www.hubspot.com/inbound-marketing" },
    ],
    Applied: [
      { type: "followup", label: "Follow up with Chris Patel this week", detail: "A brief message noting your continued interest in the Demand Generation Manager role.", url: "https://www.linkedin.com/in/chris-patel-hubspot" },
    ],
    Interviewing: [
      { type: "prepare", label: "Prepare an MQL quality improvement story", detail: "HubSpot's demand gen team cares about lead quality, not just volume. Have a story about how you worked with sales to improve conversion from MQL to pipeline." },
      { type: "connect", label: "Send a thank-you note after each round", detail: "A brief note to Chris Patel within 24 hours after each interview.", url: "https://www.linkedin.com/in/chris-patel-hubspot" },
    ],
  },
};

// ─── Sophie Chen · Finance jobs ───────────────────────────────────────────────
const financeSteps: Record<string, Partial<Record<Status, NextStep[]>>> = {
  "gs-ib": {
    Saved: [
      { type: "connect", label: "Connect with Victoria Shaw on LinkedIn", detail: "Victoria handles campus recruiting for Goldman Sachs. A message noting your Goldman internship and interest in returning full-time is a natural fit.", url: "https://www.linkedin.com/in/victoria-shaw-gs" },
      { type: "referral", label: "Ask your Goldman internship manager for a referral", detail: "You have a direct connection from your summer analyst role. A strong referral from your internship team can fast-track your application." },
    ],
    Applied: [
      { type: "followup", label: "Follow up with Victoria Shaw this week", detail: "A brief message reaffirming your interest in returning to Goldman full-time after your internship.", url: "https://www.linkedin.com/in/victoria-shaw-gs" },
      { type: "prepare", label: "Prepare your 'why Goldman full-time' narrative", detail: "Connect the specific deals and teams you experienced during the internship to what you want to build in the next 2–3 years." },
    ],
    Interviewing: [
      { type: "prepare", label: "Review LBO and DCF modeling — timed practice", detail: "Goldman's technical screens are fast and precise. Practice a full LBO from scratch in under 90 minutes using the same deal type (SaaS M&A) you worked on during your internship." },
      { type: "connect", label: "Send a thank-you note after each round", detail: "Email Victoria Shaw within 24 hours after each interview. Reference a specific deal or team topic from the conversation.", url: "https://www.linkedin.com/in/victoria-shaw-gs" },
    ],
  },
  "jpm-ib": {
    Saved: [
      { type: "connect", label: "Connect with Daniel Park on LinkedIn", detail: "Daniel coordinates campus recruiting at JPMorgan. A message about your Fidelity equity research background and interest in the Healthcare group is relevant.", url: "https://www.linkedin.com/in/daniel-park-jpm" },
      { type: "prepare", label: "Research JPMorgan's recent healthcare deals", detail: "Review their recent M&A and IPO transactions in biopharma and medtech on Bloomberg or their press releases. Being familiar with live deal context is a strong signal." },
    ],
    Applied: [
      { type: "followup", label: "Follow up with Daniel Park this week", detail: "A brief message noting your continued interest in the Healthcare IB Analyst role.", url: "https://www.linkedin.com/in/daniel-park-jpm" },
    ],
    Interviewing: [
      { type: "prepare", label: "Prepare for Superday: 5 behavioral + 3 technical stories", detail: "JPMorgan Superdays are long. Have crisp STAR stories for: leadership, teamwork, failure, analytical challenge, and 'why JPMorgan Healthcare.' Also prep: DCF walkthrough, comparable company analysis, and M&A synergies." },
      { type: "connect", label: "Send a thank-you note after each round", detail: "Email Daniel Park within 24 hours after each interview. Reference something specific from the technical or fit discussion.", url: "https://www.linkedin.com/in/daniel-park-jpm" },
    ],
  },
  "blackrock-pa": {
    Saved: [
      { type: "connect", label: "Connect with Rachel Kim on LinkedIn", detail: "Rachel is BlackRock's Campus Recruiter. A message about your Python and quantitative modeling background is directly relevant.", url: "https://www.linkedin.com/in/rachel-kim-blackrock" },
      { type: "learn", label: "Learn portfolio risk metrics (VaR, Sharpe ratio, beta)", detail: "BlackRock's portfolio analytics team uses these daily. If you're less familiar, the CFA Institute has free introductory material.", url: "https://www.cfainstitute.org/membership/professional-development/refresher-readings" },
    ],
    Applied: [
      { type: "followup", label: "Follow up with Rachel Kim this week", detail: "A brief message noting your continued interest in the Portfolio Analyst role.", url: "https://www.linkedin.com/in/rachel-kim-blackrock" },
    ],
    Interviewing: [
      { type: "prepare", label: "Be ready to discuss factor investing and systematic strategies", detail: "BlackRock's Systematic Active Equity team will probe your understanding of factor models (value, momentum, quality). Have opinions on how they're constructed and their limitations." },
      { type: "connect", label: "Send a thank-you note after each round", detail: "A brief note to Rachel Kim within 24 hours after each interview.", url: "https://www.linkedin.com/in/rachel-kim-blackrock" },
    ],
  },
  "citadel-fin": {
    Saved: [
      { type: "connect", label: "Connect with James Wu on LinkedIn", detail: "James handles talent acquisition at Citadel. A message about your quantitative finance interests is a good opener.", url: "https://www.linkedin.com/in/james-wu-citadel" },
      { type: "prepare", label: "Practice mental math and estimation problems", detail: "Citadel's interviews are known for fast quantitative reasoning. Practice 10 market sizing and mental math problems per day leading up to your application." },
    ],
    Applied: [
      { type: "followup", label: "Follow up with James Wu this week", detail: "A brief message noting your continued interest in the Fixed Income Analyst role.", url: "https://www.linkedin.com/in/james-wu-citadel" },
    ],
    Interviewing: [
      { type: "prepare", label: "Review fixed income basics (duration, yield curves, credit spreads)", detail: "Citadel's Global Fixed Income team will expect technical depth on bond pricing, duration, and credit. Have clear explanations ready." },
      { type: "connect", label: "Send a thank-you note after each round", detail: "A brief note to James Wu within 24 hours after each interview.", url: "https://www.linkedin.com/in/james-wu-citadel" },
    ],
  },
  "ms-equity": {
    Saved: [
      { type: "connect", label: "Connect with Lauren Adams on LinkedIn", detail: "Lauren recruits for Morgan Stanley's research division. A message connecting your Fidelity equity research experience to enterprise software coverage is a strong fit.", url: "https://www.linkedin.com/in/lauren-adams-ms" },
      { type: "prepare", label: "Build a 1-page equity research note on a software stock", detail: "Morgan Stanley will want to see your analytical process. Write a short note on any public SaaS company: valuation, thesis, and 1 risk. It's also a great interview talking point." },
    ],
    Applied: [
      { type: "followup", label: "Follow up with Lauren Adams this week", detail: "A brief message noting your continued interest in the Equity Research Analyst role.", url: "https://www.linkedin.com/in/lauren-adams-ms" },
    ],
    Interviewing: [
      { type: "prepare", label: "Prepare a stock pitch for a software company", detail: "MS Equity Research interviews typically include a stock pitch. Choose a company you've analyzed, and have a bull case, bear case, and price target ready." },
      { type: "connect", label: "Send a thank-you note after each round", detail: "A brief note to Lauren Adams within 24 hours after each interview.", url: "https://www.linkedin.com/in/lauren-adams-ms" },
    ],
  },
  "sequoia-vc": {
    Saved: [
      { type: "connect", label: "Connect with Amy Zhang on LinkedIn", detail: "Amy works in operations at Sequoia. A message about your financial modeling background and interest in early-stage investing is a natural conversation.", url: "https://www.linkedin.com/in/amy-zhang-sequoia" },
      { type: "prepare", label: "Research Sequoia's recent portfolio companies", detail: "Understand Sequoia's investment thesis and their current portfolio. Having opinions on 2–3 recent investments shows you're thinking like an investor.", url: "https://www.sequoiacap.com/companies/" },
    ],
    Applied: [
      { type: "followup", label: "Follow up with Amy Zhang this week", detail: "A brief message noting your continued interest in the VC Analyst role.", url: "https://www.linkedin.com/in/amy-zhang-sequoia" },
    ],
    Interviewing: [
      { type: "prepare", label: "Prepare a 5-minute sourcing pitch on an early-stage company", detail: "Sequoia's process often includes evaluating a startup you've sourced. Find a company at seed/Series A that you'd argue Sequoia should invest in, and be ready to defend it." },
      { type: "connect", label: "Send a thank-you note after each round", detail: "A brief note to Amy Zhang within 24 hours after each interview.", url: "https://www.linkedin.com/in/amy-zhang-sequoia" },
    ],
  },
};

// ─── Elena Rivera · Design jobs ───────────────────────────────────────────────
const designSteps: Record<string, Partial<Record<Status, NextStep[]>>> = {
  "apple-hci": {
    Saved: [
      { type: "connect", label: "Connect with Claire Yoon on LinkedIn", detail: "Claire recruits designers at Apple. A note about your systems thinking and your interest in human-computer interaction is a strong opener.", url: "https://www.linkedin.com/in/claire-yoon-apple" },
      { type: "prepare", label: "Build a focused portfolio case study on a complex interaction", detail: "Apple HCI roles prioritize depth over breadth. Pick your strongest interaction design case — ideally one with prototypes — and tighten the narrative." },
    ],
    Applied: [
      { type: "followup", label: "Follow up with Claire Yoon this week", detail: "A brief message noting your continued interest in the HCI Product Designer role.", url: "https://www.linkedin.com/in/claire-yoon-apple" },
    ],
    Interviewing: [
      { type: "prepare", label: "Be ready to do a critique of an Apple product", detail: "Apple interviews often include a live product critique. Practice giving structured, specific feedback on something like the Apple Watch app layout or a macOS settings flow." },
      { type: "connect", label: "Send a thank-you note after each round", detail: "A brief note to Claire Yoon within 24 hours after each interview.", url: "https://www.linkedin.com/in/claire-yoon-apple" },
    ],
  },
  "figma-design": {
    Saved: [
      { type: "connect", label: "Connect with Leo Morales on LinkedIn", detail: "Leo recruits designers at Figma. A message about your component library work at Canva and your research-first approach is directly relevant.", url: "https://www.linkedin.com/in/leo-morales-figma" },
      { type: "prepare", label: "Complete a design exercise for the community surface", detail: "Before your interview, sketch a quick concept for a Figma community feature. It demonstrates initiative and shows you think about the product outside of work hours." },
    ],
    Applied: [
      { type: "followup", label: "Follow up with Leo Morales this week", detail: "A brief message noting your continued interest in the Community Product Designer role.", url: "https://www.linkedin.com/in/leo-morales-figma" },
    ],
    Interviewing: [
      { type: "prepare", label: "Prepare a portfolio walkthrough with explicit research framing", detail: "Figma's design interviews focus on process, not output. Walk through one project end-to-end: the research insight that shaped the direction, the tradeoffs you made, and the outcome." },
      { type: "connect", label: "Send a thank-you note after each round", detail: "A brief note to Leo Morales within 24 hours after each interview.", url: "https://www.linkedin.com/in/leo-morales-figma" },
    ],
  },
  "airbnb-design": {
    Saved: [
      { type: "connect", label: "Connect with Nadia Flores on LinkedIn", detail: "Nadia leads design talent at Airbnb. A message about your Canva template work and research-first approach is a compelling opener.", url: "https://www.linkedin.com/in/nadia-flores-airbnb" },
      { type: "prepare", label: "Think through the host listing creation experience", detail: "Before your interview, use Airbnb's host portal and map the full listing flow. Bring one specific observation about where it could be simpler or clearer." },
    ],
    Applied: [
      { type: "followup", label: "Follow up with Nadia Flores this week", detail: "A brief message noting your continued interest in the Senior Product Designer, Host role.", url: "https://www.linkedin.com/in/nadia-flores-airbnb" },
    ],
    Interviewing: [
      { type: "prepare", label: "Prepare a portfolio case that shows host-side empathy", detail: "Airbnb's host team will want to see that you can hold two users (host and guest) in your head simultaneously. Walk through a case where you designed for a supply-side user." },
      { type: "connect", label: "Send a thank-you note after each round", detail: "A brief note to Nadia Flores within 24 hours after each interview.", url: "https://www.linkedin.com/in/nadia-flores-airbnb" },
    ],
  },
  "uber-design-sys": {
    Saved: [
      { type: "connect", label: "Connect with Kevin Tran on LinkedIn", detail: "Kevin recruits designers at Uber. A message about your Canva component library work is directly relevant to this design systems role.", url: "https://www.linkedin.com/in/kevin-tran-uber" },
      { type: "prepare", label: "Review Uber's Base design system documentation", detail: "Uber's Base Design System is public. Reading their documentation will give you specific vocabulary and show you've done your homework.", url: "https://base.uber.com/" },
    ],
    Applied: [
      { type: "followup", label: "Follow up with Kevin Tran this week", detail: "A brief message noting your continued interest in the Design Systems role.", url: "https://www.linkedin.com/in/kevin-tran-uber" },
    ],
    Interviewing: [
      { type: "prepare", label: "Prepare a component audit example", detail: "Design systems interviews often include discussing how you'd audit an existing component for consistency, accessibility, and scalability. Walk through one you've done or practiced." },
      { type: "connect", label: "Send a thank-you note after each round", detail: "A brief note to Kevin Tran within 24 hours after each interview.", url: "https://www.linkedin.com/in/kevin-tran-uber" },
    ],
  },
  "notion-design": {
    Saved: [
      { type: "connect", label: "Connect with Ari Cohen on LinkedIn", detail: "Ari works in Talent at Notion. A message about your block-editor interest and design systems experience is a natural fit.", url: "https://www.linkedin.com/in/ari-cohen-notion" },
    ],
    Applied: [
      { type: "followup", label: "Follow up with Ari Cohen this week", detail: "A brief message noting your continued interest in the Core Editor Product Designer role.", url: "https://www.linkedin.com/in/ari-cohen-notion" },
    ],
    Interviewing: [
      { type: "prepare", label: "Prepare a 'reduce friction in the editor' concept", detail: "Notion interviews often include a quick design challenge around the core editing experience. Have 2–3 ideas for making the block editor feel more intuitive." },
      { type: "connect", label: "Send a thank-you note after each round", detail: "A brief note to Ari Cohen within 24 hours after each interview.", url: "https://www.linkedin.com/in/ari-cohen-notion" },
    ],
  },
  "adobe-ux": {
    Saved: [
      { type: "connect", label: "Connect with Isabelle Grant on LinkedIn", detail: "Isabelle recruits for Adobe's research team. A message about your research portfolio and your Headspace onboarding work is a strong opener.", url: "https://www.linkedin.com/in/isabelle-grant-adobe" },
      { type: "prepare", label: "Research Adobe Express and its non-designer target user", detail: "Adobe Express is designed for non-designers — a very different audience from Canva's power users. Understanding this distinction before your interview is important." },
    ],
    Applied: [
      { type: "followup", label: "Follow up with Isabelle Grant this week", detail: "A brief message noting your continued interest in the UX Research Lead role.", url: "https://www.linkedin.com/in/isabelle-grant-adobe" },
    ],
    Interviewing: [
      { type: "prepare", label: "Prepare a research roadmap for a new product team", detail: "Adobe will want to see how you'd scope a research roadmap from scratch. Walk through how you'd prioritize foundational vs. evaluative studies for a team that has no prior research." },
      { type: "connect", label: "Send a thank-you note after each round", detail: "A brief note to Isabelle Grant within 24 hours after each interview.", url: "https://www.linkedin.com/in/isabelle-grant-adobe" },
    ],
  },
};

const allJobSteps: Record<string, Partial<Record<Status, NextStep[]>>> = {
  ...jobSteps,
  ...sweSteps,
  ...mlSteps,
  ...marketingSteps,
  ...financeSteps,
  ...designSteps,
};

// Message templates keyed by `${jobId}:${status}:${type}`.
// Only "connect", "followup", and "referral" types carry templates.
const T: Record<string, string> = {
  // ── Alex Morgan ─────────────────────────────────────────────────────────────
  "northstar:Saved:connect":      "Hi Sarah, I saw the Associate Product Analyst role at Northstar Labs and wanted to reach out directly. I'm a Cornell Tech grad with analytics experience at Spotify and Deloitte — from SQL dashboards to A/B experiments. I think there's a strong match and would love to connect for a quick chat!",
  "northstar:Saved:referral":     "Hi [Name], hope you're doing well! I'm applying for the Product Analyst role at Northstar Labs and would really value your support. Given your experience there, would you be open to a 15-minute chat and a referral? I think my analytics background at Deloitte and Cornell Tech makes me a strong fit.",
  "northstar:Applied:followup":   "Hi Sarah, I applied for the Associate Product Analyst role at Northstar Labs last week and wanted to follow up. My SQL and dashboard experience maps closely to what you're looking for, and I'm genuinely excited about the team. Would you have a few minutes for a quick call this week?",
  "northstar:Interviewing:connect": "Hi Sarah, I really enjoyed our conversation today — the focus on experiment-driven decisions is exactly what I find most exciting. I'd love to stay in touch and hope to hear about next steps soon. Thank you again for your time!",

  "forma:Saved:connect":          "Hi Marcus, I'm interested in the Product Operations Associate role at Forma and wanted to reach out. My background in cross-functional coordination at Spotify and Deloitte lines up well with what you're looking for. Would love to connect briefly!",
  "forma:Applied:followup":       "Hi Marcus, I applied for the Product Operations role at Forma last week. I'm very drawn to how Forma bridges product and go-to-market, and I think my experience coordinating across teams at Deloitte is a strong fit. Would you have 15 minutes to chat?",
  "forma:Interviewing:connect":   "Hi Marcus, thank you for the interview — I came away even more excited about the ops challenges at Forma. I appreciate the time and look forward to hearing about next steps!",

  "layers:Saved:connect":         "Hi Priya, I'm reaching out about the Junior Business Analyst role at Layers. I have a strong SQL and reporting background from Deloitte and Spotify and would love to bring that to your team. Would be great to connect!",
  "layers:Applied:followup":      "Hi Priya, I applied for the Junior BA role at Layers a few days ago and wanted to follow up. I think my SQL and reporting experience is a solid match, and I'm excited about the analytical culture you're building. Would you have a few minutes this week?",
  "layers:Interviewing:connect":  "Hi Priya, thank you for the interview at Layers — the reporting and data infrastructure challenges you described are exactly what I want to work on. Looking forward to hearing about next steps!",

  "glossier:Saved:connect":       "Hi Jamie, I'm interested in the Marketing Analyst role at Glossier and wanted to reach out. My background in product analytics and A/B testing from Spotify and Deloitte is a natural fit for Glossier's data-driven creative approach. Would love to connect!",
  "glossier:Applied:followup":    "Hi Jamie, I applied for the Marketing Analyst role at Glossier last week. I'm a huge fan of how data-informed Glossier's brand work is, and I think my A/B testing and attribution experience is a strong match. Would you have a few minutes to chat?",
  "glossier:Interviewing:connect":"Hi Jamie, thank you for the interview — I loved hearing about the testing culture at Glossier. I'm very excited about this opportunity and hope to connect again soon. Thank you for your time!",

  "sinai:Saved:connect":          "Hi Dr. Kim, I'm very interested in the Healthcare Data Analyst role at Mount Sinai and wanted to reach out. My SQL and Python experience, combined with a genuine interest in clinical impact, feels like a strong fit for your team. Would love to connect!",
  "sinai:Applied:followup":       "Hi Dr. Kim, I applied for the Healthcare Data Analyst role at Mount Sinai last week. I'm drawn to the clinical impact of this work, and my SQL and data viz background maps well to the requirements. Would you have a few minutes to chat?",
  "sinai:Interviewing:connect":   "Hi Dr. Kim, thank you for the interview — I found the clinical use cases you described fascinating. I'm very excited about contributing to Mount Sinai's research mission. Looking forward to next steps!",

  "figma-ux:Saved:connect":       "Hi Nina, I'm interested in the UX Researcher role at Figma and wanted to reach out. My user research background and familiarity with design workflows feel like a natural fit for Figma's product team. Would love to connect!",
  "figma-ux:Applied:followup":    "Hi Nina, I applied for the UX Researcher role at Figma last week. I'm excited about the chance to do research on a product I use and love daily, and I think my research portfolio is a strong match. Would you have 15 minutes this week?",
  "figma-ux:Interviewing:connect":"Hi Nina, thank you for the interview — the research program at Figma sounds incredibly thoughtful. I remain very excited and look forward to hearing about next steps!",

  "hubspot:Saved:connect":        "Hi Tom, I'm interested in the Content Strategist role at HubSpot and wanted to reach out. My background in data-driven content and stakeholder communication maps well to HubSpot's inbound philosophy. Would love to connect!",
  "hubspot:Applied:followup":     "Hi Tom, I applied for the Content Strategist role at HubSpot last week. I love HubSpot's content-first culture and think my analytical approach to content strategy is a strong fit. Would you have a few minutes this week?",
  "hubspot:Interviewing:connect": "Hi Tom, thank you for the interview — I came away even more enthusiastic about the content mission at HubSpot. I appreciate your time and look forward to next steps!",

  "mckinsey:Saved:connect":       "Hi Amanda, I wanted to reach out about McKinsey's Operations Analyst program. My background spans consulting at Deloitte and analytics at Cornell Tech, and I'm very drawn to the Operations Practice's approach to process transformation. Would love to connect!",
  "mckinsey:Saved:referral":      "Hi [Name], hope you're doing well! I'm applying to McKinsey's Operations Analyst program this cycle and would really value your support. Would you be open to a quick 15-minute chat and potentially a referral? My consulting and analytics background at Deloitte feels like a strong fit for the practice.",
  "mckinsey:Applied:followup":    "Hi Amanda, I applied for the Operations Analyst role at McKinsey last week and wanted to follow up. My experience at Deloitte — particularly the process transformation work — feels very relevant, and I'm very excited about this opportunity. Would you have a few minutes this week?",
  "mckinsey:Interviewing:connect":"Hi Amanda, thank you for the case interview today. I found the process challenging and genuinely energizing — exactly the kind of problem-solving environment I'm looking for. I look forward to hearing about next steps!",

  // ── Jordan Kim · SWE ────────────────────────────────────────────────────────
  "stripe-fe:Saved:connect":      "Hi Lena, I wanted to reach out about the Frontend Engineer role at Stripe. I'm a CS grad from UC Berkeley with frontend internships at Coinbase and Palantir — including shipping accessible UI components and improving load performance. Stripe's Dashboard work is exactly the kind of product challenge I'm looking for. Would love to connect!",
  "stripe-fe:Applied:followup":   "Hi Lena, I applied for the Frontend Engineer role at Stripe last week. My work on accessible, performance-critical UI at Coinbase and Palantir feels very aligned with what your team is building. Would you have a few minutes this week?",
  "stripe-fe:Interviewing:connect":"Hi Lena, thank you for the system design interview today — the conversation about rendering performance and real-time data was exactly the kind of problem I love. I'm very excited about this opportunity. Looking forward to next steps!",

  "figma-swe:Saved:connect":      "Hi Chris, I'm interested in the Software Engineer role on Figma's editor team and wanted to reach out. I have strong TypeScript and React experience, and I'm particularly excited about the canvas rendering and collaborative editing challenges. Would love to connect!",
  "figma-swe:Applied:followup":   "Hi Chris, I applied for the Editor Engineer role at Figma last week. I find the technical depth of Figma's editor — real-time sync, canvas rendering — genuinely exciting, and I think my background is a strong match. Would you have 15 minutes this week?",
  "figma-swe:Interviewing:connect":"Hi Chris, thank you for the technical interview — I found the collaboration algorithm discussion fascinating. I'm very excited about contributing to Figma's editor and look forward to hearing about next steps!",

  "airbnb-fe:Saved:connect":      "Hi Maya, I wanted to reach out about the Frontend Engineer role on Airbnb's Guest Experience team. I have strong React and TypeScript experience from Coinbase and Palantir, and I'm drawn to the scale and user impact of Airbnb's search product. Would love to connect!",
  "airbnb-fe:Applied:followup":   "Hi Maya, I applied for the Frontend Engineer role at Airbnb last week. My A/B testing experience and consumer-facing product background feel like a strong fit for the Guest Experience team. Would you have a few minutes this week?",

  "vercel-platform:Saved:connect":"Hi Sam, I'm interested in the Platform Engineer role at Vercel and wanted to reach out. I have Node.js and TypeScript experience and I'm very familiar with the Next.js ecosystem — having shipped production apps on Vercel's platform myself. Would love to connect!",
  "vercel-platform:Applied:followup":"Hi Sam, I applied for the Platform Engineer role at Vercel last week. My experience with the Next.js toolchain and build pipelines feels very relevant, and I'm excited about improving the developer experience at scale. Would you have 15 minutes this week?",

  "linear-fe:Saved:connect":      "Hi Kai, I wanted to reach out about the Software Engineer role at Linear. I've been using Linear daily for the past month and am consistently impressed by the performance and thoughtfulness of the product. I have strong React, TypeScript, and GraphQL experience and would love to contribute to what you're building. Would you be open to a quick chat?",
  "linear-fe:Applied:followup":   "Hi Kai, I applied for the Software Engineer role at Linear last week. I genuinely love the product — the performance and keyboard-first UX is a constant source of inspiration — and I think my frontend background is a strong technical fit. Would you have a few minutes?",

  "notion-swe:Saved:connect":     "Hi Priya, I'm interested in the Frontend Engineer role on Notion's Core Product team. I have strong React and TypeScript experience and I'm excited about the collaborative editing and real-time sync challenges. Would love to connect!",
  "notion-swe:Applied:followup":  "Hi Priya, I applied for the Core Product Engineer role at Notion last week. The technical challenges around block editing and real-time sync are exactly what I want to work on, and I think my background is a strong match. Would you have 15 minutes this week?",

  // ── Priya Patel · ML ────────────────────────────────────────────────────────
  "openai-ml:Saved:connect":      "Hi Emily, I wanted to reach out about the Research Engineer role at OpenAI. I'm a PhD candidate at MIT specializing in NLP, with research internships at DeepMind and Meta AI and two papers at NeurIPS. OpenAI's work on large-scale language models is exactly where I want to focus next. Would love to connect!",
  "openai-ml:Applied:followup":   "Hi Emily, I submitted my application for the Research Engineer role at OpenAI last week. My NLP research background — including work on instruction-following models at DeepMind — feels very aligned with OpenAI's agenda. Would you have a few minutes to chat?",
  "openai-ml:Interviewing:connect":"Hi Emily, thank you for the research presentation round today. I really enjoyed the discussion on scaling and instruction-following tradeoffs — that's exactly the kind of problem I want to spend my career on. Looking forward to hearing about next steps!",

  "databricks-ds:Saved:connect":  "Hi Alex, I'm interested in the Senior Data Scientist role at Databricks and wanted to reach out. My ML research background combined with my experience shipping models at Meta AI feels like a strong match for your data platform team. Would love to connect!",
  "databricks-ds:Applied:followup":"Hi Alex, I applied for the Senior Data Scientist role at Databricks last week. I'm excited about the intersection of ML systems and developer tooling, and I think my research background translates well to applied product data challenges. Would you have 15 minutes this week?",

  "netflix-ds:Saved:connect":     "Hi Janet, I'm interested in the ML Engineer role on Netflix's Recommendations team and wanted to reach out. I have deep NLP and representation learning experience from my MIT PhD and internships at DeepMind and Meta AI, and I'm excited about applying that to personalization at Netflix's scale. Would love to connect!",
  "netflix-ds:Applied:followup":  "Hi Janet, I applied for the ML Engineer role at Netflix last week. My experience with large-scale models and sequential modeling feels very relevant to your recommendation system challenges. Would you have a few minutes this week?",

  "waymo-ml:Saved:connect":       "Hi Derek, I wanted to reach out about the ML Engineer role on Waymo's Perception team. I have strong PyTorch experience and deep interest in applied ML for safety-critical systems. My DeepMind and Meta AI internships gave me good exposure to production ML pipelines at scale. Would love to connect!",
  "waymo-ml:Applied:followup":    "Hi Derek, I applied for the Perception ML Engineer role at Waymo last week. My background in model optimization and production inference pipelines feels very relevant to the latency constraints of autonomous driving. Would you have 15 minutes?",

  "twosigma-quant:Saved:connect": "Hi Laura, I wanted to reach out about the Quantitative Researcher role at Two Sigma. My background combines rigorous statistics from an MIT PhD with experience building ML models at DeepMind and Meta AI — and I've been exploring systematic trading strategies as a research interest. Would love to connect!",
  "twosigma-quant:Applied:followup":"Hi Laura, I applied for the Quant Researcher role at Two Sigma last week. My quantitative modeling background and experience with large-scale ML systems feels like a strong match for your systematic strategies team. Would you have a few minutes?",

  "anthropic-safety:Saved:connect":"Hi Marcus, I wanted to reach out about the Research Scientist role on Anthropic's Alignment team. My NLP PhD research at MIT has increasingly focused on robustness and interpretability, and I find Anthropic's constitutional AI approach deeply compelling. Would love to connect!",
  "anthropic-safety:Applied:followup":"Hi Marcus, I applied for the Research Scientist role at Anthropic last week. My NLP research background and my interest in AI safety as a research agenda feel genuinely aligned with what your team is working on. Would you have 15 minutes?",

  // ── Marcus Thompson · Marketing ─────────────────────────────────────────────
  "spotify-growth:Saved:connect": "Hi Tara, I wanted to reach out about the Growth Marketing Manager role at Spotify. I currently manage $2M in paid social spend at Duolingo — including Meta and TikTok — and I'm excited about applying that experience to Spotify Premium subscriber growth. Would love to connect!",
  "spotify-growth:Applied:followup":"Hi Tara, I applied for the Growth Marketing Manager role at Spotify last week. My experience managing large paid social budgets and driving subscriber acquisition at Duolingo is very directly relevant. Would you have 15 minutes to chat this week?",
  "spotify-growth:Interviewing:connect":"Hi Tara, thank you for the case study round today — I really enjoyed thinking through the subscriber growth challenge with your team. I'm very excited about this opportunity. Looking forward to next steps!",

  "notion-marketing:Saved:connect":"Hi Yuki, I'm interested in the Brand Marketing Manager role at Notion and wanted to reach out. My background in driving growth for consumer apps at Duolingo and Grammarly — including launching campaigns that grew organic traffic by 40% — feels like a strong fit for Notion's brand story. Would love to connect!",
  "notion-marketing:Applied:followup":"Hi Yuki, I applied for the Brand Marketing Manager role at Notion last week. I'm drawn to Notion's clear product narrative and think my experience building brand through content at Grammarly is relevant. Would you have a few minutes?",

  "shopify-perf:Saved:connect":   "Hi Ben, I wanted to reach out about the Performance Marketing Lead role at Shopify. I manage $2M in paid social at Duolingo and have driven a 22% CAC improvement through creative iteration and audience segmentation. I'm very drawn to the merchant acquisition challenge at Shopify's scale. Would love to connect!",
  "shopify-perf:Applied:followup":"Hi Ben, I applied for the Performance Marketing Lead role at Shopify last week. My paid acquisition experience and budget management at Duolingo maps directly to what you're looking for. Would you have 15 minutes this week?",
  "shopify-perf:Interviewing:connect":"Hi Ben, thank you for the interview — the attribution and media mix conversation was exactly the kind of strategic marketing problem I enjoy. I'm very excited about this role. Looking forward to next steps!",

  "canva-analytics:Saved:connect":"Hi Sophie, I'm interested in the Marketing Analytics Manager role at Canva and wanted to reach out. I have strong SQL skills and hands-on A/B testing experience from Duolingo and Grammarly, and I'm excited about building incrementality measurement programs at Canva's scale. Would love to connect!",
  "canva-analytics:Applied:followup":"Hi Sophie, I applied for the Marketing Analytics Manager role at Canva last week. My SQL, A/B testing, and attribution background from Duolingo is a strong technical match, and I'm excited about bringing a measurement-first culture to Canva's marketing org. Would you have 15 minutes?",

  "duolingo-sr:Saved:connect":    "Hi Nina, I wanted to reach out about the Senior Growth Marketing Manager role. I've been on the Growth Marketing team for the past year and a half managing paid social at scale — and I'm very interested in growing into this leadership role. Would love to connect for a quick conversation!",
  "duolingo-sr:Saved:referral":   "Hi [Name], hope things are going well! I'm applying for the Senior Growth Marketing Manager role at Duolingo and would really appreciate your support. I've been on the growth team for over a year managing Meta and TikTok at scale, and I think this is the right next step. Would you be open to a referral?",
  "duolingo-sr:Applied:followup": "Hi Nina, I wanted to follow up on my application for the Senior Growth Marketing Manager role. I've been driving paid social results on the team for the past 18 months and am very motivated to grow into a leadership position here. Would you have 15 minutes?",

  "hubspot-demand:Saved:connect": "Hi Chris, I'm interested in the Demand Generation Manager role at HubSpot and wanted to reach out. My background driving lifecycle email programs and re-engagement campaigns at Duolingo and Grammarly maps well to HubSpot's inbound marketing approach. Would love to connect!",
  "hubspot-demand:Applied:followup":"Hi Chris, I applied for the Demand Generation Manager role at HubSpot last week. My experience building email lifecycle programs and driving MQL quality at Duolingo is very relevant, and I'm excited about HubSpot's mid-market segment. Would you have 15 minutes?",

  // ── Sophie Chen · Finance ────────────────────────────────────────────────────
  "gs-ib:Saved:connect":          "Hi Victoria, I wanted to reach out regarding the full-time Investment Banking Analyst role at Goldman Sachs. I completed my TMT Summer Analyst internship this past summer and worked on two live deals totaling $4.2B — I'm very motivated to return full-time and continue building on that experience. Would love to reconnect!",
  "gs-ib:Saved:referral":         "Hi [Name], I hope things are going well! I'm applying for the full-time Analyst role in Goldman's TMT group and would really value your support. I interned on the team this past summer and worked with you on the [deal] diligence — would you be open to a referral?",
  "gs-ib:Applied:followup":       "Hi Victoria, I submitted my application for the full-time TMT Analyst role at Goldman Sachs last week and wanted to follow up. I had a great experience on the team this summer and am very motivated to continue at Goldman full-time. Would you have a few minutes?",
  "gs-ib:Interviewing:connect":   "Hi Victoria, thank you for arranging the first-round interview — I really enjoyed the conversation with the team. I remain very excited about returning to Goldman and look forward to hearing about next steps!",

  "jpm-ib:Saved:connect":         "Hi Daniel, I wanted to reach out about JPMorgan's Healthcare Investment Banking Analyst program. My equity research background at Fidelity — covering consumer and healthcare — combined with my M&A modeling experience from Goldman makes me very interested in JPMorgan's Healthcare group. Would love to connect!",
  "jpm-ib:Applied:followup":      "Hi Daniel, I applied for the Healthcare IB Analyst role at JPMorgan last week and wanted to follow up. My Goldman internship in TMT M&A and my Fidelity equity research background feel like a strong match for your Healthcare practice. Would you have a few minutes?",
  "jpm-ib:Interviewing:connect":  "Hi Daniel, thank you for arranging the Superday — I'm very excited to meet the Healthcare team and present my experience. Looking forward to it and thank you for your support throughout the process!",

  "blackrock-pa:Saved:connect":   "Hi Rachel, I'm interested in the Portfolio Analyst role on BlackRock's Systematic Active Equity team and wanted to reach out. My Python and financial modeling skills, combined with my Goldman and Fidelity experience, feel like a strong match for a quantitative analytics role. Would love to connect!",
  "blackrock-pa:Applied:followup":"Hi Rachel, I applied for the Portfolio Analyst role at BlackRock last week. My quantitative background — Python, SQL, and financial modeling — maps well to what your team is looking for, and I'm excited about systematic equity strategies. Would you have 15 minutes?",

  "citadel-fin:Saved:connect":    "Hi James, I wanted to reach out about the Finance Analyst role at Citadel. My quantitative modeling background from Goldman and Fidelity, combined with strong Python and data analysis skills, is a good match for the Fixed Income group's work. Would love to connect!",
  "citadel-fin:Applied:followup": "Hi James, I applied for the Finance Analyst role at Citadel's Fixed Income group last week. I'm very drawn to the high-velocity environment and direct exposure to trading desk operations. Would you have a few minutes this week?",

  "ms-equity:Saved:connect":      "Hi Lauren, I wanted to reach out about the Equity Research Analyst role at Morgan Stanley covering enterprise software. My Fidelity background — covering consumer and writing earnings preview notes — translates well to sell-side research, and I'm very excited about the enterprise software sector. Would love to connect!",
  "ms-equity:Applied:followup":   "Hi Lauren, I applied for the Enterprise Software Equity Research Analyst role at Morgan Stanley last week. My Fidelity equity research experience and Goldman modeling background are very relevant, and I'm passionate about the enterprise software sector. Would you have 15 minutes?",

  "sequoia-vc:Saved:connect":     "Hi Amy, I'm interested in the Venture Capital Analyst role at Sequoia and wanted to reach out. My financial modeling background from Goldman and Fidelity, combined with deep familiarity with the enterprise and consumer tech landscape, makes me very excited about early-stage investing. Would love to connect!",
  "sequoia-vc:Applied:followup":  "Hi Amy, I applied for the VC Analyst role at Sequoia last week. My deal diligence experience at Goldman and market research background at Fidelity feel very relevant to the sourcing and due diligence work at Sequoia. Would you have a few minutes?",

  // ── Elena Rivera · Design ────────────────────────────────────────────────────
  "apple-hci:Saved:connect":      "Hi Claire, I wanted to reach out about the HCI Product Designer role at Apple. I've led end-to-end design for complex, high-scale products at Canva and Headspace — including systems thinking and usability research — and I'm deeply excited about shaping human-computer interaction at Apple's level. Would love to connect!",
  "apple-hci:Applied:followup":   "Hi Claire, I applied for the HCI Product Designer role at Apple last week. My portfolio shows depth in interaction design and systems thinking, and I'm very drawn to the hardware-software integration challenges your team works on. Would you have 15 minutes to chat?",

  "figma-design:Saved:connect":   "Hi Leo, I wanted to reach out about the Product Designer role on Figma's Community team. I have strong design systems and user research skills — I built and maintained a component library used by 6 designers at Canva — and I'm a passionate daily Figma user. Would love to connect!",
  "figma-design:Applied:followup":"Hi Leo, I applied for the Community Product Designer role at Figma last week. I use Figma every day and find the community product surface genuinely compelling to design for. My research-first approach and systems background feel like a strong fit. Would you have 15 minutes?",
  "figma-design:Interviewing:connect":"Hi Leo, thank you for the design exercise feedback — it was really helpful to understand how the team thinks about community problems. I'm very excited about this role and look forward to the onsite. Thank you for your continued support!",

  "airbnb-design:Saved:connect":  "Hi Nadia, I wanted to reach out about the Senior Product Designer role on Airbnb's Host team. I have 3 years of experience shipping B2C and B2B interfaces — including an onboarding redesign at Headspace that reduced drop-off by 28% — and I'm very drawn to the supply-side design challenges at Airbnb. Would love to connect!",
  "airbnb-design:Applied:followup":"Hi Nadia, I applied for the Senior Product Designer, Host role at Airbnb last week. My experience reducing friction in complex onboarding flows at Headspace and driving template engagement at Canva is very relevant. Would you have 15 minutes to chat?",
  "airbnb-design:Interviewing:connect":"Hi Nadia, thank you for the portfolio review — the feedback was really valuable and I'm excited about the direction. I appreciate your support throughout this process and look forward to next steps!",

  "uber-design-sys:Saved:connect":"Hi Kevin, I'm interested in the Design Systems role at Uber and wanted to reach out. I built and maintained a component library used by 6 designers at Canva, and I'm very drawn to the scale and cross-team impact of Uber's Base system. Would love to connect!",
  "uber-design-sys:Applied:followup":"Hi Kevin, I applied for the Design Systems role at Uber last week. My component library work at Canva — covering design, documentation, and adoption — maps directly to what your team needs. Would you have a few minutes this week?",

  "notion-design:Saved:connect":  "Hi Ari, I wanted to reach out about the Product Designer role on Notion's Core Editor team. I have strong Figma and prototyping skills, and I find block editing and collaborative UX to be fascinating design problems. My work at Canva and Headspace is very relevant. Would love to connect!",
  "notion-design:Applied:followup":"Hi Ari, I applied for the Core Editor Product Designer role at Notion last week. The block editor interaction challenges are exactly the kind of complex UX I love working on. Would you have 15 minutes to chat?",

  "adobe-ux:Saved:connect":       "Hi Isabelle, I wanted to reach out about the UX Research Lead role at Adobe Express. I've run 12+ usability studies at Headspace and led end-to-end discovery research at Canva, and I'm very excited about researching non-designer creatives — a genuinely distinct and interesting audience. Would love to connect!",
  "adobe-ux:Applied:followup":    "Hi Isabelle, I applied for the UX Research Lead role at Adobe Express last week. My experience running mixed-methods studies and presenting to executive stakeholders at Headspace and Canva is a strong match. Would you have 15 minutes to chat?",
};

export function getNextSteps(jobId: string, status: Status): NextStep[] {
  return (allJobSteps[jobId]?.[status] ?? []).map((step) => {
    const key = `${jobId}:${status}:${step.type}`;
    const messageTemplate = T[key];
    return messageTemplate ? { ...step, messageTemplate } : step;
  });
}
