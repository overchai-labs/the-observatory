export const dailyPrompts = [
  "What has been occupying your mind lately?",
  "What moment from today would you revisit if you could?",
  "What thought kept circling back?",
  "What did you avoid thinking about today?",
  "What surprised you about yourself today?",
  "What would you tell yesterday's version of you?",
  "What felt heavier than it should have?",
  "What are you carrying right now that isn't yours to carry?",
  "What did you need to hear today but didn't?",
  "What's one thing you're pretending is fine?",
];

export const cbtStructuredQuestions = {
  automaticThought: "What thought kept appearing?",
  evidenceFor: "What evidence supports this thought?",
  evidenceAgainst: "What evidence contradicts it?",
  alternative: "Is there another way to see this?",
} as const;

export function getRandomPrompt(): string {
  return dailyPrompts[Math.floor(Math.random() * dailyPrompts.length)];
}
