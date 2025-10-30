import { Lesson } from '../types';

export const lessons: Lesson[] = [
  {
    id: 'cyberbullying-basics',
    title: 'Understanding Cyberbullying',
    content: `Cyberbullying is the use of digital communication to bully a person, typically by sending messages of an intimidating or threatening nature. It can happen 24/7 and reach a person even when they are alone.`,
    keyPoints: [
      'Cyberbullying can happen through social media, texts, emails, or online games',
      'It includes harassment, threats, impersonation, and public humiliation',
      'The effects can be just as harmful as traditional bullying',
      'Document everything and report immediately',
      'Never engage or retaliate against cyberbullies'
    ],
    quiz: [
      {
        id: 'cb1',
        question: 'What should you do first when experiencing cyberbullying?',
        options: [
          'Fight back with mean comments',
          'Document the evidence and report it',
          'Delete your social media accounts',
          'Ignore it completely'
        ],
        correctAnswer: 1,
        explanation: 'Documenting evidence is crucial for reporting and taking action against cyberbullies.'
      },
      {
        id: 'cb2',
        question: 'Which of these is NOT considered cyberbullying?',
        options: [
          'Sending threatening messages',
          'Sharing embarrassing photos without permission',
          'Disagreeing politely in a discussion',
          'Creating fake profiles to harass someone'
        ],
        correctAnswer: 2,
        explanation: 'Polite disagreement is normal communication, not bullying behavior.'
      }
    ]
  },
  {
    id: 'online-safety',
    title: 'Online Safety Best Practices',
    content: `Staying safe online requires awareness of common threats and implementing protective measures. Your digital footprint is permanent, so think before you post.`,
    keyPoints: [
      'Use strong, unique passwords for all accounts',
      'Enable two-factor authentication wherever possible',
      'Be cautious about sharing personal information',
      'Review privacy settings on all social media platforms',
      'Think twice before clicking links or downloading files'
    ],
    quiz: [
      {
        id: 'os1',
        question: 'What makes a password strong?',
        options: [
          'Using your birthday',
          'At least 12 characters with mixed case, numbers, and symbols',
          'Your pet\'s name',
          'The same password for all accounts'
        ],
        correctAnswer: 1,
        explanation: 'Strong passwords are long and complex, making them harder to crack.'
      },
      {
        id: 'os2',
        question: 'What should you do before clicking a suspicious link?',
        options: [
          'Click it to see what happens',
          'Verify the source and hover to check the URL',
          'Forward it to friends first',
          'Click it on a public computer instead'
        ],
        correctAnswer: 1,
        explanation: 'Always verify suspicious links before clicking to avoid malware and phishing attempts.'
      }
    ]
  },
  {
    id: 'reporting-procedures',
    title: 'How and When to Report',
    content: `Knowing when and how to report cyber crimes is crucial for your safety and the safety of others. Don't hesitate to seek help when you feel threatened or uncomfortable.`,
    keyPoints: [
      'Report immediately if you feel threatened or unsafe',
      'Collect and preserve evidence (screenshots, messages, etc.)',
      'Know your college\'s reporting procedures and resources',
      'Contact law enforcement for serious threats',
      'Seek support from counseling services if needed'
    ],
    quiz: [
      {
        id: 'rp1',
        question: 'When should you report a cyber incident?',
        options: [
          'Only after it happens multiple times',
          'Immediately when you feel threatened or uncomfortable',
          'After trying to handle it yourself first',
          'Only if physical harm is threatened'
        ],
        correctAnswer: 1,
        explanation: 'Don\'t wait - report incidents as soon as you feel threatened or uncomfortable.'
      },
      {
        id: 'rp2',
        question: 'What type of evidence should you collect?',
        options: [
          'Only text messages',
          'Screenshots, messages, emails, and any digital communications',
          'Just the person\'s username',
          'Only photos'
        ],
        correctAnswer: 1,
        explanation: 'Comprehensive evidence including all forms of digital communication strengthens your case.'
      }
    ]
  }
];