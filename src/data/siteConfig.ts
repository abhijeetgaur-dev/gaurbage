export interface SocialLink {
  name: string;
  handle: string;
  url: string;
  description: string;
}

export interface NowItem {
  label: string;
  text: string;
}

export interface NowEntry {
  title: string;
  description: string;
}

export interface SiteConfig {
  siteUrl: string;
  siteName: string;
  title: string;
  description: string;
  author: {
    name: string;
    role: string;
    lead: string;
    bio: string | string[];
    email: string;
    twitterHandle: string;
    avatar?: string;
  };
  socials: SocialLink[];
  now: {
    lastUpdated: string;
    items: NowItem[];
    building: NowEntry[];
    reading: NowEntry[];
    thinking: NowEntry[];
  };
  navigation: Array<{ href: string; label: string }>;
}

export const siteConfig: SiteConfig = {
  siteUrl: 'https://gaurbage.com',
  siteName: 'Gaurbage',
  title: 'Abhijeet Gaur — Backend Engineer | Gaurbage',
  description:
    'Abhijeet Gaur is a backend engineer building APIs, distributed systems and AI agents, and contributing to open source projects like Kubernetes, Meshery and LiveKit. Personal website, technical notes, and what he is working on now.',
  author: {
    name: 'Abhijeet Gaur',
    role: 'Software Development Engineer',
    lead:
      'Backend engineer · APIs, distributed systems & infra · building with AI',
    bio: [
      "This is Gaurbage — yes, Gaur + garbage, that's my humor for you. It's my personal corner of the internet, not really a portfolio in the usual sense. I use it to write about things I'm building, things I'm learning, and stuff that survived garbage collection in my head.",
      "I work across the stack, but I’ve always been more curious about what happens behind the scenes.",
    ],
    email: 'abhijeetgaur.dev@gmail.com',
    twitterHandle: '@abhijeetgaurdev',
    avatar: '/abhijeet-gaur.webp',
  },
  socials: [
    {
      name: 'GitHub',
      handle: 'abhijeetgaur-dev',
      url: 'https://github.com/abhijeetgaur-dev',
      description: 'Code, experiments, and open-source contributions',
    },
    {
      name: 'X / Twitter',
      handle: '@abhijeetgaurdev',
      url: 'https://x.com/abhijeetgaurdev',
      description: 'Small engineering things I learn while building',
    },
    {
      name: 'LinkedIn',
      handle: 'gaurabhijeet',
      url: 'https://www.linkedin.com/in/gaurabhijeet/',
      description: 'Work history and the more formal version of me',
    },
  ],
  now: {
    lastUpdated: 'December 2026',
    items: [
      { label: 'building', text: 'backend systems at 4 Way Technologies, and my own MCP server on the side' },
      { label: 'shipping', text: 'small fixes upstream to Kubernetes, Meshery and LiveKit' },
      { label: 'exploring', text: 'AI agents that call real tools, and how to make them reliable' },
    ],
    building: [
      {
        title: 'My own MCP server',
        description:
          "Building an MCP server so AI agents can use real tools instead of just talking about them. The model is the easy part. Everything around it is plain backend work, and that's the part I enjoy.",
      },
      {
        title: 'Open source',
        description:
          'Sending small fixes to projects I use and want to understand better. So far that has meant <a href="https://github.com/kubernetes/kubernetes" target="_blank" rel="noopener noreferrer" class="text-link">kubectl <span class="arrow">↗</span></a>, <a href="https://github.com/meshery/meshery" target="_blank" rel="noopener noreferrer" class="text-link">mesheryctl <span class="arrow">↗</span></a>, <a href="https://github.com/livekit/agents" target="_blank" rel="noopener noreferrer" class="text-link">LiveKit Agents <span class="arrow">↗</span></a>, and making sure <a href="https://github.com/tabloy/keygate" target="_blank" rel="noopener noreferrer" class="text-link">Keygate <span class="arrow">↗</span></a> replicas never send the same webhook twice.',
      },
      {
        title: 'Translation platform',
        description:
          "Building a translation portal for managing i18n keys and their translations. While building it, I'm also exploring how to make it different from existing platforms like Tolgee, and getting into version control systems to manage different environments and keep them in sync.",
      },
    ],
    reading: [
      {
        title: 'Big Go codebases',
        description:
          'Reading through how Kubernetes and Meshery are put together: how commands are wired up with Cobra, how controllers reconcile state, and why so much of it looks the way it does.',
      },
      {
        title: 'The internals of Promises',
        description:
          'Going down the rabbit hole of how JavaScript Promises came to be, their history, and what actually happens under the hood. Currently reading <a href="https://domenic.me/youre-missing-the-point-of-promises/" target="_blank" rel="noopener noreferrer" class="text-link">You\'re Missing the Point of Promises <span class="arrow">↗</span></a>, <a href="https://promisesaplus.com/" target="_blank" rel="noopener noreferrer" class="text-link">Promises/A+ <span class="arrow">↗</span></a>, and <a href="https://github.com/kriskowal/q" target="_blank" rel="noopener noreferrer" class="text-link">Q <span class="arrow">↗</span></a>, and trying to understand the problem Promises were originally trying to solve.',
      },
    ],
    thinking: [
      {
        title: 'Making AI agents boring',
        description:
          "Most agent demos break the moment a tool call fails or runs twice. I keep thinking about how much of the fix is plain backend engineering: idempotency, queues, retries and good logs.",
      },
      {
        title: 'The Root of All Evil',
        description:
          'Currently making my way through Casey Muratori\'s 2.5-hour talk, <a href="https://www.youtube.com/watch?v=hpj6r6CjJf8" target="_blank" rel="noopener noreferrer" class="text-link">The Root of All Evil <span class="arrow">↗</span></a>. It\'s got me thinking about optimization, software, computers, and how we got here in the first place.',
      },
      {
        title: 'Getting better at the gym',
        description:
          'I\'ve recently changed up my workout plan and am moving more towards hypertrophy and progressively lifting heavier. My progress had started to stall, so I\'m trying to push things a little harder and see where that takes me.',
      },
    ],
  },
  navigation: [
    { href: '/notes', label: 'notes' },
    { href: '/now', label: 'now' },
    { href: '/contact', label: 'contact' },
  ],
};
