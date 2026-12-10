// Swap these sample questions and options when the studio's intake is finalized.
export const questions = [
  {
    name: "site",
    title: "What are we building?",
    choices: [{ value: "Brand website" }, { value: "Online store" }, { value: "Web app" }],
    required: true,
  },
  {
    name: "goal",
    title: "What should visitors do first?",
    choices: [{ value: "Explore my work" }, { value: "Buy a product" }, { value: "Get in touch" }, { value: "Use a tool" }],
    required: true,
  },
  {
    name: "timing",
    title: "When would you like to launch?",
    choices: [{ value: "Within a month" }, { value: "In 1–3 months" }, { value: "My timing is flexible" }],
    required: true,
  },
] as const
