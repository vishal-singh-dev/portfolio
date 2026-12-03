export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  technologies: string[];
}

export const experienceData: ExperienceItem[] = [
  {
    id: "yodaplus",
    role: "Senior Software Engineer",
    company: "Yodaplus Technologies Pvt. Ltd.",
    period: "Oct 2025 – Present",
    location: "Mumbai, India",
    summary:
      "Leading architecture and development for enterprise financial platforms, secure data pipelines, and AI-enabled business workflows across .NET and Azure ecosystems.",
    highlights: [
      "Architected internal financial platforms for a bank on .NET 8 and Azure, including a Treasury Management System (TMS) and Credit Limit Framework (CLF), translating complex business rules into robust domain models and backend services.",
      "Built secure data pipelines for acquisition, validation, transformation, and reliable distribution to downstream systems, with integrity checks and idempotent processing.",
      "Designed REST APIs and backend services prioritizing data integrity, error handling, performance, and maintainability; used queues for asynchronous, decoupled service integration.",
      "Delivered full-stack applications with React, TypeScript, and .NET, deployed via Azure Static Web Apps and Function Apps.",
      "Safeguarded domain logic, data layers, and APIs with xUnit unit and integration tests and Playwright end-to-end automation for critical user flows.",
      "Owned features end-to-end: design, implementation, CI/CD, production debugging, and documentation.",
      "Accelerated delivery with AI-assisted prototyping, code generation, refactoring, and test automation.",
      "Prototyped and delivered multiple RAG and agent-orchestrated applications with LLMs, embeddings, vector search, LangChain, and LangGraph, including tool calling, evals, and guardrails."
    ],
    technologies: [
      ".NET",
      "C#",
      "Azure",
      "React",
      "TypeScript",
      "Azure Functions",
      "Azure SWA",
      "xUnit",
      "Playwright",
      "LangChain",
      "LangGraph",
      "RAG"
    ]
  },
  {
    id: "knight-fintech",
    role: "Software Engineer",
    company: "Knight Fintech Pvt. Ltd.",
    period: "Aug 2023 – Sep 2025",
    location: "Mumbai, India",
    summary:
      "Core engineer for high-volume lending systems, credit guarantee evaluation platforms, and resilient IIS farm infrastructure in the fintech and agricultural lending domain.",
    highlights: [
      "Led a team of 4 in designing and delivering two production fintech products serving 6 clients (2 banks, 4 NBFCs): a Loan Origination System (applicant onboarding, eligibility, sanctioning) and a Credit Guarantee Platform (lending workflows, rule evaluation, compliance) for the agricultural sector.",
      "Set the architecture and domain-driven design for both products, owning REST APIs, integrations, and data-access layers around core lending and guarantee capabilities.",
      "Architected the Loan Origination System on .NET Core and ReactJS, hosted on Azure VMs.",
      "Built the Credit Guarantee Platform on ASP.NET Framework and Razor Pages, engineering it to scale horizontally across multiple servers under concurrent multi-client load.",
      "Built a bulk processing feature that ingests Excel files and processes up to 20,000 loan applications per batch using multithreading, with validation and error reporting.",
      "Raised reliability through automated unit and integration testing, CI/CD, database performance tuning, and production troubleshooting.",
      "Drove the full lifecycle from requirements and technical design to deployment and production support, mentoring junior engineers."
    ],
    technologies: [
      ".NET Core",
      "ReactJS",
      "ASP.NET",
      "Razor Pages",
      "IIS Web Farms",
      "ARR",
      "Azure VMs",
      "SQL Server",
      "CI/CD",
      "REST APIs"
    ]
  },
  {
    id: "uneecops",
    role: "Junior Software Engineer",
    company: "Uneecops Technologies Ltd.",
    period: "Jun 2022 – Jul 2023",
    location: "Mumbai, India",
    summary:
      "Engineered full-stack enterprise modules, optimized complex data layers, and diagnosed multi-tier production issues across SQL Server and SAP HANA environments.",
    highlights: [
      "Developed and enhanced .NET and AngularJS-based enterprise modules using Dapper/ADO.NET for data access with MS SQL and SAP HANA databases.",
      "Designed and optimized SQL queries, stored procedures, functions, views, and joins to support reporting, validations, and backend data workflows.",
      "Diagnosed and resolved production issues across the UI, backend, and database layers by analyzing query behavior, data inconsistencies, and application-flow defects."
    ],
    technologies: [
      ".NET",
      "AngularJS",
      "Dapper",
      "ADO.NET",
      "MS SQL Server",
      "SAP HANA",
      "Stored Procedures",
      "Query Optimization"
    ]
  }
];
