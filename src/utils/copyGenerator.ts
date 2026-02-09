import type { AppListing, AppDescription } from '../types';

const POWER_WORDS = [
  'effortless', 'powerful', 'beautiful', 'smart', 'fast',
  'intuitive', 'seamless', 'stunning', 'elegant', 'simple',
  'lightning-fast', 'delightful', 'brilliant', 'essential',
];

const CATEGORY_KEYWORDS: Record<string, string[]> = {
  productivity: ['task', 'organize', 'workflow', 'efficient', 'schedule', 'planner', 'focus', 'track', 'manage', 'notes'],
  fitness: ['workout', 'health', 'exercise', 'training', 'gym', 'fit', 'track', 'goals', 'wellness', 'activity'],
  social: ['connect', 'share', 'community', 'friends', 'chat', 'discover', 'stories', 'feed', 'network', 'social'],
  photo: ['photo', 'edit', 'filter', 'camera', 'gallery', 'image', 'enhance', 'creative', 'shots', 'capture'],
  finance: ['budget', 'money', 'expense', 'savings', 'invest', 'track', 'finance', 'wallet', 'banking', 'wealth'],
  education: ['learn', 'study', 'courses', 'knowledge', 'skills', 'practice', 'tutor', 'quiz', 'progress', 'education'],
  music: ['music', 'playlist', 'audio', 'listen', 'songs', 'beats', 'sound', 'stream', 'artist', 'radio'],
  travel: ['travel', 'explore', 'trip', 'guide', 'discover', 'map', 'adventure', 'booking', 'destination', 'journey'],
  food: ['recipe', 'cook', 'meal', 'food', 'kitchen', 'dining', 'restaurant', 'nutrition', 'healthy', 'chef'],
  utility: ['tool', 'utility', 'handy', 'quick', 'simple', 'essential', 'converter', 'calculator', 'scanner', 'clean'],
  general: ['app', 'tool', 'easy', 'fast', 'smart', 'modern', 'clean', 'design', 'experience', 'best'],
};

function extractKeyTerms(text: string): string[] {
  const words = text.toLowerCase().split(/\s+/);
  return words.filter(w => w.length > 3);
}

function pickRandom<T>(arr: T[], count: number): T[] {
  const shuffled = [...arr].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

function generateTitle(desc: string, _category?: string): string {
  const words = desc.split(/\s+/);
  // Try to find a noun or key concept
  const importantWords = words.filter(w => w.length > 3 && w[0] === w[0]);
  const mainWord = importantWords[0] || words[0] || 'App';
  const powerWord = pickRandom(POWER_WORDS, 1)[0];

  const options = [
    `${mainWord} - ${powerWord.charAt(0).toUpperCase() + powerWord.slice(1)} & Simple`,
    `${mainWord} — The ${powerWord.charAt(0).toUpperCase() + powerWord.slice(1)} Way`,
    `${mainWord}: ${powerWord.charAt(0).toUpperCase() + powerWord.slice(1)} Tools`,
  ];

  const title = pickRandom(options, 1)[0];
  return title.slice(0, 30);
}

function generateSubtitle(_desc: string, category: string): string {
  const categoryKeywords = CATEGORY_KEYWORDS[category] || CATEGORY_KEYWORDS.general;
  const powerWord = pickRandom(POWER_WORDS, 1)[0];
  const keyword = pickRandom(categoryKeywords, 1)[0];

  const options = [
    `${powerWord.charAt(0).toUpperCase() + powerWord.slice(1)} ${keyword} made simple`,
    `Your ${powerWord} ${keyword} companion`,
    `${keyword.charAt(0).toUpperCase() + keyword.slice(1)} reimagined, ${powerWord}ly`,
    `The ${powerWord} way to ${keyword}`,
  ];

  const subtitle = pickRandom(options, 1)[0];
  return subtitle.slice(0, 30);
}

function generateKeywords(desc: string, category: string): string {
  const categoryKeywords = CATEGORY_KEYWORDS[category] || CATEGORY_KEYWORDS.general;
  const descTerms = extractKeyTerms(desc);
  const allKeywords = [...new Set([...descTerms.slice(0, 5), ...pickRandom(categoryKeywords, 8)])];
  return allKeywords.join(',').slice(0, 100);
}

function generateDescription(desc: string, category: string, title: string): string {
  const categoryKeywords = CATEGORY_KEYWORDS[category] || CATEGORY_KEYWORDS.general;
  const powerWords = pickRandom(POWER_WORDS, 3);

  return `${title.split(/[-—:]/)[0].trim()} is the ${powerWords[0]} app that ${desc.toLowerCase()}.

Whether you're a beginner or a pro, ${title.split(/[-—:]/)[0].trim()} makes it ${powerWords[1]} to get things done. Built with a focus on clean design and ${powerWords[2]} performance.

KEY FEATURES:
• ${categoryKeywords[0].charAt(0).toUpperCase() + categoryKeywords[0].slice(1)} tools that just work
• Beautiful, intuitive interface
• Lightning-fast performance
• Works offline — no internet required
• Dark mode support
• Regular updates with new features

WHY CHOOSE ${title.split(/[-—:]/)[0].trim().toUpperCase()}?
We believe great software should be simple, ${powerWords[0]}, and delightful. Every detail has been carefully crafted to give you the best experience possible.

WHAT'S NEW:
• Completely redesigned interface
• Improved performance and stability
• New ${categoryKeywords[1]} features
• Bug fixes and improvements

Download ${title.split(/[-—:]/)[0].trim()} today and experience the difference.`.slice(0, 4000);
}

function generateFeatureBullets(_desc: string, category: string): string[] {
  const categoryKeywords = CATEGORY_KEYWORDS[category] || CATEGORY_KEYWORDS.general;
  const powerWords = pickRandom(POWER_WORDS, 5);

  return [
    `${powerWords[0].charAt(0).toUpperCase() + powerWords[0].slice(1)} ${categoryKeywords[0]}`,
    `${powerWords[1].charAt(0).toUpperCase() + powerWords[1].slice(1)} design`,
    `${categoryKeywords[1].charAt(0).toUpperCase() + categoryKeywords[1].slice(1)} made simple`,
    `${powerWords[2].charAt(0).toUpperCase() + powerWords[2].slice(1)} performance`,
    `Everything you need in one app`,
  ];
}

export function generateListing(input: AppDescription): AppListing {
  const { text, category } = input;
  const title = generateTitle(text, category);

  return {
    appName: title.split(/[-—:]/)[0].trim(),
    title,
    subtitle: generateSubtitle(text, category),
    keywords: generateKeywords(text, category),
    description: generateDescription(text, category, title),
    featureBullets: generateFeatureBullets(text, category),
  };
}

export const CATEGORIES = [
  { id: 'general', name: 'General' },
  { id: 'productivity', name: 'Productivity' },
  { id: 'fitness', name: 'Health & Fitness' },
  { id: 'social', name: 'Social' },
  { id: 'photo', name: 'Photo & Video' },
  { id: 'finance', name: 'Finance' },
  { id: 'education', name: 'Education' },
  { id: 'music', name: 'Music' },
  { id: 'travel', name: 'Travel' },
  { id: 'food', name: 'Food & Drink' },
  { id: 'utility', name: 'Utilities' },
];
