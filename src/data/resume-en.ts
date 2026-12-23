import type { ResumeEntry } from './resume-zh';

export const resumeEn = {
  work: [
    {
      title: 'Tencent',
      period: '2025.12 - Present',
      subtitle: 'Systems Designer (Contract) · TiMi L1 Studio · Chengdu',
      description: 'Design systems and gameplay for Arena of Valor and a Roblox spin-off. Contribute to competitive research, player data analysis, UI improvements, UGC research, and improvements to in-match AI takeover. Coordinate with the external Roblox development team to bring gameplay designs into production.',
    },
    {
      title: 'Echo Reality Studio',
      period: '2023.03 - 2024.08',
      subtitle: 'Lead Game Programmer and Gameplay Designer · Boston',
      description: 'Designed and implemented core gameplay and systems for an independent game. Contributed to combat states, items, and character systems, and refined them based on playtest feedback.',
    },
  ],
  projects: [
    {
      title: 'Honor of Kings Roblox Spin-off',
      period: '2026.05 - Present',
      subtitle: 'Gameplay Designer · TiMi L1 Studio · Chengdu',
      highlights: [
        'Design gameplay and out-of-match systems. Adapt heroes and mechanics into lighter experiences for Roblox and international players, and define the core gameplay and content.',
        'Coordinate design with the external development team, review requirements and proposed implementations, and follow the gameplay through development and acceptance.',
      ],
    },
    {
      title: 'Arena of Valor',
      period: '2025.12 - Present',
      subtitle: 'Systems Designer · TiMi L1 Studio · Chengdu',
      highlights: [
        'Contribute to major updates by refining information hierarchy, feature entry points, screen transitions, and interaction flows. Help define requirements and rules, and follow implementation.',
        'Analyze systems, rules, interaction flows, and user experience in MOBA games and related products to inform updates.',
        'Study creation tools, gameplay, content distribution, and incentives in UGC and multiplayer games to inform feature design and content planning.',
        'Work with the match annotation team to evaluate AI takeover for inactive players, identify unusual behavior, and follow up on improvements.',
      ],
    },
    {
      title: 'Project Scavenger',
      period: '2023.06 - 2024.08',
      subtitle: 'Designer and Lead Programmer · Independent Project · Boston',
      description: 'A Unity survival roguelike built around exploration, resource gathering, and turn-based card combat.',
      highlights: [
        'Designed and refined combat, character states, items, and cards to improve progression and combat.',
        'Implemented core gameplay alongside character, inventory, item, card, and turn systems, and documented their implementation and configuration.',
      ],
    },
    {
      title: 'The Virus Within',
      period: '2022.10 - 2023.05',
      subtitle: 'Designer and Programmer · Master’s Capstone · Boston',
      description: 'An educational Unity game that teaches players about viruses and the human immune system through play.',
      highlights: [
        'Translated concepts about viruses and immunity into interactive mechanics and levels. Refined levels, interactions, and core gameplay using player feedback.',
        'Contributed to gameplay code and implemented enemy behavior and level interactions using state machines.',
      ],
    },
    {
      title: 'Origin Story',
      period: '2020.10 - 2021.06',
      subtitle: 'Designer and Programmer · Undergraduate Capstone · Santa Cruz',
      description: 'A 2D Unity adventure in which players use different abilities to complete challenges inspired by myths from several cultures.',
      highlights: [
        'Designed and implemented player abilities, enemy and boss behavior, and interactions for combat and level challenges.',
        'Contributed to systems and level design, refining the gameplay flow and interactions based on player experience.',
      ],
    },
  ],
} satisfies { work: ResumeEntry[]; projects: ResumeEntry[] };
