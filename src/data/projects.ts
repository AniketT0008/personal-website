/**
 * Portfolio project catalog.
 * Featured projects appear on the home page; supporting builds remain in Work.
 */

export type ProjectCategory =
  | "Embedded systems"
  | "Robotics"
  | "Computer Vision"
  | "Software"
  | "Hackathons";

export type TagCategory =
  | "Embedded"
  | "Vision & AI"
  | "Robotics"
  | "Web"
  | "Algorithms"
  | "Learning";

export type ProjectTag = {
  id: string;
  label: string;
  category: TagCategory;
};

const neutralTagColor = {
  text: "text-fg-muted",
  bg: "bg-fg/5",
  ring: "ring-fg/20",
};

export const categoryColors: Record<
  TagCategory,
  { text: string; bg: string; ring: string }
> = {
  Embedded: neutralTagColor,
  "Vision & AI": neutralTagColor,
  Robotics: neutralTagColor,
  Web: neutralTagColor,
  Algorithms: neutralTagColor,
  Learning: neutralTagColor,
};

export const allTags: ProjectTag[] = [
  { id: "esp32", label: "ESP32", category: "Embedded" },
  { id: "arduino", label: "Arduino", category: "Embedded" },
  { id: "cpp", label: "C/C++", category: "Embedded" },
  { id: "stm32", label: "STM32", category: "Embedded" },
  { id: "uart", label: "UART", category: "Embedded" },
  { id: "altium", label: "Altium Designer", category: "Embedded" },
  { id: "pcb-design", label: "PCB layout", category: "Embedded" },
  { id: "four-layer", label: "4-layer PCB", category: "Embedded" },
  { id: "embedded-c", label: "Embedded C", category: "Embedded" },
  { id: "pid-control", label: "PID control", category: "Embedded" },
  { id: "python", label: "Python", category: "Vision & AI" },
  { id: "tensorflow", label: "TensorFlow", category: "Vision & AI" },
  { id: "pytorch", label: "PyTorch", category: "Vision & AI" },
  { id: "opencv", label: "OpenCV", category: "Vision & AI" },
  { id: "mediapipe", label: "MediaPipe", category: "Vision & AI" },
  { id: "numpy", label: "NumPy", category: "Vision & AI" },
  { id: "gemini", label: "Gemini API", category: "Vision & AI" },
  { id: "robotics", label: "Robotics", category: "Robotics" },
  { id: "wifi-control", label: "Wi-Fi control", category: "Robotics" },
  { id: "nextjs", label: "Next.js", category: "Web" },
  { id: "typescript", label: "TypeScript", category: "Web" },
  { id: "javascript", label: "JavaScript", category: "Web" },
  { id: "fastapi", label: "FastAPI", category: "Web" },
  { id: "supabase", label: "Supabase", category: "Web" },
  { id: "tailwind", label: "Tailwind CSS", category: "Web" },
  { id: "pathfinding", label: "Pathfinding", category: "Algorithms" },
  { id: "pygame", label: "Pygame", category: "Algorithms" },
  { id: "sm2", label: "SM-2", category: "Learning" },
  { id: "clustering", label: "Question clustering", category: "Learning" },
];

export type Project = {
  id: string;
  cover: string;
  title: string;
  summary: string;
  category: ProjectCategory;
  tags: string[];
  featured?: boolean;
  thumbnail?: string;
  thumbnailAlt?: string;
  videoUrl?: string;
  videoPoster?: string;
  gallery?: { src: string; alt: string }[];
  problem: string;
  approach: string;
  learned: string;
  githubUrl?: string;
  sources?: { label: string; url: string }[];
  teamNote?: string;
  demoUrl?: string;
  year: string;
};

export const projectCategories: ProjectCategory[] = [
  "Embedded systems",
  "Robotics",
  "Computer Vision",
  "Software",
  "Hackathons",
];

