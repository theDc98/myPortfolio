export interface ResumeEntry {
  title: string;
  period?: string;
  subtitle?: string;
  description?: string | string[];
  highlights?: string[];
}

export const resumeZh = {
  email: 'chengding1998@gmail.com',
  work: [
    {
      title: '腾讯',
      period: '2025.12 - 至今',
      subtitle: '系统策划（外包） · 天美 L1 工作室 · 成都',
      description: [
        '负责《传说对决》及 Roblox 衍生项目的系统与玩法策划，参与竞品研究、用户数据分析、UI 系统优化、UGC 玩法研究和局内 AI 托管体验优化。',
        '负责 Roblox 项目的玩法设计及外部开发团队对接，跟进方案落地。',
      ],
    },
    {
      title: 'Echo Reality Studio',
      period: '2023.03 - 2024.08',
      subtitle: '游戏主程与玩法策划 · 波士顿',
      description: '负责独立游戏核心玩法和系统模块的设计与程序实现，参与战斗状态、道具和角色系统设计，并根据体验反馈持续迭代。',
    },
  ],
  education: [
    {
      title: '美国东北大学',
      period: '2021.09 - 2023.05',
      subtitle: '游戏科学与设计硕士 · 艺术传媒与计算机学院 · 波士顿',
      description: '研究生奖学金。',
    },
    {
      title: '美国加州大学圣克鲁兹分校',
      period: '2017.09 - 2021.06',
      subtitle: '游戏与互动媒体本科 · 艺术与设计系 · 圣克鲁兹',
      description: '本科院长奖学金，入选院长荣誉名单。',
    },
  ],
  projects: [
    {
      title: '《王者荣耀》Roblox 衍生项目',
      period: '2026.05 - 至今',
      subtitle: '玩法策划 · 天美 L1 工作室 · 成都',
      highlights: [
        '负责玩法与局外系统策划。结合 Roblox 平台特性和海外玩家偏好，对英雄与玩法做轻量化设计，输出核心玩法框架和内容方案。',
        '与外部开发团队对接玩法框架、功能需求和内容方向，参与方案评审、调整与验收，跟进从设计到实现的全过程。',
      ],
    },
    {
      title: '《传说对决》（Arena of Valor）',
      period: '2025.12 - 至今',
      subtitle: '系统策划 · 天美 L1 工作室 · 成都',
      highlights: [
        '参与大版本迭代，设计和优化信息层级、功能入口、页面跳转及交互流程，协助拆分需求、制定功能规则并跟进实现。',
        '研究国内外 MOBA 和相关产品，拆解系统结构、功能规则、交互流程与用户体验，为版本迭代提供参考。',
        '分析 UGC 与多人竞技产品的创作工具、玩法机制、内容分发和激励体系，为 UGC 玩法设计与内容规划提供参考。',
        '协同对局标注团队核查挂机玩家的 AI 托管表现，辨别异常行为并跟进优化。',
      ],
    },
    {
      title: 'Project Scavenger',
      period: '2023.06 - 2024.08',
      subtitle: '策划与主程 · 独立开发项目 · 波士顿',
      description: '用 Unity 开发的生存 Roguelike 游戏，以区域探索、资源收集和回合制卡牌战斗为核心玩法。',
      highlights: [
        '设计和优化战斗、角色状态、物品及卡牌系统，完善角色成长与战斗体验。',
        '实现核心玩法及角色、背包、道具、卡牌和回合系统，编写技术方案与配置说明。',
      ],
    },
    {
      title: 'The Virus Within',
      period: '2022.10 - 2023.05',
      subtitle: '策划与程序 · 硕士毕业设计 · 波士顿',
      description: '用 Unity 开发的教育游戏，探索如何通过游戏传达人体免疫系统和病毒知识。',
      highlights: [
        '将免疫系统与病毒知识转化为可交互的游戏机制和关卡，根据玩家调研反馈优化关卡、交互流程与核心玩法。',
        '参与实现游戏逻辑和交互功能，使用状态机实现敌人行为与关卡交互。',
      ],
    },
    {
      title: 'Origin Story',
      period: '2020.10 - 2021.06',
      subtitle: '策划与程序 · 本科毕业设计 · 圣克鲁兹',
      description: '用 Unity 开发的 2D 冒险游戏，玩家在不同文化的神话故事中使用多种技能完成关卡挑战。',
      highlights: [
        '设计并实现角色技能、怪物与 Boss 行为以及交互机制，完善战斗与关卡体验。',
        '参与系统及关卡设计，根据玩家体验优化玩法流程和交互机制。',
      ],
    },
  ],
  skills: [
    'Unity、Unreal Engine、Roblox Studio、C#、C++、设计模式',
    '系统设计、玩法设计、UGC 玩法研究、竞品分析、玩家体验调研、用户行为分析',
  ],
} satisfies {
  email: string;
  work: ResumeEntry[];
  education: ResumeEntry[];
  projects: ResumeEntry[];
  skills: string[];
};
