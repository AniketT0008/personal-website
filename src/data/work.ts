/**
 * Work / experience
 */

export type WorkEntry = {
  id: string;
  company: string;
  role: string;
  employmentType:
    | "Internship"
    | "Co-op"
    | "Full-time"
    | "Part-time"
    | "Contract"
    | "Research"
    | "Student organization"
    | "Volunteer"
    | "Education";
  dateRange: string;
  location: string;
  description: string;
  /** Company logo path under /public, e.g. "/images/acme.png". Leave undefined for initials avatar. */
  logoSrc?: string;
  companyUrl?: string;
};

export const work: WorkEntry[] = [
  {
    id: "mcmaster-eng-2026",
    company: "McMaster University",
    role: "Engineering I Student",
    employmentType: "Education",
    dateRange: "Sep 2026 — Expected 2030",
    location: "Hamilton, ON",
    description:
      "Bachelor of Engineering (Co-op) student building a foundation in engineering design and computation. Expected graduation: 2030.",
    companyUrl: "https://www.mcmaster.ca/engineering/",
  },
  {
    id: "ieee",
    company: "IEEE McMaster",
    role: "Student involvement",
    employmentType: "Student organization",
    dateRange: "Current",
    location: "Hamilton, ON",
    description: "I’m involved with IEEE at McMaster. My interests include embedded systems, electronics and robotics.",
  },
];
