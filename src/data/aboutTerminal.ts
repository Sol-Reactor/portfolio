import type { TerminalConversation } from '../types';

/**
 * The About section's terminal conversation. Edit the questions and answers
 * freely; entries play in order. `typingSpeed` (ms per character) is optional.
 */
export const aboutTerminal: TerminalConversation = {
  prompt: 'C:\\portfolio>',
  command: 'cd about',
  title: 'sol@portfolio: ~/about',
  asker: 'terminal',
  answerer: 'sol',
  finalPrompt: 'sol@portfolio:~$',
  completion: 'Session completed successfully.',
  entries: [
    {
      question: 'Who are you?',
      answer: 'I’m Solomon, a full-stack developer at Musod Med and a software engineering student at Mekelle University.',
    },
    {
      question: 'How do you start a project?',
      answer: 'I watch how people work. At a repair shop, I saw the owner juggling a handwritten queue and customer calls. I built a way for customers to check repair status on the web or Telegram.',
    },
    {
      question: 'What do you work with?',
      answer: 'I use React and TypeScript for interfaces, Node.js or Spring Boot for APIs, and PostgreSQL for data.',
    },
  ],
};
