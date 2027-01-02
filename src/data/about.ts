/**
 * About / bio content
 */

export const about = {
  photoSrc: undefined as string | undefined,
  photoAlt: "Portrait of Aniket Thakur",

  bio: [
    "My first competition robots had opposite jobs. One had to follow a wall through a maze. The other had to spot the edge of a sumo ring and turn away before it drove out. I built and programmed both for school in 2024.",
    "Later, I designed a robot that took steering commands from a webcam. I handled the architecture, assembly, wiring and hardware debugging, and used AI to generate the code. On my balancing robot, I learned how much two slightly different motors can complicate a control problem.",
    "I wanted to understand what happens between a command arriving and the hardware responding. For my STM32 project I wrote the firmware in C and built a Python client to stress-test it. One failed run taught me more about my receive queue than two clean runs did.",
    "I’m looking for a co-op where I can write firmware, bring up hardware and track down problems on the bench.",
  ],
  funFacts: [
    "First in maze solving and second in sumo in 2024",
    "Two of three STM32 stress runs passed all 90,000 line checks",
    "Designed a 4-layer 49 × 56 mm STM32F446RET6 dev board (plus 5 earlier 2-layer boards) in Altium Designer",
  ],
  currentlyLearning: [
    "Switching power supplies (buck converter next) and board bring-up",
    "How PID gains affect oscillation and settling time",
  ],
} as const;
