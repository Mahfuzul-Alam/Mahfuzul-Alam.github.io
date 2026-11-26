export interface ExperienceRole {
  title: string;
  period: string;
  highlights: string[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  type: string;
  summary: string;
  highlights: string[];
  roles?: ExperienceRole[];
  projects: {
    name: string;
    description: string;
    responsibilities: string[];
    technologies: string[];
  }[];
  technologies: string[];
}

export const experiences: ExperienceItem[] = [
  {
    company: "Efficient Software Solutions",
    role: "Software Development Engineer in Test (SDET)",
    period: "May 2024 – Present",
    location: "Dhaka, Bangladesh",
    type: "Full-time",
    summary:
      "Results-driven SDET with 2.5+ years of experience building scalable test automation in Playwright and Cypress. Driving Agentic AI test automation with Antigravity, implementing automated Jira test case generation via MCP servers, and scaling automated regression suites across enterprise web applications.",
    roles: [
      {
        title: "Software Development Engineer in Test (SDET)",
        period: "Aug 2026 – Present",
        highlights: [
          "Driving Agentic AI test automation with Antigravity for intelligent test orchestration and end-to-end execution.",
          "Implementing automated Jira test case generation in RTM (Requirements Traceability Matrix) using Antigravity and its Jira MCP server.",
          "Scaling automated regression suites across web application modules using Playwright.",
        ],
      },
      {
        title: "Junior Software QA Engineer",
        period: "Sep 2024 – Jul 2026",
        highlights: [
          "Performed automation testing using Playwright and Cypress across front-end and back-office web modules.",
          "Used LLMs to generate comprehensive test cases, analyze requirements, and improve edge-case coverage for new and existing features.",
          "Managed defect reporting in Jira by triaging, prioritizing, and collaborating with developers to resolve recurring defects and improve release quality.",
        ],
      },
      {
        title: "Trainee Software QA Engineer",
        period: "May 2024 – Aug 2024",
        highlights: [
          "Assisted in manual testing, requirement analysis, test execution, and structured bug reporting in Jira across Agile sprints.",
          "Participated in early-stage testing of critical modules and supported regression testing cycles.",
        ],
      },
    ],
    highlights: [
      "Driving Agentic AI test automation with Antigravity for intelligent test orchestration and end-to-end execution.",
      "Implementing automated Jira test case generation in RTM (Requirements Traceability Matrix) using Antigravity and its Jira MCP server.",
      "Scaling automated regression suites across web application modules using Playwright and Cypress.",
      "Progressed from Trainee QA Engineer through Junior Software QA to SDET based on engineering impact and technical execution.",
    ],
    projects: [
      {
        name: "Churchfield Home Services",
        description:
          "Flagship ERP platform used for managing home retrofitting services in Ireland.",
        responsibilities: [
          "Contributing to a flagship ERP platform used for managing home retrofitting services in Ireland.",
          "Ensuring software quality across both front-end and back-office servers.",
          "Conducting Exploratory, Functional, Smoke, and Sanity testing to maintain production reliability.",
        ],
        technologies: ["Manual Testing", "API Testing", "Postman", "Exploratory Testing", "Jira"],
      },
      {
        name: "Smart Lotto",
        description:
          "Large-scale multi-server SaaS fundraising platform with player, club, and administrative management modules.",
        responsibilities: [
          "Contributed to QA and test automation for a large-scale multi-server SaaS fundraising platform (player, club, and admin modules).",
          "Automated end-to-end test cases for player and club modules using Cypress and Playwright.",
          "Performed End-to-End, Smoke, Sanity, and Exploratory testing across releases to ensure reliability and quality.",
        ],
        technologies: ["Playwright", "Cypress", "JavaScript", "REST APIs", "Jira"],
      },
    ],
    technologies: [
      "Playwright",
      "Cypress",
      "Agentic AI",
      "Antigravity",
      "MCP Server",
      "LLM Prompting",
      "Jira RTM",
      "Postman",
      "REST APIs",
      "GitHub Actions",
      "n8n",
      "Agile/Scrum",
    ],
  },
];

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  location: string;
  specialization: string;
  thesis: {
    title: string;
    overview: string;
    significance: string;
  };
}

export const education: EducationItem = {
  degree: "B.Sc. in Computer Science & Engineering",
  institution: "American International University-Bangladesh (AIUB)",
  period: "2018 – 2023",
  location: "Dhaka, Bangladesh",
  specialization: "Software Engineering",
  thesis: {
    title: "A Comparison of Low Code Development Platforms in Terms of Convenience",
    overview:
      "A 6-month empirical comparative investigation of development convenience across four major platforms (OutSystems, Zoho Creator, Microsoft PowerApps, and Salesforce) through the implementation of a benchmark Contact Management Application.",
    significance:
      "Demonstrated that while LCDPs successfully consolidate fragmented toolchains and accelerate baseline CRUD workflows, technical software engineering expertise is indispensable for non-trivial business logic, third-party integrations, and runtime security.",
  },
};
