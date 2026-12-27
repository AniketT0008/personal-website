/**
 * About / bio content
 */

export const about = {
  photoSrc: undefined as string | undefined,
  photoAlt: "Portrait of Aniket Thakur",

  bio: [
    "I'm Aniket Thakur, a McMaster Engineering I co-op student focused on robotics, computer vision, embedded software, and applied AI.",
    "I’m part of IEEE McMaster. I’m especially interested in how sensors, firmware and mechanical design affect the way a robot moves.",
    "My independent work ranges from gesture-driven robot control to ProjectForge AI, a live tool that turns project files and repositories into useful career materials.",
    "I like projects where the system can be observed and measured. I document what is working, what is still being validated, and what I learned along the way.",
    "Open to co-ops, design-team work, and thoughtful collaborations — reach out anytime.",
  ],

  funFacts: [
    "Gesture robot: distinguished left from right using hand landmarks and a compact MLP",
    "Competition robotics: first in maze solving and second in sumo in 2024",
    "ProjectForge AI is live and generates career-ready material from project artifacts",
  ],

  currentlyLearning: [
    "How to test vision models across different users and lighting conditions",
    "How to measure the delay between a gesture and a physical motor response",
  ],
} as const;
