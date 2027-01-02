export const skillCategories = ["Core skills", "Hardware", "Working knowledge", "Currently learning"] as const;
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
  "Core skills": ["Embedded C", "Python", "UART", "Hardware debugging"],
  "Hardware": ["STM32", "ESP32", "Arduino", "Motor drivers", "Sensors"],
  "Working knowledge": ["C++", "Git", "I²C", "Altium Designer (4-layer)", "Autodesk Inventor"],
  "Currently learning": ["Switching power supplies", "PID tuning"]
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
