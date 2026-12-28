/**
 * Site identity & social links
 */

export const siteConfig = {
  name: "Aniket Thakur",
  shortName: "ANIKET",
  lastName: "THAKUR",
  tagline: "McMaster Engineering I · Embedded Systems · Firmware · Robotics",
  location: "GTA & Hamilton, ON",
  email: "aniketthakur20008@gmail.com",
  availability: "Open to co-ops, design teams & collabs" as string | null,

  social: {
    linkedin: "https://www.linkedin.com/in/aniket-thakur-551475370/",
    github: "https://github.com/AniketT0008",
    twitter: null as string | null,
  },

  title: "Aniket Thakur — Embedded Systems, Firmware & Robotics",
  description:
    "McMaster Engineering co-op student building robots and testing STM32 firmware. Available May to August 2027 in the GTA and Hamilton.",
  url: "https://aniketthakur.vercel.app",
} as const;

export type SiteConfig = typeof siteConfig;
