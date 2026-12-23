import { resumeZh, type ResumeEntry } from './resume-zh';

export const profile = {
  name: 'Cheng Ding',
  initials: 'CD',
  role: 'Game designer / Systems & levels',
  headline: ['Thoughtful systems.', 'Memorable play.'],
  intro: 'I’m Cheng, a game designer turning curious ideas into clear mechanics, compelling worlds, and meaningful choices.',
  aboutTitle: 'I care about how games feel — and why.',
  about: [
    'I’m interested in systems that are easy to understand, hard to master, and rewarding to explore.',
    'From sketches to playable prototypes, I use playtesting to ask better questions and make each iteration more intentional.',
  ],
  email: '',
};

type Project = {
  id?: string;
  title: string;
  description?: string;
  descriptionEn?: string;
  featured?: boolean;
  period?: string;
  linkHref?: string;
} & (
  | { video: string; youtube?: string }
  | { video?: undefined; youtube: string }
);

export const projects: Project[] = [
  {
    title: 'The Virus Within',
    featured: true,
    period: '2022.10 – 2023.05',
    video: 'the-virus-within',
    youtube: 'C6_HwPaa8ms',
    descriptionEn: 'An educational game about what happens when a virus enters the body and how the immune system responds. The structure of human organs inspired the level design.',
    description: '一款用 Unity 开发的教育游戏，以人体免疫系统和病毒知识为主题。我负责核心玩法设计，并根据玩家反馈迭代关卡与交互，参与实现敌人行为和关卡交互。',
  },
  {
    title: 'Cat Cafe Simulator',
    period: '2022.2 - 2022.5',
    video: 'cat-cafe',
    youtube: 'q6pw_yCRbG0',
    descriptionEn: 'An immersive first-person 3D simulation that gives cat lovers a cozy virtual café where they can meet and pet cats.',
    description: '《猫咖模拟器》是一款沉浸式第一人称3D模拟游戏。为爱猫人士精心打造了一个温馨的虚拟猫咖空间，快来撸猫吧！',
  },
  {
    title: 'Go To Heaven',
    period: '2022.2 - 2022.3',
    youtube: '2D765xjaCh4',
    descriptionEn: 'The idea came from a man on the subway swaying to music from a portable speaker, a bottle in hand. Although he was still inside the train, he seemed absorbed in a world of his own. That moment inspired a game about the places where reality and imagination overlap.',
    description: '该项目的灵感源自一次地铁上的奇妙经历————一个男人拿着一瓶酒和一个外放音响慢悠悠地上了一班地铁，身子随着音乐的节奏舞动。尽管他的身体被地铁的车厢所束缚，但他的灵魂却仿佛穿越到了另一个维度，沉浸在一个只属于他的奇幻世界中。这一场景触发了我对现实与幻觉之间界限的深刻思考，进而催生了这个游戏项目的创意——一个探索现实与幻象世界交织的奇妙之旅。',
  },
  {
    title: 'Everywhere at the End of Time',
    period: '2021.9 - 2021.12',
    video: 'everywhere',
    youtube: 'Yf4h87G_5sA',
    descriptionEn: 'Inspired by the lives of people with Alzheimer’s disease, the game follows a journey through fading memories and the effort to piece them back together. It explores how family bonds can provide warmth and strength along the way.',
    description: '本游戏以阿尔茨海默病患者的真实生活为灵感，构建了一个既富有挑战性又充满温情的游戏世界。通过沉浸式的游戏体验，玩家将经历一个记忆逐渐模糊又努力重建的奇妙旅程。我们想通过这款游戏，让玩家感受亲情的温暖与力量，在游戏的过程中收获知识与情感的双重共鸣，共同探索记忆与爱的无限可能。',
  },
  {
    id: 'origin-story',
    title: 'Origin Story',
    featured: true,
    period: '2020.10 – 2021.06',
    video: 'origin-story',
    linkHref: 'https://radastorm2.itch.io/origin-story',
    descriptionEn: 'A 2D fantasy adventure through myths and legends. As a brave little frog, you befriend characters from classic stories and use the power of writing to solve puzzles and save their worlds from a mysterious force.',
    description: '一款沉浸于神话传说的 2D 奇幻冒险游戏。玩家化身为勇敢的小青蛙，利用智慧和“书写”的力量解开谜题，拯救被神秘力量侵蚀的神话故事。我负责角色技能、怪物与 Boss 行为及交互机制的设计与实现，并参与系统和关卡设计。',
  },
  {
    title: 'PufferFish Misadventure',
    period: '2020.3 - 2020.5',
    video: 'pufferfish',
    descriptionEn: 'A 2D puzzle game in which you guide a lost pufferfish through a maze and look for a way out.',
    description: '一款 2D 解谜游戏，玩家将扮演一只迷路的河豚，努力找到迷宫的出口。',
  },
  {
    title: 'Covid-19! Run',
    period: '2020.1 - 2020.3',
    video: 'covid-19-run',
    descriptionEn: 'A 2D runner inspired by COVID-19.',
    description: '一款以 Covid-19 为灵感的 2D 跑酷游戏。',
  },
];

