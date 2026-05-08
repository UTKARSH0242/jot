export const PROMPTS = [
    "What is a small detail you noticed today?",
    "Describe the best meal you’ve ever had.",
    "If you could time travel, where would you go?",
    "What are you most grateful for today?",
    "Write about a lesson you learned the hard way.",
    "What is a goal you want to accomplish this month?",
    "Describe a person who has deeply influenced you.",
    "What would you do if you knew you could not fail?",
    "List three things that always make you smile.",
    "What does your ideal weekend look like?",
    "Write a letter to your past self.",
    "What is a book, movie, or song that changed your perspective?",
    "Describe a place where you feel completely at peace.",
    "What are you currently struggling to let go of?",
    "What is a habit you’d like to build, and why?",
    "Write about a serendipitous moment in your life.",
    "How have your priorities shifted over the last five years?",
    "What is something you’ve always wanted to learn?",
    "Describe your favorite memory from childhood.",
    "What compliment do you wish someone would give you?"
];

export const getRandomPrompt = () => {
    const randomIndex = Math.floor(Math.random() * PROMPTS.length);
    return PROMPTS[randomIndex];
};
