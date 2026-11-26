export interface PersonalData {
  name: string;
  initials: string;
  title: string;
  headline: string;
  shortBio: string;
  aboutBio: string;
  email: string;
  phone: string;
  location: string;
  github: string;
  linkedin: string;
  photoUrl: string;
  resumeUrl: string;
  highlights: {
    label: string;
    value: string;
    description: string;
  }[];
}

export const personalData: PersonalData = {
  name: "Mahfuzul Alam",
  initials: "MA",
  title: "Software Development Engineer in Test (SDET)",
  headline: "Building scalable test automation through Playwright, Cypress, and Agentic AI.",
  shortBio:
    "Results-driven SDET with 2.5+ years of experience building scalable test automation in Playwright and Cypress, specializing in Agentic AI test orchestration.",
  aboutBio:
    "I'm a Software Development Engineer in Test focused on building scalable, reliable software through engineering-driven test automation and Agentic AI. My work spans Playwright and Cypress test suites, Jira MCP server orchestration, RTM traceability, and practical LLM applications in software quality engineering.",
  email: "mahfuzshanto12@gmail.com",
  phone: "+8801939594524",
  location: "Dhaka, Bangladesh",
  github: "https://github.com/Mahfuzul-Alam",
  linkedin: "https://www.linkedin.com/in/1-mahfuzul-alam/",
  photoUrl: "/images/mahfuzul-alam.jpg",
  resumeUrl: "/documents/Mahfuzul_Alam_Resume.pdf",
  highlights: [
    {
      label: "Professional Focus",
      value: "SDET & Automation",
      description: "Engineering-led testing across enterprise and web applications.",
    },
    {
      label: "Core Frameworks",
      value: "Playwright & Cypress",
      description: "End-to-end browser automation, API verification, and CI test suites.",
    },
    {
      label: "Industry Experience",
      value: "2.5+ Years",
      description: "Hands-on QA engineering, automation architecture, and defect lifecycle.",
    },
    {
      label: "Applied Innovation",
      value: "Agentic AI in QA",
      description: "Autonomous test orchestration with Antigravity, Jira MCP servers, and LLMs.",
    },
  ],
};
