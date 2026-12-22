export interface Profile {
  name: string;
  role: string;
  experienceYears: string;
  location: string;
  email: string;
  phone: string;
  linkedin: string;
  education: {
    degree: string;
    institution: string;
    year: string;
    location: string;
  };
  heroHeadline: string;
  heroTitle: string;
  heroDescription: string;
  summary: string;
  resumeUrl: string;
}

export const profileData: Profile = {
  name: "Vishal Singh",
  role: "Software Engineer",
  experienceYears: "4.5 Years",
  location: "Mumbai, Maharashtra, India",
  email: "contact.vishalsingh.dev@gmail.com",
  phone: "+91 8097143306",
  linkedin: "https://www.linkedin.com/in/vishalsingh3306/",
  education: {
    degree: "Bachelor of Engineering",
    institution: "University of Mumbai",
    year: "2022",
    location: "Mumbai, India",
  },
  heroHeadline: "SOFTWARE ENGINEER / 4.5 YEARS OF EXPERIENCE",
  heroTitle: "I build software systems that work beyond the happy path.",
  heroDescription:
    "I design and build frontend experiences, backend services, and data-intensive applications. My work spans system design, enterprise architecture, database engineering, and production troubleshooting.",
  summary:
    "Software Engineer with about 5 years of experience designing, developing, deploying, and maintaining software solutions across financial services and enterprise applications. Possess a broad engineering skill set spanning application development, backend systems, API design, databases, system architecture, and cloud technologies. Experienced in taking ownership of the entire software development lifecycle, from understanding business requirements and translating them into technical solutions to implementation, deployment, and production support.",
  resumeUrl: ".resume/Vishal_Singh.pdf",
};
