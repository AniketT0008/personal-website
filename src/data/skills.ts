export const skillCategories = ["Programming", "Embedded systems", "Robotics & control", "Vision & ML", "CAD & electronics", "Software development"] as const;
export type SkillCategory = typeof skillCategories[number];

export type Skill = {
  id: string;
  label: string;
  category: SkillCategory;
};

export const skillCategoryColors = Object.fromEntries(
  skillCategories.map(category => [category, { text: "text-fg", bg: "bg-fg/5" }])
) as Record<SkillCategory, { text: string; bg: string }>;

const byArea: Record<SkillCategory, string[]> = {
  "Programming": [
    "C",
    "C++",
    "Python",
    "Java",
    "TypeScript",
    "JavaScript"
  ],
  "Embedded systems": [
    "STM32",
    "ESP32",
    "Arduino",
    "Embedded C",
    "UART",
    "I²C"
  ],
  "Robotics & control": [
    "Motor control",
    "Sensor integration",
    "PID fundamentals"
  ],
  "Vision & ML": [
    "OpenCV",
    "MediaPipe",
    "scikit-learn",
    "NumPy",
    "TensorFlow",
    "PyTorch"
  ],
  "CAD & electronics": [
    "Autodesk Inventor",
    "Fusion 360",
    "Altium Designer (learning)"
  ],
  "Software development": [
    "Next.js",
    "FastAPI",
    "Supabase",
    "Git",
    "Vercel"
  ]
};

export const skills: Skill[] = skillCategories.flatMap(category =>
  byArea[category].map(label => ({ id: label, label, category }))
);

export function skillsByCategory(): Record<SkillCategory, Skill[]> {
  return skillCategories.reduce(
    (acc, cat) => {
      acc[cat] = skills.filter((s) => s.category === cat);
      return acc;
    },
    {} as Record<SkillCategory, Skill[]>
  );
}