export const experience: ResumeEntry[] = [
  { period: 'Independent work', title: 'Game design', description: 'Explore a design from concept to playable prototype, test the core mechanics, and refine the experience.' },
  { period: 'Team projects', title: 'Collaborative design', description: 'Work across level blockouts, feature documentation, and improvements informed by playtests.' },
];

export const education: ResumeEntry[] = [
  {
    title: 'Game design & interactive media',
    description: 'Game systems, level design, player psychology, and interactive storytelling.',
  },
  {
    title: 'Education details to be added',
    description: '',
  },
];

export const zhHome = {
  profile: {
    role: '游戏策划 / 系统与关卡',
    headline: ['精心设计的系统。', '令人难忘的玩法。'],
    intro: 'Hi! 欢迎来到我的主页，我是丁成！',
    aboutTitle: '我在意游戏的感受，也想弄清这种感受从何而来。',
    about: [
      '我从事游戏系统与玩法策划，也有独立游戏主程经验。我的工作涵盖功能和交互设计、竞品研究、玩家体验调研以及玩法原型开发。',
      '从独立游戏到《传说对决》和 Roblox 平台项目，我结合玩家反馈与数据分析迭代设计，并与开发团队协作，把方案推进到实现。',
    ],
  },
  experience: resumeZh.work,
  education: resumeZh.education,
};

type Game = {
  title: string;
  cover: string;
  genre: string;
  year: number;
  platform: string;
  note: string;
  playtime?: string;
  achievements?: string;
  status?: string;
  zh?: Partial<Pick<Game, 'title' | 'genre' | 'platform' | 'note' | 'playtime' | 'achievements' | 'status'>>;
};

export const defaultGameCover = 'cyberpunk-2077.jpg';