export const projects: Project[] = [
  {
    id: "portfolio-builder",
    teamNote: "Our team used AI to build the prototype. Turning repository files into an interview story raises a practical question of accuracy. I’d check each generated claim against the code before using it.",
    cover: "/images/projects/portfolio-builder.svg",
    title: "ProjectForge AI",
    summary: "Turns GitHub repositories into technical documentation and interview stories.",
    category: "Hackathons",
    tags: ["nextjs", "typescript", "tailwind", "supabase", "gemini"],
    thumbnail: "/images/projects/projectforge-demo.gif",
    thumbnailAlt: "ProjectForge AI product demo",
    videoUrl: "/videos/projectforge-demo.mp4",
    videoPoster: "/images/projects/projectforge-dashboard.png",
    problem:
      "Turning raw project files and repositories into clear career materials is slow and inconsistent.",
    approach:
      "The team prototype uses project workspaces and tunable generation flows with Next.js, Supabase, and Gemini.",
    learned:
      "GitHub OAuth required a server-side PKCE flow. The app now runs with Supabase authentication and saved generations.",
    githubUrl: "https://github.com/AniketT0008/portfolio-builder",
    demoUrl: "https://portfolio-builder-fawn.vercel.app",
    year: "2026",
  },
  {
    id: "gesture-controlled-robot",
    featured: true,
    cover: "/images/projects/gesture-controlled-robot.svg",
    title: "Gesture-Controlled Robot",
    summary: "I designed the vision-to-motor architecture and built an ESP32 robot that responds to five hand gestures over Wi-Fi.",
    category: "Computer Vision",
    tags: ["python", "mediapipe", "opencv", "esp32", "robotics", "wifi-control"],
    thumbnail: "/images/projects/gesture-robot.png",
    thumbnailAlt: "Robot controlled by hand gestures",
    problem:
      "The first raw-image classifier confused left and right gestures.",
    approach:
      "Replaced raw-image features with MediaPipe hand landmarks and a compact MLP, then connected predictions to Wi-Fi motor commands.",
    learned:
      "Using hand landmarks resolved the left/right confusion in my tests. Training took under a second on my setup. That measures training time, not the robot’s response time.",
    githubUrl: "https://github.com/AniketT0008/gesture-controlled-robot",
    year: "2026",
  },
  {
    id: "queuemerger",
    teamNote: "We used AI to implement the grouping tool. One test I’d add is a pair of questions with the same error message but different causes. A TA should be able to split them.",
    cover: "/images/projects/queuemerger.svg",
    thumbnail: "/images/projects/queuemerger.svg",
    thumbnailAlt: "Four questions grouped into two related topics",
    title: "QueueMerger",
    summary: "Groups repeated office-hour questions so one explanation can help several students.",
    category: "Hackathons",
    tags: ["python", "clustering"],
    problem:
      "A busy help queue can hide the same underlying question repeated by many students.",
    approach:
      "The team built a queue-compression tool that organizes individual requests into shared root-cause groups for TA review.",
    learned:
      "A clear view of repeated blockers helps a TA prioritize explanations that unblock more than one student.",
    githubUrl: "https://github.com/AniketT0008/QueueMerger",
    demoUrl: "https://anikett0008.github.io/QueueMerger/",
    year: "2026",
  },
  {
    id: "adaptive-study-engine",
    teamNote: "Our team used AI to implement the study workflow. A recall rating changes the next review date. Measuring retention would take a longer study.",
    cover: "/images/projects/adaptive-study-engine.svg",
    thumbnail: "/images/projects/adaptive-study-engine.svg",
    thumbnailAlt: "Stack of study cards with a check mark",
    title: "Synapse",
    summary: "Schedules study sessions based on how well you remember each lesson.",
    category: "Hackathons",
    tags: ["javascript", "sm2", "learning"],
    problem:
      "A fixed review schedule does not adapt to what a student remembers from one lesson to the next.",
    approach:
      "The team combined teacher mode and lesson-based course decks with SM-2 review intervals.",
    learned:
      "Separating lesson teaching from later recall practice makes the review loop easier to understand and tune.",
    githubUrl: "https://github.com/AniketT0008/adaptive-study-engine",
    demoUrl: "https://AniketT0008.github.io/adaptive-study-engine/",
    year: "2026",
  },
  {
    id: "aurora-ai",
    teamNote: "We built the comparison prototype with AI-generated code. Giving each agent the same context makes disagreements visible. Agreement alone can’t establish that the advice is correct.",
    cover: "/images/projects/aurora-ai.svg",
    title: "Aurora AI",
    summary: "Compares recommendations from multiple AI agents using the same personal context.",
    category: "Hackathons",
    tags: ["python", "fastapi", "gemini", "opencv"],
    thumbnail: "/images/projects/aurora-ai-demo.gif",
    thumbnailAlt: "Aurora AI onboarding and decision-support demo",
    videoUrl: "/videos/aurora-ai-demo.mp4",
    videoPoster: "/images/projects/aurora-demo.jpg",
    problem:
      "Open-ended chat answers can be difficult to compare when a decision has several competing constraints.",
    approach:
      "The team built a FastAPI prototype with specialist agents and structured responses, using user-provided context.",
    learned:
      "Structured outputs make it easier to review how a prototype reached its recommendation; this remains a decision-support experiment.",
    githubUrl: "https://github.com/AniketT0008/Aurora-AI",
    year: "2026",
  },
  {
    id: "pathfinding-visualizer",
    cover: "/images/projects/pathfinding-visualizer.svg",
    title: "Pathfinding Visualizer",
    summary: "Shows how BFS, DFS and A* explore the same maze, side by side.",
    category: "Software",
    tags: ["python", "pygame", "pathfinding"],
    thumbnail: "/images/projects/pathfinding-comparison-demo.gif",
    thumbnailAlt: "Side-by-side pathfinding algorithm comparison",
    problem:
      "Pseudocode hides how differently search algorithms explore a maze.",
    approach:
      "Runs six search variants side by side on the same generated maze.",
    learned:
      "Seeing explored cells update in real time makes the trade-offs between search strategies easier to compare.",
    githubUrl:
      "https://github.com/AniketT0008/Visual-Comparison-between-path-finding-algorithms",
    year: "2026",
  },
  {
    id: "competition-robotics",
    featured: true,
    sources: [
      { label: "Maze code", url: "https://github.com/AniketT0008/maze-solving-robot" },
      { label: "Sumo code", url: "https://github.com/AniketT0008/sumo-robot" },
    ],
    cover: "/images/projects/competition-robotics.svg",
    title: "Maze & Sumo Robots",
    summary: "I built and programmed two Arduino robots for school. They placed first in maze solving and second in sumo in 2024.",
    category: "Robotics",
    tags: ["arduino", "cpp", "robotics"],
    thumbnail: "/images/projects/maze-robot-1st.png",
    thumbnailAlt: "First-place FEP maze robot",
    videoUrl: "/videos/maze-robot-demo.mp4",
    videoPoster: "/images/projects/maze-robot-demo.jpg",
    gallery: [{ src: "/images/projects/sumo-robot-2nd.png", alt: "Second-place FEP sumo robot" }],
    problem:
      "Build autonomous robots that can navigate a maze and respond to an opponent in a timed arena.",
    approach:
      "The maze robot uses ultrasonic wall readings to follow the left wall. The sumo robot searches for an opponent, charges, then backs away when it detects the black boundary tape.",
    learned:
      "The two robots needed different priorities. The maze robot follows a wall, while the sumo robot has to interrupt a charge as soon as it reaches the edge.",
    year: "2024",
  },
  {
    id: "pid-self-balancing-robot",
    cover: "/images/projects/pid-self-balancing-robot.svg",
    thumbnail: "/images/projects/pid-self-balancing-robot.svg",
    thumbnailAlt: "Balancing robot against a damped oscillation curve",
    title: "PID Self-Balancing Robot",
    summary: "I assembled and wired a two-wheel robot and observed gearbox play and uneven wheel response. I haven’t isolated the cause.",
    category: "Robotics",
    tags: ["esp32", "cpp", "pid-control", "robotics"],
    problem:
      "Estimate pitch and tune a two-wheel balancing controller before evaluating it with matched motors.",
    approach:
      "The AI-generated firmware combines MPU-6050 accelerometer and gyroscope readings in a complementary filter. The ESP32 compares estimated pitch with a setpoint and sends a signed motor command to the L298N driver.",
    learned:
      "The robot still struggles to balance. I don’t yet know how much of the instability comes from the drivetrain. A matched-motor test would help separate mechanical effects from controller tuning.",
    githubUrl: "https://github.com/AniketT0008/pid-self-balancing-robot",
    year: "2026",
  },
  {
    id: "stm32-firmware",
    featured: true,
    sources: [
      { label: "Firmware", url: "https://github.com/AniketT0008/STM32-Custom-Firmware/blob/main/Firmware-Validation/main.c" },
      { label: "Python test", url: "https://github.com/AniketT0008/STM32-Custom-Firmware/blob/main/Firmware-Validation/validate_burst.py" },
      { label: "Bench report", url: "https://github.com/AniketT0008/STM32-Custom-Firmware/blob/main/Firmware-Validation/VALIDATION.md" },
    ],
    cover: "/images/projects/stm32-firmware.svg",
    title: "STM32 Custom Firmware",
    summary: "I wrote register-level C firmware for an STM32F446RE and stress-tested the UART queues with a multithreaded Python client.",
    category: "Embedded systems",
    tags: ["embedded-c", "uart", "stm32", "python"],
    problem: "A missing PONG didn’t tell me whether the board had lost a byte or my test script had read a heartbeat instead.",
    approach: "I configured USART2 at 115,200 baud using the STM32 registers. Interrupt handlers move bytes through circular buffers, while the main loop parses commands. I added separate counters for hardware overruns, dropped bytes and rejected messages.",
    learned: "The failed repeat showed why I needed separate counters. The UART reported no overrun, but the software receive queue dropped bytes. I still need to establish repeatable delivery under sustained load.",
    year: "2026",
  },
  {
    id: "pcb-design-portfolio",
    cover: "/images/projects/pcb-design-portfolio.svg",
    title: "Altium PCB Design Series",
    summary: "Five foundational 2-layer Altium Designer boards progressing from LED indicators to a USB-C 3.3 V supply, MOSFET motor driver and BME280 I²C breakout.",
    category: "Embedded systems",
    tags: ["altium", "pcb-design"],
    problem: "I wanted to build real schematic-capture, footprint, routing and DRC discipline before designing a custom 4-layer STM32 development board.",
    approach: "Worked through five progressively more complex 2-layer digital exercises in Altium Designer with custom symbol/footprint libraries, ground pours, decoupling, ESD/flyback protection and saved Design Rule Checks. None of these five boards have been fabricated yet.",
    learned: "Each board introduced a real layout constraint: board-edge USB-C connector placement, thermal relief on ground pours, high-current motor loops with a flyback diode, and compact routing around a fine-pitch BME280 LGA package.",
    sources: [
      { label: "Altium files", url: "https://github.com/AniketT0008/pcb-design-portfolio" },
    ],
    year: "2026",
  },
  {
    id: "stm32-dev-board",
    featured: true,
    cover: "/images/projects/stm32-dev-board.svg",
    title: "STM32F446 4-Layer Dev Board",
    summary: "I designed a custom 49 × 56 mm, 4-layer STM32F446RET6 development board in Altium Designer with USB-C power, ESD protection, SWD and three 16-pin GPIO headers.",
    category: "Embedded systems",
    tags: ["stm32", "altium", "four-layer"],
    thumbnail: "/images/projects/stm32-dev-board-3d.jpg",
    thumbnailAlt: "Altium Designer 3D top view of the 49 by 56 mm 4-layer STM32F446RET6 development board",
    gallery: [
      { src: "/images/projects/stm32-dev-board-layout.jpg", alt: "Top and bottom copper routing composite" },
      { src: "/images/projects/stm32-dev-board-top.jpg", alt: "Top signal layer routing (LQFP-64 fanout and crystal)" },
      { src: "/images/projects/stm32-dev-board-bottom.jpg", alt: "Bottom signal layer routing and diagonal buses" },
    ],
    problem: "I wanted a standalone microcontroller board designed from scratch around the same STM32F446RE I already program in bare-metal C, rather than stopping at simple 2-layer breakouts.",
    approach: "Captured a 29-component, 57-net schematic with USB-C (USB4135), ESDA7P60 TVS protection, a TLV76733DRVR 3.3 V LDO, 8 MHz HSE crystal with 27 pF load caps, VCAP_1 and VDD/VDDA decoupling, NRST button, BOOT0 strap, 1×5 SWD header and three 1×16 GPIO headers. Routed a 49 × 56 mm 4-layer stackup (Top Signal / GND / +3.3 V / Bottom Signal) using 0.6/0.3 mm vias. This board is currently a digital design and has not been fabricated yet.",
    learned: "During layout and ECO checks I caught and fixed an oscillator load-cap net bug (C12 tied to GND instead of NetC12_2 at U2-5/Y1-1), routed inner side buses cleanly with overpass bridges, and achieved 0 clearance (0.15 mm), short-circuit, unrouted-net and net-antennae violations in Altium DRC.",
    sources: [
      { label: "GitHub repo", url: "https://github.com/AniketT0008/stm32f446-dev-board" },
    ],
    year: "2027",
  },
];

export function getTagById(id: string): ProjectTag | undefined {
  return allTags.find((tag) => tag.id === id);
}

export function getProjectById(id: string): Project | undefined {
  return projects.find((project) => project.id === id);
}

export function projectsByCategory(): Record<ProjectCategory, Project[]> {
  return projectCategories.reduce(
    (acc, category) => {
      acc[category] = projects.filter((project) => project.category === category);
      return acc;
    },
    {} as Record<ProjectCategory, Project[]>
  );
}

export function tagsByCategory(): Record<TagCategory, ProjectTag[]> {
  const categories: TagCategory[] = [
    "Embedded",
    "Vision & AI",
    "Robotics",
    "Web",
    "Algorithms",
    "Learning",
  ];

  return categories.reduce(
    (acc, category) => {
      acc[category] = allTags.filter((tag) => tag.category === category);
      return acc;
    },
    {} as Record<TagCategory, ProjectTag[]>
  );
}
