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
    role: "Microprocessor Team",
    employmentType: "Student organization",
    dateRange: "Current",
    location: "Hamilton, ON",
    description: "I’m planning the power stage for a 3D printer controller. I’m comparing components for the 5 V and 3.3 V rails, input protection and heater switches.",
  },
];