export const games: Game[] = [
  {
    title: 'Cyberpunk 2077', cover: 'cyberpunk-2077.jpg', genre: 'Open-world RPG', year: 2020, platform: 'PC / PlayStation / Xbox',
    note: 'Hacking, stealth, and direct combat offer different ways through a mission. Character builds change how players read the same space.',
    zh: { title: '赛博朋克 2077', genre: '开放世界角色扮演', note: '骇入、潜行和正面战斗为同一任务提供不同解法，角色构筑也会改变玩家观察场景的方式。' },
  },
  {
    title: 'ARC Raiders', cover: 'arc-raiders.png', genre: 'Extraction shooter', year: 2025, platform: 'PC / PS5 / Xbox Series X|S',
    note: 'The need to extract makes every detour a trade-off between finding more loot and keeping what you already have.',
    zh: { genre: '撤离射击', note: '撤离目标让每一次绕路都变成取舍：继续搜集物资，还是保住已有收获。' },
  },
  {
    title: 'Atomic Heart', cover: 'atomic-heart.jpg', genre: 'First-person action', year: 2023, platform: 'PC / PlayStation / Xbox',
    note: 'Alternating between weapons and glove abilities gives combat distinct rhythms and makes loadout choices matter.',
    zh: { title: '原子之心', genre: '第一人称动作', note: '武器和手套能力的切换形成了不同的战斗节奏，也让装备选择影响应对方式。' },
  },
  {
    title: 'Counter-Strike: Global Offensive', cover: 'counter-strike-go.avif', genre: 'Tactical shooter', year: 2012, platform: 'PC',
    note: 'The round economy carries the consequences of one round into the next, making purchases a team decision.',
    zh: { title: '反恐精英：全球攻势', genre: '战术射击', note: '回合经济把上一回合的结果带入下一回合，使装备购买成为团队决策。' },
  },
  {
    title: 'Destiny 2', cover: 'destiny-2.webp', genre: 'Co-op looter shooter', year: 2017, platform: 'PC / PlayStation / Xbox',
    note: 'Raid encounters ask players to learn shared rules and communicate under pressure, giving teamwork a role beyond damage output.',
    zh: { title: '命运 2', genre: '合作刷宝射击', note: '突袭关卡要求队员理解共同规则，并在压力下沟通，团队协作因此不限于输出伤害。' },
  },
  {
    title: 'Jiangnan Baijing Tu', cover: 'jiangnan.png', genre: 'City-building simulation', year: 2020, platform: 'iOS / Android',
    note: 'Production planning and town decoration share the same map, so practical choices also shape the look of the town.',
    zh: { title: '江南百景图', genre: '古风模拟经营', note: '生产规划与城镇布景共用一张地图，经营上的选择也会改变城镇的面貌。' },
  },
  {
    title: 'League of Legends', cover: 'league-of-legends.jpg', genre: 'MOBA', year: 2009, platform: 'PC / macOS',
    note: 'Map objectives give teams recurring reasons to move between lanes and balance immediate fights against long-term advantages.',
    zh: { title: '英雄联盟', note: '地图资源持续推动队伍在不同路线之间调度，在眼前的交战和长线优势之间取舍。' },
  },
  {
    title: 'Overwatch', cover: 'overwatch-original.jpg', genre: 'Team-based hero shooter', year: 2016, platform: 'PC / PlayStation / Xbox / Switch',
    note: 'Distinct silhouettes and sound cues help players recognize threats and teammates during busy fights.',
    zh: { title: '守望先锋', genre: '团队英雄射击', note: '鲜明的角色轮廓和声音提示，让玩家在混战中也能迅速辨认队友与威胁。' },
  },
  {
    title: 'Phantom Blade Zero', cover: 'phantom-blade-zero.jpg', genre: 'Wuxia action RPG', year: 2026, platform: 'PC / PS5',
    note: 'The game takes its setting and combat style from wuxia, with an emphasis on fast melee exchanges.',
    zh: { title: '影之刃零', genre: '武侠动作角色扮演', note: '以武侠为背景，战斗强调快速的近身交锋。' },
  },
  {
    title: 'PUBG: Battlegrounds', cover: 'pubg.jpg', genre: 'Battle royale', year: 2017, platform: 'PC / PlayStation / Xbox',
    note: 'The shrinking play area changes the value of routes and cover as the match progresses.',
    zh: { title: '绝地求生', genre: '大逃杀', note: '安全区不断收缩，同一条路线或同一处掩体的价值会随对局阶段变化。' },
  },
  {
    title: 'StarCraft II', cover: 'starcraft-2.jpg', genre: 'Real-time strategy', year: 2010, platform: 'PC / macOS',
    note: 'Asymmetric factions give players different timing windows and force them to scout before committing to a plan.',
    zh: { title: '星际争霸 II', genre: '即时战略', note: '非对称种族各有自己的强势时间点，玩家需要先侦察对手，再决定何时投入资源。' },
  },
  {
    title: 'State of Decay 2', cover: 'state-of-decay-2.jpg', genre: 'Open-world survival', year: 2018, platform: 'PC / Xbox',
    note: 'Community needs give scavenging trips a purpose beyond collecting better equipment. What the base lacks helps determine where to go next.',
    zh: { title: '腐烂国度 2', genre: '开放世界生存', note: '社区需求为搜集行动提供目标，基地短缺的资源会影响下一次外出的路线。' },
  },
  {
    title: 'The Outlast Trials', cover: 'the-outlast-trials.png', genre: 'Co-op survival horror', year: 2024, platform: 'PC / PlayStation / Xbox',
    note: 'Co-op gives players ways to divide tasks, while shared threats keep the group vulnerable when communication breaks down.',
    zh: { title: '逃生：试炼', genre: '合作生存恐怖', note: '合作让玩家可以分工，共同面对的威胁也放大了沟通失误带来的后果。' },
  },
  {
    title: 'Call of Duty: Warzone', cover: 'call-of-duty-warzone.avif', genre: 'Battle royale', year: 2020, platform: 'PC / PlayStation / Xbox',
    note: 'Contracts give squads short-term objectives during the longer battle royale match.',
    zh: { title: '使命召唤：战区', genre: '大逃杀', note: '合约在较长的大逃杀对局里为队伍提供阶段性目标，推动小队主动转移。' },
  },
  {
    title: 'Wo Long: Fallen Dynasty', cover: 'wo-long.webp', genre: 'Action RPG', year: 2023, platform: 'PC / PlayStation / Xbox',
    note: 'Deflection and the Spirit system tie defense and offense together, rewarding well-timed responses.',
    zh: { title: '卧龙：苍天陨落', genre: '动作角色扮演', note: '化解和气势系统把防守与进攻连在一起，准确应对敌人的攻击可以创造反击机会。' },
  },
  {
    title: 'Black Myth: Wukong', cover: 'black-myth-wukong.jpg', genre: 'Action RPG', year: 2024, platform: 'PC / PS5 / Xbox Series X|S',
    note: 'Boss encounters give players reasons to vary staff stances, spells, and transformations as they learn attack patterns.',
    zh: { title: '黑神话：悟空', genre: '动作角色扮演', note: '首领战鼓励玩家一边辨认攻击节奏，一边调整棍法、法术和变身的使用时机。' },
  },
];
