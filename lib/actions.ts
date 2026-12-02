import type { Status } from "./models";

export interface NextStep {
  type: "connect" | "learn" | "followup" | "prepare" | "referral";
  label: string;
  detail: string;
  url?: string;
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

export function getNextSteps(jobId: string, status: Status): NextStep[] {
  return jobSteps[jobId]?.[status] ?? [];
}
