"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

export type JourneyLanguage = "en" | "zh";

type Localized = Record<JourneyLanguage, string>;

type JourneyNode = {
  stage: Localized;
  title: Localized;
  body: Localized;
  city: Localized;
  brand: Localized;
  tier: Localized;
  role: Localized;
};

type JourneyBranch = {
  id: string;
  label: Localized;
  description: Localized;
  nodes: JourneyNode[];
};

type JourneyPersona = {
  id: string;
  number: string;
  image: string;
  eyebrow: Localized;
  title: Localized;
  summary: Localized;
  tension: Localized;
  profile: Array<{ label: Localized; value: Localized }>;
  priorities: Localized[];
  sharedNodes: JourneyNode[];
  branches: JourneyBranch[];
  cue: Localized;
};

const assetPath = (path: string) => {
  const base = import.meta.env.BASE_URL || "/";
  return `${base.endsWith("/") ? base : `${base}/`}${path.replace(/^\/+/, "")}`;
};

const personas: JourneyPersona[] = [
  {
    id: "graduate",
    number: "01",
    image: assetPath("/images/story-01-graduate.webp"),
    eyebrow: { en: "BEFORE JOINING · HONG KONG", zh: "加入之前 · 香港" },
    title: { en: "The curious graduate", zh: "正在探索方向的应届毕业生" },
    summary: {
      en: "A Business Management graduate who loves travel, but is unsure whether hospitality can offer the future they want.",
      zh: "商业管理专业毕业，喜欢旅行，却还不确定酒店行业能否带来自己期待的未来。",
    },
    tension: {
      en: "“I have heard of Marriott. I just do not know what a career here could become.”",
      zh: "“我听说过万豪，但我还不知道一份酒店工作未来可以走多远。”",
    },
    profile: [
      { label: { en: "Career stage", zh: "职业阶段" }, value: { en: "New graduate", zh: "应届毕业生" } },
      { label: { en: "City", zh: "所在城市" }, value: { en: "Hong Kong", zh: "香港" } },
      { label: { en: "Education", zh: "专业背景" }, value: { en: "Business Management", zh: "商业管理" } },
      { label: { en: "Experience", zh: "工作经验" }, value: { en: "0 years", zh: "0 年" } },
      { label: { en: "Interest", zh: "兴趣" }, value: { en: "Travel & cultures", zh: "旅行与不同文化" } },
    ],
    priorities: [
      { en: "A structured first step", zh: "一个有体系的职业起点" },
      { en: "International exposure", zh: "国际化的工作体验" },
      { en: "Room to discover my fit", zh: "探索适合自己的方向" },
    ],
    sharedNodes: [
      {
        stage: { en: "DISCOVER", zh: "认识" },
        title: { en: "See hospitality differently", zh: "重新认识酒店职业" },
        body: {
          en: "Associate stories and real career journeys replace assumptions with a clearer view of the people, skills and possibilities behind hospitality.",
          zh: "通过员工故事和真实职业经历，更具体地了解酒店行业需要怎样的人、能够培养哪些能力，以及未来可以如何发展。",
        },
        city: { en: "Hong Kong", zh: "香港" },
        brand: { en: "Marriott portfolio", zh: "万豪品牌组合" },
        tier: { en: "30+ brands", zh: "30+ 品牌" },
        role: { en: "Career explorer", zh: "职业探索者" },
      },
      {
        stage: { en: "EXPLORE", zh: "探索" },
        title: { en: "Find a place to begin", zh: "找到适合自己的起点" },
        body: {
          en: "Explore functions, brands and hotel environments through the lens of personal interests—not only a list of vacancies.",
          zh: "不只是浏览职位，而是从个人兴趣出发，了解不同职能、品牌和酒店环境。",
        },
        city: { en: "Hong Kong", zh: "香港" },
        brand: { en: "Multiple brands", zh: "多个品牌" },
        tier: { en: "Luxury · Premium", zh: "奢华 · 高端" },
        role: { en: "Rooms or F&B", zh: "客房或餐饮方向" },
      },
      {
        stage: { en: "BEGIN", zh: "开始" },
        title: { en: "Apply for Voyage", zh: "申请 Voyage 管培生项目" },
        body: {
          en: "A mentored, learning-inspired program turns an uncertain first job into a purposeful leadership-development journey.",
          zh: "通过导师支持、实践学习与系统培养，让第一份工作不只是起点，而是一段有方向的领导力发展旅程。",
        },
        city: { en: "Hong Kong", zh: "香港" },
        brand: { en: "Voyage", zh: "Voyage" },
        tier: { en: "Development program", zh: "管理培训项目" },
        role: { en: "Voyager", zh: "Voyager 管培生" },
      },
    ],
    branches: [
      {
        id: "local",
        label: { en: "Build depth in Hong Kong", zh: "在香港持续深耕" },
        description: {
          en: "Build a strong operating foundation, then grow into a first leadership role.",
          zh: "先建立扎实的酒店运营基础，再迈向第一个团队管理岗位。",
        },
        nodes: [
          {
            stage: { en: "BELONG", zh: "归属" },
            title: { en: "Learn in a real hotel", zh: "在真实酒店环境中成长" },
            body: {
              en: "Rotations, feedback and a mentor help turn classroom knowledge into operational confidence and relationships.",
              zh: "通过轮岗、反馈与导师支持，把课堂知识转化为运营能力、职业信心和团队关系。",
            },
            city: { en: "Hong Kong", zh: "香港" },
            brand: { en: "Participating hotel", zh: "参与项目的酒店" },
            tier: { en: "Luxury or Premium", zh: "奢华或高端" },
            role: { en: "Voyager", zh: "Voyager 管培生" },
          },
          {
            stage: { en: "BECOME", zh: "成长" },
            title: { en: "Step into leadership", zh: "迈向第一个管理岗位" },
            body: {
              en: "Move from learning the operation to leading a shift, a project or a small team—with more paths now visible.",
              zh: "从理解运营走向带领班次、项目或小型团队，并看见更多可以继续发展的方向。",
            },
            city: { en: "Hong Kong", zh: "香港" },
            brand: { en: "Marriott portfolio", zh: "万豪品牌组合" },
            tier: { en: "Multiple possibilities", zh: "多种发展可能" },
            role: { en: "First leadership role", zh: "初级管理岗位" },
          },
        ],
      },
      {
        id: "mobility",
        label: { en: "Explore another city", zh: "探索另一座城市" },
        description: {
          en: "Use an early-career foundation to discover a new brand, city and operating environment.",
          zh: "以早期职业基础为起点，探索新的品牌、城市和运营环境。",
        },
        nodes: [
          {
            stage: { en: "BELONG", zh: "归属" },
            title: { en: "Build a portable foundation", zh: "建立可以迁移的职业基础" },
            body: {
              en: "Learn the standards, relationships and capabilities that can travel with you across the portfolio.",
              zh: "建立可以伴随自己跨品牌发展的服务标准、团队关系和专业能力。",
            },
            city: { en: "Hong Kong", zh: "香港" },
            brand: { en: "Participating hotel", zh: "参与项目的酒店" },
            tier: { en: "Development", zh: "培养阶段" },
            role: { en: "Voyager", zh: "Voyager 管培生" },
          },
          {
            stage: { en: "BECOME", zh: "成长" },
            title: { en: "Take the journey further", zh: "让旅程走向更远的地方" },
            body: {
              en: "Explore a role in another Greater China city and experience how a different brand expresses hospitality.",
              zh: "探索大中华区另一座城市的岗位，并在不同品牌环境中理解酒店服务的更多可能。",
            },
            city: { en: "Greater China", zh: "大中华区" },
            brand: { en: "Another Marriott brand", zh: "另一个万豪品牌" },
            tier: { en: "Cross-brand mobility", zh: "跨品牌发展" },
            role: { en: "Emerging leader", zh: "新生代管理者" },
          },
        ],
      },
      {
        id: "specialist",
        label: { en: "Follow a specialist passion", zh: "探索适合自己的专业方向" },
        description: {
          en: "Turn a personal interest into deeper expertise in guest experience, commercial work or F&B.",
          zh: "把个人兴趣发展为宾客体验、商业或餐饮领域的专业能力。",
        },
        nodes: [
          {
            stage: { en: "BELONG", zh: "归属" },
            title: { en: "Discover the work that fits", zh: "发现真正适合自己的工作" },
            body: {
              en: "Exposure to multiple disciplines helps identify the work that creates energy, curiosity and purpose.",
              zh: "通过接触不同职能，找到真正能够激发热情、好奇心与职业目标的工作方向。",
            },
            city: { en: "Hong Kong", zh: "香港" },
            brand: { en: "Participating hotel", zh: "参与项目的酒店" },
            tier: { en: "Cross-functional", zh: "跨职能体验" },
            role: { en: "Voyager", zh: "Voyager 管培生" },
          },
          {
            stage: { en: "BECOME", zh: "成长" },
            title: { en: "Grow through expertise", zh: "以专业能力打开未来" },
            body: {
              en: "Build a specialist path while keeping future leadership and cross-brand options open.",
              zh: "在专业领域建立深度，同时保留未来走向管理岗位与跨品牌发展的可能。",
            },
            city: { en: "Hong Kong", zh: "香港" },
            brand: { en: "Marriott portfolio", zh: "万豪品牌组合" },
            tier: { en: "Specialist path", zh: "专业发展路径" },
            role: { en: "Functional specialist", zh: "职能专业人才" },
          },
        ],
      },
    ],
    cue: {
      en: "People Brand can help a young person move from assumptions about hospitality to a first step they understand and choose.",
      zh: "人才品牌能够帮助一个年轻人，从对酒店行业的想象与犹豫，走向一个自己理解并愿意选择的职业起点。",
    },
  },
  {
    id: "mobility",
    number: "02",
    image: assetPath("/images/story-04-new-city.webp"),
    eyebrow: { en: "CURRENT ASSOCIATE · SANYA → SHENZHEN", zh: "现任员工 · 三亚 → 深圳" },
    title: { en: "A career that moves with life", zh: "让职业与人生一起向前" },
    summary: {
      en: "A Front Desk Supervisor with four years at Sanya Marriott Yalong Bay Resort & Spa, now hoping to join her husband in Shenzhen.",
      zh: "在三亚亚龙湾万豪度假酒店工作四年的前厅主管，希望在婚后前往先生所在的深圳生活。",
    },
    tension: {
      en: "“I want to move for my family without leaving behind the career I have built.”",
      zh: "“我想为了家人去深圳，但也不想放下自己已经建立起来的职业发展。”",
    },
    profile: [
      { label: { en: "Career stage", zh: "职业阶段" }, value: { en: "Front Desk Supervisor", zh: "前厅主管" } },
      { label: { en: "Current city", zh: "所在城市" }, value: { en: "Sanya", zh: "三亚" } },
      { label: { en: "Marriott tenure", zh: "万豪工作年限" }, value: { en: "4 years", zh: "4 年" } },
      { label: { en: "Time in role", zh: "现岗位年限" }, value: { en: "2 years", zh: "2 年" } },
      { label: { en: "Life priority", zh: "人生重点" }, value: { en: "Move to Shenzhen", zh: "前往深圳生活" } },
    ],
    priorities: [
      { en: "Stay with Marriott", zh: "继续留在万豪" },
      { en: "Move closer to family", zh: "与家人在同一座城市" },
      { en: "Grow into luxury service", zh: "走向奢华服务环境" },
    ],
    sharedNodes: [
      {
        stage: { en: "BELONG", zh: "归属" },
        title: { en: "Four years of belonging", zh: "四年，打下扎实的职业基础" },
        body: {
          en: "Resort operations, guest moments and two years of team supervision have built a strong front-office foundation.",
          zh: "度假酒店运营、宾客服务与两年的团队管理经历，已经形成扎实的前厅职业基础。",
        },
        city: { en: "Sanya", zh: "三亚" },
        brand: { en: "Sanya Marriott Yalong Bay", zh: "三亚亚龙湾万豪" },
        tier: { en: "Premium", zh: "高端" },
        role: { en: "Front Desk Supervisor", zh: "前厅主管" },
      },
      {
        stage: { en: "LIFE CHANGES", zh: "人生变化" },
        title: { en: "A new chapter in Shenzhen", zh: "生活即将在深圳开启新篇章" },
        body: {
          en: "Marriage changes the map, but it does not have to erase the career story already written.",
          zh: "婚姻改变了生活的地图，但不意味着已经写下的职业故事必须从头开始。",
        },
        city: { en: "Sanya → Shenzhen", zh: "三亚 → 深圳" },
        brand: { en: "Marriott network", zh: "万豪人才网络" },
        tier: { en: "Internal mobility", zh: "内部流动" },
        role: { en: "Career conversation", zh: "职业发展沟通" },
      },
      {
        stage: { en: "PREPARE", zh: "准备" },
        title: { en: "Translate experience across brands", zh: "让已有经验在不同品牌间延续" },
        body: {
          en: "Map resort and front-office strengths to the expectations of a new city, brand and service environment.",
          zh: "把度假酒店与前厅管理经验，连接到新城市、新品牌和新服务环境的能力要求。",
        },
        city: { en: "Greater Bay Area", zh: "粤港澳大湾区" },
        brand: { en: "Marriott → St. Regis", zh: "万豪 → 瑞吉" },
        tier: { en: "Premium → Luxury", zh: "高端 → 奢华" },
        role: { en: "Mobility readiness", zh: "内部流动准备" },
      },
    ],
    branches: [
      {
        id: "st-regis",
        label: { en: "Explore The St. Regis Shenzhen", zh: "探索深圳瑞吉的可能路径" },
        description: {
          en: "Prepare for a possible move into a luxury-service environment while protecting career continuity.",
          zh: "在延续职业发展的同时，为进入奢华服务环境做好准备。",
        },
        nodes: [
          {
            stage: { en: "MOVE", zh: "流动" },
            title: { en: "Explore a luxury transition", zh: "探索进入奢华品牌的机会" },
            body: {
              en: "Review possible openings, role fit and luxury-service capability gaps before an internal application.",
              zh: "在内部申请前，了解可能的岗位、适配程度，以及需要补充的奢华服务能力。",
            },
            city: { en: "Shenzhen", zh: "深圳" },
            brand: { en: "The St. Regis Shenzhen", zh: "深圳瑞吉酒店" },
            tier: { en: "Luxury", zh: "奢华" },
            role: { en: "Illustrative opportunity", zh: "示意发展机会" },
          },
          {
            stage: { en: "BECOME", zh: "成长" },
            title: { en: "Lead elevated guest experiences", zh: "走向更高标准的宾客体验管理" },
            body: {
              en: "Use a trusted operating foundation to grow in personalized service, luxury rituals and team leadership.",
              zh: "以扎实运营基础为起点，在个性化服务、奢华品牌体验与团队领导方面继续成长。",
            },
            city: { en: "Shenzhen", zh: "深圳" },
            brand: { en: "St. Regis", zh: "瑞吉" },
            tier: { en: "Luxury leadership", zh: "奢华品牌管理" },
            role: { en: "Guest-experience leader", zh: "宾客体验管理者" },
          },
        ],
      },
      {
        id: "shenzhen",
        label: { en: "Continue within Marriott Hotels", zh: "在万豪酒店品牌继续发展" },
        description: {
          en: "Move cities first while building on familiar brand standards and front-office strengths.",
          zh: "先完成城市流动，在熟悉的品牌标准和前厅优势上继续发展。",
        },
        nodes: [
          {
            stage: { en: "MOVE", zh: "流动" },
            title: { en: "Carry strengths into a new city", zh: "把优势带到新的城市" },
            body: {
              en: "Explore a Shenzhen role where current operating experience can transfer with less friction.",
              zh: "探索深圳的适配岗位，让现有运营经验能够更加顺畅地延续。",
            },
            city: { en: "Shenzhen", zh: "深圳" },
            brand: { en: "Marriott Hotels", zh: "万豪酒店" },
            tier: { en: "Premium", zh: "高端" },
            role: { en: "Front-office pathway", zh: "前厅发展路径" },
          },
          {
            stage: { en: "BECOME", zh: "成长" },
            title: { en: "Grow toward department leadership", zh: "向部门管理岗位继续成长" },
            body: {
              en: "Turn continuity into momentum toward assistant front-office or front-office management.",
              zh: "把职业延续转化为发展动能，逐步走向前厅副经理或前厅管理岗位。",
            },
            city: { en: "Shenzhen", zh: "深圳" },
            brand: { en: "Marriott Hotels", zh: "万豪酒店" },
            tier: { en: "Premium leadership", zh: "高端品牌管理" },
            role: { en: "Department leader", zh: "部门管理者" },
          },
        ],
      },
      {
        id: "prepare",
        label: { en: "Build luxury readiness first", zh: "先强化奢华服务能力" },
        description: {
          en: "Use development and exposure to prepare for a later luxury-brand move.",
          zh: "通过培养与品牌体验，为之后进入奢华品牌做好准备。",
        },
        nodes: [
          {
            stage: { en: "DEVELOP", zh: "培养" },
            title: { en: "Close the experience gap", zh: "补充奢华品牌所需能力" },
            body: {
              en: "Focus on personalized service, guest recognition, complaint recovery and luxury-service storytelling.",
              zh: "重点提升个性化服务、宾客识别、服务补救与奢华体验表达能力。",
            },
            city: { en: "Sanya or Shenzhen", zh: "三亚或深圳" },
            brand: { en: "Cross-brand exposure", zh: "跨品牌学习" },
            tier: { en: "Premium → Luxury", zh: "高端 → 奢华" },
            role: { en: "Development assignment", zh: "发展项目" },
          },
          {
            stage: { en: "BECOME", zh: "成长" },
            title: { en: "Move when the fit is right", zh: "在合适的时机完成品牌流动" },
            body: {
              en: "Enter the next opportunity with stronger readiness, clearer expectations and a sustainable transition.",
              zh: "以更充分的准备、更清晰的期待和更可持续的方式，进入下一段职业机会。",
            },
            city: { en: "Shenzhen", zh: "深圳" },
            brand: { en: "Luxury portfolio", zh: "奢华品牌组合" },
            tier: { en: "Luxury", zh: "奢华" },
            role: { en: "Future pathway", zh: "未来发展路径" },
          },
        ],
      },
    ],
    cue: {
      en: "A powerful portfolio matters when it helps an associate keep growing through a real change in life—not only when a vacancy appears.",
      zh: "丰富的品牌组合真正产生价值，是当员工经历真实的人生变化时，职业发展仍然能够继续，而不只是多了一个空缺岗位。",
    },
  },
  {
    id: "return",
    number: "03",
    image: assetPath("/images/story-05-senior-leader.webp"),
    eyebrow: { en: "FORMER ASSOCIATE · HANGZHOU → SUZHOU", zh: "离职人才 · 杭州 → 苏州" },
    title: { en: "Return with more to bring.", zh: "带着新的成长，再次出发" },
    summary: {
      en: "A current F&B Director in Suzhou who once worked at Sheraton Grand Hangzhou Wetland Park Resort and Le Méridien Suzhou, Suzhou Bay.",
      zh: "目前在苏州担任餐饮总监，曾先后在杭州西溪喜来登度假大酒店与苏州湾艾美酒店工作。",
    },
    tension: {
      en: "“I have grown outside Marriott. Could returning open a different next chapter?”",
      zh: "“离开万豪之后，我有了新的成长。现在回来，能否开启不一样的下一章？”",
    },
    profile: [
      { label: { en: "Career stage", zh: "职业阶段" }, value: { en: "F&B Director", zh: "餐饮总监" } },
      { label: { en: "Current city", zh: "所在城市" }, value: { en: "Suzhou", zh: "苏州" } },
      { label: { en: "Marriott experience", zh: "万豪经历" }, value: { en: "Sheraton · Le Méridien", zh: "喜来登 · 艾美" } },
      { label: { en: "External experience", zh: "外部经历" }, value: { en: "Social dining", zh: "社会餐饮" } },
      { label: { en: "Next question", zh: "下一步思考" }, value: { en: "Return to Marriott?", zh: "是否回到万豪？" } },
    ],
    priorities: [
      { en: "A bigger leadership scope", zh: "更广阔的管理职责" },
      { en: "Culture and belonging", zh: "熟悉的文化与归属感" },
      { en: "A path beyond F&B", zh: "餐饮之外的发展可能" },
    ],
    sharedNodes: [
      {
        stage: { en: "BEGIN", zh: "开始" },
        title: { en: "Build the Marriott foundation", zh: "在万豪建立职业基础" },
        body: {
          en: "Two distinctive Premium brands create an early foundation in hotel dining, brand expression and team operations.",
          zh: "两个各具特色的高端品牌，帮助其建立酒店餐饮、品牌体验与团队运营的早期基础。",
        },
        city: { en: "Hangzhou → Suzhou", zh: "杭州 → 苏州" },
        brand: { en: "Sheraton → Le Méridien", zh: "喜来登 → 艾美" },
        tier: { en: "Premium", zh: "高端" },
        role: { en: "F&B journey", zh: "餐饮职业旅程" },
      },
      {
        stage: { en: "STEP OUT", zh: "走出去" },
        title: { en: "Learn from social dining", zh: "在社会餐饮中拓展视野" },
        body: {
          en: "Leaving Marriott opens a different view of concept creation, commercial pace, consumer trends and restaurant operations.",
          zh: "离开万豪进入社会餐饮，带来餐饮概念、商业节奏、消费趋势与独立餐厅运营的新视角。",
        },
        city: { en: "Yangtze River Delta", zh: "长三角" },
        brand: { en: "Outside Marriott", zh: "万豪之外" },
        tier: { en: "External experience", zh: "外部经验" },
        role: { en: "Social dining", zh: "社会餐饮" },
      },
      {
        stage: { en: "RECONNECT", zh: "重新连接" },
        title: { en: "Return with more to offer", zh: "带着新的经验，重新连接万豪" },
        body: {
          en: "Now an F&B Director, the question is no longer whether to return to the past—but what new future the combined experience can create.",
          zh: "如今已成为餐饮总监，问题不再是是否回到过去，而是内外部经验能够共同创造怎样的新未来。",
        },
        city: { en: "Suzhou", zh: "苏州" },
        brand: { en: "Marriott talent relationship", zh: "万豪人才关系" },
        tier: { en: "Alumni connection", zh: "离职人才连接" },
        role: { en: "F&B Director", zh: "餐饮总监" },
      },
    ],
    branches: [
      {
        id: "fb",
        label: { en: "Return through F&B leadership", zh: "以餐饮领导者身份回归" },
        description: {
          en: "Bring hotel and social-dining experience together in a larger or more complex Marriott environment.",
          zh: "把酒店与社会餐饮经验结合起来，进入规模更大或更复杂的万豪酒店环境。",
        },
        nodes: [
          {
            stage: { en: "RETURN", zh: "回归" },
            title: { en: "Bring the outside in", zh: "把外部经验带回万豪" },
            body: {
              en: "Apply stronger commercial instinct, concept thinking and consumer awareness to a new Marriott F&B leadership opportunity.",
              zh: "把更敏锐的商业意识、餐饮概念能力和消费者洞察，带到新的万豪餐饮管理机会中。",
            },
            city: { en: "Suzhou or Yangtze River Delta", zh: "苏州或长三角" },
            brand: { en: "Premium or Luxury brand", zh: "高端或奢华品牌" },
            tier: { en: "Illustrative opportunity", zh: "示意发展机会" },
            role: { en: "F&B Director", zh: "餐饮总监" },
          },
          {
            stage: { en: "BECOME", zh: "成长" },
            title: { en: "Shape the next dining chapter", zh: "开启餐饮事业的下一阶段" },
            body: {
              en: "Lead a broader portfolio of outlets, talent and commercial performance while developing the next generation.",
              zh: "管理更复杂的餐饮组合、人才与商业表现，同时培养下一代餐饮领导者。",
            },
            city: { en: "Greater China", zh: "大中华区" },
            brand: { en: "Marriott portfolio", zh: "万豪品牌组合" },
            tier: { en: "Portfolio leadership", zh: "组合型领导力" },
            role: { en: "Senior F&B leader", zh: "资深餐饮领导者" },
          },
        ],
      },
      {
        id: "operations",
        label: { en: "Move toward hotel operations", zh: "走向综合酒店运营" },
        description: {
          en: "Use F&B leadership as a platform for broader operational responsibility.",
          zh: "以餐饮管理为基础，逐步承担更广泛的酒店运营职责。",
        },
        nodes: [
          {
            stage: { en: "RETURN", zh: "回归" },
            title: { en: "Re-enter with a wider lens", zh: "以更完整的视角重新加入" },
            body: {
              en: "Return in a role that values commercial experience, people leadership and cross-department collaboration.",
              zh: "以能够发挥商业经验、人才领导力与跨部门协作能力的岗位重新加入万豪。",
            },
            city: { en: "Suzhou or nearby city", zh: "苏州或周边城市" },
            brand: { en: "Full-service brand", zh: "全服务品牌" },
            tier: { en: "Premium or Luxury", zh: "高端或奢华" },
            role: { en: "F&B / Operations leader", zh: "餐饮或运营管理者" },
          },
          {
            stage: { en: "BECOME", zh: "成长" },
            title: { en: "Grow beyond one discipline", zh: "从一个专业走向综合管理" },
            body: {
              en: "Develop toward Director of Operations, Hotel Manager or a future General Manager pathway.",
              zh: "逐步探索运营总监、酒店经理，乃至未来总经理的发展路径。",
            },
            city: { en: "Greater China", zh: "大中华区" },
            brand: { en: "Cross-brand pathway", zh: "跨品牌路径" },
            tier: { en: "Executive leadership", zh: "酒店高层管理" },
            role: { en: "Operations leadership", zh: "综合运营管理" },
          },
        ],
      },
      {
        id: "portfolio",
        label: { en: "Build portfolio influence", zh: "形成跨酒店的专业影响力" },
        description: {
          en: "Turn multi-brand and external experience into project, opening or regional contribution.",
          zh: "把多品牌与外部经验转化为项目、开业或区域层面的专业贡献。",
        },
        nodes: [
          {
            stage: { en: "RETURN", zh: "回归" },
            title: { en: "Connect brands and ideas", zh: "连接品牌经验与餐饮创新" },
            body: {
              en: "Use Sheraton, Le Méridien and social-dining perspectives to support concepts, openings or performance projects.",
              zh: "结合喜来登、艾美与社会餐饮视角，参与餐饮概念、酒店开业或经营提升项目。",
            },
            city: { en: "Yangtze River Delta", zh: "长三角" },
            brand: { en: "Multiple Marriott brands", zh: "多个万豪品牌" },
            tier: { en: "Cross-brand projects", zh: "跨品牌项目" },
            role: { en: "Project contributor", zh: "项目型专业人才" },
          },
          {
            stage: { en: "BECOME", zh: "成长" },
            title: { en: "Influence more than one hotel", zh: "让影响力超越一家酒店" },
            body: {
              en: "Build a future around opening support, portfolio capability or regional F&B leadership.",
              zh: "探索开业支持、品牌组合能力建设或区域餐饮领导力的发展方向。",
            },
            city: { en: "Greater China", zh: "大中华区" },
            brand: { en: "Marriott portfolio", zh: "万豪品牌组合" },
            tier: { en: "Regional influence", zh: "区域影响力" },
            role: { en: "Portfolio F&B leader", zh: "组合型餐饮领导者" },
          },
        ],
      },
    ],
    cue: {
      en: "The relationship should not end when someone leaves. External experience can make a returning associate more valuable—and open a genuinely new chapter.",
      zh: "人才关系不应随着员工离开而结束。外部经历也可能让曾经的员工带着新的能力与视角回来，开启下一段发展。",
    },
  },
];

const interfaceCopy = {
  en: {
    back: "Back to perspective",
    selectEyebrow: "AN INTERACTIVE PEOPLE BRAND PROTOTYPE",
    headlineStart: "A world of opportunities starts with",
    intro:
      "Start with who you are—not a vacancy. A few simple choices help reveal career possibilities across Marriott’s brands, roles and cities.",
    builderEyebrow: "CREATE YOUR POSSIBILITY PROFILE",
    builderTitle: "A few questions. More than one possible future.",
    builderIntro: "Choose what feels closest to you. This is a visual prototype, so there are no wrong answers.",
    questionStatus: "Where are you in your journey?",
    questionAwareness: "How well do you know Marriott?",
    questionExperience: "What experience do you bring?",
    questionInterest: "What gives you energy outside work?",
    customQuestion: "Anything else you would like us to know?",
    customPlaceholder: "Type a role, skill, ambition or life priority (demo only)",
    avatarTitle: "Your possibility profile",
    avatarHint: "Your choices are shaping the story in real time.",
    generate: "Discover my possibilities",
    chooseAnother: "Start again",
    generatingEyebrow: "CONNECTING THE POSSIBILITIES",
    generatingTitle: "Reading what could come next…",
    generatingSteps: ["Understanding your starting point", "Connecting interests with the portfolio", "Opening possible paths"],
    journeyEyebrow: "ILLUSTRATIVE CAREER JOURNEY",
    switchPath: "Explore another possible path",
    pathOverview: "Journey overview",
    selectNode: "Select a milestone to see the story",
    profile: "Profile",
    refineEyebrow: "MAKE THE PATH MORE YOURS",
    refineTitle: "Where would you like the journey to lead?",
    cityQuestion: "A city you would love to explore",
    mapHint: "Choose a city on the map. The route and examples below will respond to your selection.",
    customCityPlaceholder: "Another city in mind? Type it here (demo only)",
    brandQuestion: "Which Marriott brand would you like to experience?",
    fieldQuestion: "Which area of work interests you most?",
    goalQuestion: "A future you want to move toward",
    revealMatches: "Reveal matched opportunities",
    matchEyebrow: "PROTOTYPE MATCHES · NOT LIVE DATA",
    matchTitle: "A few directions worth exploring.",
    matchIntro: "In a connected experience, relevant hotel roles, established development programs and cross-brand opportunities could appear here—shaped by your choices.",
    presenterCue: "Conversation cue",
    disclaimer: "Visual prototype only. Roles and programs shown here are illustrative—not current vacancies, confirmed transfers or promotion promises.",
    restart: "Create another possibility profile",
    closing: "Be part of a world of opportunities.",
  },
  zh: {
    back: "返回主页面",
    selectEyebrow: "人才品牌互动视觉原型",
    headlineStart: "万千职业可能，从",
    intro: "职业旅程不必只从一个职位开始，也可以从你自己开始。通过几个简单选择，看看万豪旗下不同品牌、岗位与城市，可能为你打开怎样的发展空间。",
    builderEyebrow: "从你出发",
    builderTitle: "先认识你，再展开职业可能。",
    builderIntro: "选出最接近你现状和想法的答案。这只是一个体验原型，没有标准答案。",
    questionStatus: "现在的你，处于哪个职业阶段？",
    questionAwareness: "你对万豪了解多少？",
    questionExperience: "你有哪些相关经历？",
    questionInterest: "工作之外，你对什么最感兴趣？",
    customQuestion: "还有什么希望我们了解？",
    customPlaceholder: "可以填写感兴趣的岗位、擅长的能力、职业目标或生活考虑（仅作展示）",
    avatarTitle: "关于你",
    avatarHint: "你的每一个选择，都在帮助我们进一步了解你。",
    generate: "看看有哪些可能",
    chooseAnother: "重新开始",
    generatingEyebrow: "正在连接职业可能",
    generatingTitle: "正在为你梳理职业可能…",
    generatingSteps: ["了解你的现状与想法", "从品牌与岗位中寻找关联", "形成几条可供探索的路径"],
    journeyEyebrow: "为你生成的职业旅程示意",
    switchPath: "探索另一条可能路径",
    pathOverview: "旅程概览",
    selectNode: "点击一个节点，查看这一阶段的故事",
    profile: "关于你",
    refineEyebrow: "再多了解你一点",
    refineTitle: "你希望下一段职业旅程去向哪里？",
    cityQuestion: "你想去哪个城市发展？",
    mapHint: "在地图上选择一座城市，下面的路径与机会示意会随之变化。",
    customCityPlaceholder: "也可以填写其他感兴趣的城市（仅作展示）",
    brandQuestion: "你想体验哪个万豪品牌？",
    fieldQuestion: "你对哪个工作领域最感兴趣？",
    goalQuestion: "下一阶段，你更希望实现什么？",
    revealMatches: "查看进一步匹配",
    matchEyebrow: "演示匹配结果 · 非实时职位",
    matchTitle: "接下来，可以从这些方向继续探索。",
    matchIntro: "如果未来接入岗位与人才发展数据，这里可以根据你的选择，呈现相关酒店职位、已有的人才发展项目与跨品牌机会。",
    presenterCue: "演示说明",
    disclaimer: "本页面仅为视觉原型，所展示的岗位与项目均为示意，不代表当前职位空缺、确定的内部调动或晋升承诺。",
    restart: "重新体验",
    closing: "在万豪，成就职业的万千可能。",
  },
} as const;

const builderOptions = {
  status: [
    { en: "I am starting my career", zh: "即将毕业或刚开始工作" },
    { en: "I am exploring a career change", zh: "正在考虑转换职业方向" },
    { en: "I am growing with Marriott", zh: "目前在万豪工作" },
    { en: "I have worked with Marriott before", zh: "曾在万豪工作，正在考虑下一步" },
    { en: "I work in hospitality outside Marriott", zh: "目前在其他酒店或相关行业工作" },
  ],
  awareness: [
    { en: "I know the Marriott name", zh: "只知道万豪这个品牌" },
    { en: "I know a few hotel brands", zh: "知道万豪旗下的一些酒店品牌" },
    { en: "I know the portfolio well", zh: "对万豪的品牌组合比较熟悉" },
    { en: "I have stayed, worked or learned with Marriott", zh: "曾入住、工作或参加过万豪相关活动" },
  ],
  experience: [
    { en: "New to hospitality", zh: "暂时没有酒店行业经验" },
    { en: "Hotel operations", zh: "有酒店运营经验" },
    { en: "Food & beverage", zh: "有餐饮相关经验" },
    { en: "Commercial or customer experience", zh: "有商业或客户体验相关经验" },
    { en: "People, learning or another profession", zh: "来自人力资源、学习与发展或其他专业领域" },
  ],
  interest: [
    { en: "Travel & cultures", zh: "旅行和探索不同文化" },
    { en: "Food & new experiences", zh: "美食和新鲜体验" },
    { en: "People & leadership", zh: "与人合作、带领团队" },
    { en: "Design, lifestyle & creativity", zh: "设计、生活方式与创意" },
    { en: "Technology & problem-solving", zh: "科技与解决问题" },
    { en: "Community & wellbeing", zh: "社区参与与身心健康" },
  ],
  city: [
    { en: "Shenzhen", zh: "深圳" },
    { en: "Shanghai", zh: "上海" },
    { en: "Suzhou & Hangzhou", zh: "苏州与杭州" },
    { en: "Beijing", zh: "北京" },
    { en: "Chengdu", zh: "成都" },
    { en: "Sanya", zh: "三亚" },
    { en: "Hong Kong", zh: "香港" },
  ],
  goal: [
    { en: "Lead a team", zh: "开始带领团队" },
    { en: "Explore a new brand or city", zh: "体验新的品牌或城市" },
    { en: "Build deeper expertise", zh: "在专业领域继续深入" },
    { en: "Take on a broader hotel role", zh: "承担更广泛的酒店管理职责" },
    { en: "Return with new experience", zh: "带着新的经验回到万豪" },
  ],
  brand: [
    { en: "The St. Regis", zh: "瑞吉酒店及度假村" },
    { en: "JW Marriott", zh: "JW 万豪酒店" },
    { en: "W Hotels", zh: "W 酒店" },
    { en: "Marriott Hotels", zh: "万豪酒店" },
    { en: "Sheraton", zh: "喜来登酒店及度假村" },
    { en: "Le Méridien", zh: "艾美酒店" },
    { en: "Open to different brands", zh: "愿意了解不同品牌" },
  ],
  field: [
    { en: "Rooms", zh: "房务" },
    { en: "Food & Beverage", zh: "餐饮" },
    { en: "Front Office & Guest Experience", zh: "前厅与宾客体验" },
    { en: "Sales & Marketing", zh: "销售与市场" },
    { en: "Human Resources", zh: "人力资源" },
    { en: "Revenue Management", zh: "收益管理" },
    { en: "Open to possibilities", zh: "愿意探索不同领域" },
  ],
} satisfies Record<string, Localized[]>;

type MatchCard = {
  type: Localized;
  title: Localized;
  place: Localized;
  description: Localized;
};

const statusPersonaMap = [0, 0, 1, 2, 2];

const cityPoints = [
  { x: 72, y: 76 },
  { x: 82, y: 55 },
  { x: 75, y: 59 },
  { x: 69, y: 31 },
  { x: 49, y: 57 },
  { x: 61, y: 88 },
  { x: 74, y: 81 },
];

const cityRoutePath = (fromIndex: number, toIndex: number) => {
  const from = cityPoints[fromIndex];
  const to = cityPoints[toIndex];
  const startX = from.x * 10;
  const startY = from.y * 6.2;
  const endX = to.x * 10;
  const endY = to.y * 6.2;
  const distance = Math.abs(endX - startX) + Math.abs(endY - startY);
  const lift = Math.min(150, 42 + distance * 0.18);
  const controlX = (startX + endX) / 2;
  const controlY = Math.min(startY, endY) - lift;
  return `M ${startX} ${startY} Q ${controlX} ${controlY} ${endX} ${endY}`;
};

const cityHotels: Localized[] = [
  { en: "The St. Regis Shenzhen", zh: "深圳瑞吉酒店" },
  { en: "W Shanghai – The Bund", zh: "上海外滩 W 酒店" },
  { en: "Le Méridien Suzhou, Suzhou Bay", zh: "苏州湾艾美酒店" },
  { en: "JW Marriott Hotel Beijing", zh: "北京 JW 万豪酒店" },
  { en: "The St. Regis Chengdu", zh: "成都瑞吉酒店" },
  { en: "Sanya Marriott Yalong Bay Resort & Spa", zh: "三亚亚龙湾万豪度假酒店" },
  { en: "The St. Regis Hong Kong", zh: "香港瑞吉酒店" },
];

const fieldPrograms: Localized[] = [
  { en: "Rooms Leadership Certificate", zh: "房务领导力证书" },
  { en: "F&B Leadership Certificate", zh: "餐饮领导力证书" },
  { en: "Emerging Leaders Program (ELP)", zh: "新锐领导者计划（ELP）" },
  { en: "Marriott Development Academy (MDA)", zh: "万豪人才发展学院（MDA）" },
  { en: "Hotel Leadership Certificate", zh: "酒店领导力证书" },
  { en: "Marriott Development Academy (MDA)", zh: "万豪人才发展学院（MDA）" },
  { en: "Emerging Leaders Program (ELP)", zh: "新锐领导者计划（ELP）" },
];

const createMatches = (cityIndex: number, brandIndex: number, fieldIndex: number, customCity: string): MatchCard[] => [
  {
    type: { en: "ILLUSTRATIVE HOTEL OPPORTUNITY", zh: "示意酒店机会" },
    title: {
      en: `${builderOptions.field[fieldIndex].en} opportunity`,
      zh: `${builderOptions.field[fieldIndex].zh}相关岗位`,
    },
    place: customCity.trim() ? { en: customCity.trim(), zh: customCity.trim() } : cityHotels[cityIndex],
    description: {
      en: "An example of how city, brand and field preferences could connect to relevant hotel roles when live vacancy data is available.",
      zh: "示意未来接入实时职位数据后，如何根据城市、品牌与工作领域，呈现可能相关的酒店岗位。",
    },
  },
  {
    type: { en: "TALENT DEVELOPMENT PROGRAM", zh: "人才发展项目" },
    title: fieldPrograms[fieldIndex],
    place: { en: "Marriott learning & development", zh: "万豪学习与发展" },
    description: {
      en: "The program name is taken from the Marriott L+D Word Bank and shown only as an illustrative development connection.",
      zh: "项目名称取自万豪 L+D Word Bank，此处仅示意可能相关的发展资源，不代表参与资格或具体安排。",
    },
  },
  {
    type: { en: "BRAND & SERVICE LEARNING", zh: "品牌与服务学习" },
    title: { en: "Getting to Know Your Brand", zh: "了解您的品牌" },
    place: builderOptions.brand[brandIndex],
    description: {
      en: "A possible connection to Brand and Service Excellence (BASE), helping associates understand how a selected brand brings service to life.",
      zh: "示意连接品牌和卓越服务（BASE）相关学习，进一步了解所选品牌如何呈现独特的服务体验。",
    },
  },
];

type JourneyExperienceProps = {
  language: JourneyLanguage;
  onToggleLanguage: () => void;
  onClose: () => void;
};

export default function JourneyExperience({ language, onToggleLanguage, onClose }: JourneyExperienceProps) {
  const reduceMotion = useReducedMotion();
  const [view, setView] = useState<"builder" | "generating" | "journey">("builder");
  const [statusIndex, setStatusIndex] = useState(0);
  const [awarenessIndex, setAwarenessIndex] = useState(0);
  const [experienceIndex, setExperienceIndex] = useState(0);
  const [interestIndex, setInterestIndex] = useState(0);
  const [cityIndex, setCityIndex] = useState(0);
  const [goalIndex, setGoalIndex] = useState(0);
  const [brandIndex, setBrandIndex] = useState(0);
  const [fieldIndex, setFieldIndex] = useState(0);
  const [customAnswer, setCustomAnswer] = useState("");
  const [customCity, setCustomCity] = useState("");
  const [personaIndex, setPersonaIndex] = useState(0);
  const [branchIndex, setBranchIndex] = useState(0);
  const [activeNode, setActiveNode] = useState(0);
  const [generationStep, setGenerationStep] = useState(0);
  const [matchesVisible, setMatchesVisible] = useState(false);
  const text = interfaceCopy[language];
  const persona = personas[personaIndex];
  const previewPersona = personas[statusPersonaMap[statusIndex]];
  const branch = persona.branches[branchIndex];
  const nodes = useMemo(() => [...persona.sharedNodes, ...branch.nodes], [persona, branch]);
  const matches = useMemo(
    () => createMatches(cityIndex, brandIndex, fieldIndex, customCity),
    [cityIndex, brandIndex, fieldIndex, customCity],
  );

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [view]);

  useEffect(() => {
    if (view !== "generating") return;
    setGenerationStep(0);
    const stepOne = window.setTimeout(() => setGenerationStep(1), 720);
    const stepTwo = window.setTimeout(() => setGenerationStep(2), 1440);
    const finish = window.setTimeout(() => {
      setView("journey");
      setActiveNode(0);
    }, 2450);
    return () => {
      window.clearTimeout(stepOne);
      window.clearTimeout(stepTwo);
      window.clearTimeout(finish);
    };
  }, [view]);

  const chooseBranch = (index: number) => {
    setBranchIndex(index);
    setActiveNode(0);
    setMatchesVisible(false);
  };

  const back = () => {
    if (view === "builder") {
      onClose();
      return;
    }
    setView("builder");
  };

  const startGeneration = () => {
    const nextPersonaIndex = statusPersonaMap[statusIndex];
    setPersonaIndex(nextPersonaIndex);
    setBranchIndex(interestIndex % personas[nextPersonaIndex].branches.length);
    setActiveNode(0);
    setMatchesVisible(false);
    setView("generating");
  };

  const choiceGroup = (
    label: string,
    options: readonly Localized[],
    selected: number,
    setSelected: (index: number) => void,
  ) => (
    <fieldset className="journey-builder-question">
      <legend>{label}</legend>
      <div>
        {options.map((option, index) => (
          <button
            type="button"
            key={option.en}
            className={selected === index ? "is-active" : ""}
            aria-pressed={selected === index}
            onClick={() => setSelected(index)}
          >
            <i aria-hidden="true">{String(index + 1).padStart(2, "0")}</i>
            <span>{option[language]}</span>
          </button>
        ))}
      </div>
    </fieldset>
  );

  return (
    <main className={`journey-experience lang-${language}`}>
      <header className="journey-topbar">
        <button className="journey-brand" onClick={onClose} aria-label={text.back}>
          <img src={assetPath("/brand/be-tm-coral.png")} alt="Be" />
          <span aria-hidden="true" />
          <strong>Begin.<br />Belong.<br />Become.</strong>
        </button>
        <div className="journey-topbar-actions">
          <button className="journey-back" onClick={back}>
            <span aria-hidden="true">←</span>
            {view === "builder" ? text.back : text.chooseAnother}
          </button>
          <button className="journey-language" onClick={onToggleLanguage} aria-label="Switch language">
            <span className={language === "en" ? "is-active" : ""}>EN</span>
            <i aria-hidden="true" />
            <span className={language === "zh" ? "is-active" : ""}>中文</span>
          </button>
        </div>
      </header>

      {view === "builder" ? (
        <section className="journey-builder">
          <div className="journey-builder-hero">
            <p className="journey-kicker">{text.selectEyebrow}</p>
            <h1>
              {language === "en" ? (
                <>
                  <span className="journey-headline-line">A world of opportunities</span>
                  <span className="journey-headline-line journey-headline-final">
                    starts with
                    <span className="journey-headline-logo-wrap">
                      <img className="journey-headline-logo" src={assetPath("/brand/be-tm-coral.png")} alt="Be" />
                    </span>
                  </span>
                </>
              ) : (
                <>
                  <span className="journey-headline-line">万千职业可能，</span>
                  <span className="journey-headline-line journey-headline-final">
                    从
                    <span className="journey-headline-logo-wrap">
                      <img className="journey-headline-logo" src={assetPath("/brand/be-tm-coral.png")} alt="Be" />
                    </span>
                    <span>开始。</span>
                  </span>
                </>
              )}
            </h1>
            <p>{text.intro}</p>
          </div>

          <div className="journey-builder-stage">
            <div className="journey-builder-form">
              <div className="journey-builder-heading">
                <p className="journey-kicker">{text.builderEyebrow}</p>
                <h2>{text.builderTitle}</h2>
                <p>{text.builderIntro}</p>
              </div>
              {choiceGroup(text.questionStatus, builderOptions.status, statusIndex, setStatusIndex)}
              {choiceGroup(text.questionAwareness, builderOptions.awareness, awarenessIndex, setAwarenessIndex)}
              {choiceGroup(text.questionExperience, builderOptions.experience, experienceIndex, setExperienceIndex)}
              {choiceGroup(text.questionInterest, builderOptions.interest, interestIndex, setInterestIndex)}
              <label className="journey-custom-answer">
                <span>{text.customQuestion}</span>
                <textarea
                  value={customAnswer}
                  onChange={(event) => setCustomAnswer(event.target.value)}
                  placeholder={text.customPlaceholder}
                  rows={3}
                />
                <small>{language === "en" ? "OPTIONAL · DEMO INPUT" : "选填 · 展示输入"}</small>
              </label>
              <button className="journey-generate" onClick={startGeneration}>
                <span>{text.generate}</span>
                <i aria-hidden="true">→</i>
              </button>
            </div>

            <aside className="journey-avatar-preview" aria-live="polite">
              <div className="journey-avatar-image" key={previewPersona.id}>
                <img src={previewPersona.image} alt="" />
                <div aria-hidden="true" />
                <img className="journey-avatar-be" src={assetPath("/brand/be-tm-coral.png")} alt="" />
              </div>
              <div className="journey-avatar-copy">
                <small>{text.avatarTitle}</small>
                <h3>{previewPersona.title[language]}</h3>
                <p>{text.avatarHint}</p>
                <div className="journey-avatar-tags">
                  <span>{builderOptions.status[statusIndex][language]}</span>
                  <span>{builderOptions.awareness[awarenessIndex][language]}</span>
                  <span>{builderOptions.experience[experienceIndex][language]}</span>
                  <span>{builderOptions.interest[interestIndex][language]}</span>
                  {customAnswer.trim() ? <span>{customAnswer.trim()}</span> : null}
                </div>
              </div>
            </aside>
          </div>
        </section>
      ) : null}

      {view === "generating" ? (
        <section className="journey-generating">
          <img className="journey-generating-bg" src={persona.image} alt="" />
          <div className="journey-generating-overlay" aria-hidden="true" />
          <div className="journey-generating-content">
            <p className="journey-kicker">{text.generatingEyebrow}</p>
            <img className="journey-generating-be" src={assetPath("/brand/be-tm-coral.png")} alt="Be" />
            <h1>{text.generatingTitle}</h1>
            <div className="journey-generation-track" aria-hidden="true">
              <i style={{ transform: `scaleX(${(generationStep + 1) / 3})` }} />
            </div>
            <ol>
              {text.generatingSteps.map((step, index) => (
                <li key={step} className={generationStep >= index ? "is-active" : ""}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {step}
                </li>
              ))}
            </ol>
            <div className="journey-generating-tags">
              {[
                builderOptions.status[statusIndex],
                builderOptions.awareness[awarenessIndex],
                builderOptions.experience[experienceIndex],
                builderOptions.interest[interestIndex],
              ].map((item, index) => (
                <span key={item.en} style={{ animationDelay: `${index * 130}ms` }}>
                  {item[language]}
                </span>
              ))}
              {customAnswer.trim() ? <span style={{ animationDelay: "520ms" }}>{customAnswer.trim()}</span> : null}
            </div>
          </div>
        </section>
      ) : null}

      {view === "journey" ? (
        <section className="journey-result">
          <div className="journey-result-hero">
            <div className="journey-result-heading">
              <p className="journey-kicker">{text.journeyEyebrow}</p>
              <h1>{persona.title[language]}</h1>
              <p>{persona.summary[language]}</p>
            </div>
            <div className="journey-result-profile">
              <img src={persona.image} alt="" />
              <div>
                <small>{text.profile}</small>
                <strong>{builderOptions.status[statusIndex][language]}</strong>
                <span>{builderOptions.experience[experienceIndex][language]} · {builderOptions.interest[interestIndex][language]}</span>
              </div>
            </div>
          </div>

          <div className="journey-branch-wrap">
            <span>{text.switchPath}</span>
            <div className="journey-branch-tabs" role="tablist">
              {persona.branches.map((item, index) => (
                <button
                  key={item.id}
                  role="tab"
                  aria-selected={branchIndex === index}
                  className={branchIndex === index ? "is-active" : ""}
                  onClick={() => chooseBranch(index)}
                >
                  <i aria-hidden="true">{String(index + 1).padStart(2, "0")}</i>
                  <span>{item.label[language]}</span>
                </button>
              ))}
            </div>
            <p key={`${persona.id}-${branch.id}`}>{branch.description[language]}</p>
          </div>

          <div className="journey-map-section">
            <div className="journey-map-heading">
              <h2>{text.pathOverview}</h2>
              <span>{text.selectNode}</span>
            </div>
            <div className={`journey-map journey-map-${persona.id}`} key={`${persona.id}-${branch.id}`}>
              <div className="journey-map-line" aria-hidden="true"><i /></div>
              {nodes.map((node, index) => (
                <button
                  key={`${node.stage.en}-${index}`}
                  className={`journey-node ${activeNode === index ? "is-active" : ""} ${index === 3 && persona.id === "return" ? "is-return-node" : ""}`}
                  onClick={() => setActiveNode(index)}
                  style={{ animationDelay: `${index * 110}ms` }}
                >
                  <small>{node.stage[language]}</small>
                  <i aria-hidden="true"><span>{String(index + 1).padStart(2, "0")}</span></i>
                  <strong>{node.city[language]}</strong>
                  <span>{node.brand[language]}</span>
                </button>
              ))}
            </div>
            <article className="journey-node-detail" key={`${persona.id}-${branch.id}-${activeNode}`}>
              <div className="journey-node-detail-number">
                <span>{String(activeNode + 1).padStart(2, "0")}</span>
                <small>{nodes[activeNode].stage[language]}</small>
              </div>
              <div className="journey-node-detail-copy">
                <h3>{nodes[activeNode].title[language]}</h3>
                <p>{nodes[activeNode].body[language]}</p>
              </div>
              <dl>
                <div><dt>{language === "en" ? "Brand" : "品牌"}</dt><dd>{nodes[activeNode].brand[language]}</dd></div>
                <div><dt>{language === "en" ? "Tier" : "品牌定位"}</dt><dd>{nodes[activeNode].tier[language]}</dd></div>
                <div><dt>{language === "en" ? "City" : "城市"}</dt><dd>{nodes[activeNode].city[language]}</dd></div>
                <div><dt>{language === "en" ? "Role" : "角色"}</dt><dd>{nodes[activeNode].role[language]}</dd></div>
              </dl>
            </article>
          </div>

          <section className="journey-refine">
            <div className="journey-refine-heading">
              <p className="journey-kicker">{text.refineEyebrow}</p>
              <h2>{text.refineTitle}</h2>
            </div>

            <fieldset className="journey-city-picker">
              <legend>{text.cityQuestion}</legend>
              <p>{text.mapHint}</p>
              <div className="journey-china-map" aria-label={text.cityQuestion}>
                <div className="journey-china-shape" aria-hidden="true" />
                <motion.svg
                  className="journey-map-canvas"
                  viewBox="0 0 1000 620"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  initial={false}
                >
                  <defs>
                    <linearGradient id="journey-route-gradient" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0" stopColor="#ff9a6d" stopOpacity="0.16" />
                      <stop offset="0.48" stopColor="#ffb38f" stopOpacity="0.95" />
                      <stop offset="1" stopColor="#b2c4b5" stopOpacity="0.58" />
                    </linearGradient>
                    <filter id="journey-route-glow" x="-40%" y="-40%" width="180%" height="180%">
                      <feGaussianBlur stdDeviation="5" result="blur" />
                      <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
                    </filter>
                  </defs>
                  <motion.path
                    className="journey-map-contour"
                    d="M108 226 L193 134 L302 160 L394 103 L500 148 L610 133 L710 185 L859 213 L931 291 L871 343 L901 421 L807 474 L760 553 L651 565 L598 606 L520 548 L424 569 L359 489 L248 475 L214 386 L126 354 L167 288 Z"
                    initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: reduceMotion ? 0 : 1.8, ease: [0.22, 1, 0.36, 1] }}
                  />
                  {cityPoints.map((_, index) => index === cityIndex ? null : (
                    <motion.path
                      key={`${cityIndex}-${index}`}
                      className="journey-map-route"
                      d={cityRoutePath(cityIndex, index)}
                      pathLength="1"
                      initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: [0.18, 0.9, 0.5] }}
                      transition={{
                        pathLength: { duration: reduceMotion ? 0 : 1.15, delay: reduceMotion ? 0 : index * 0.08, ease: [0.22, 1, 0.36, 1] },
                        opacity: { duration: reduceMotion ? 0 : 2.8, repeat: reduceMotion ? 0 : Infinity, repeatType: "mirror", delay: index * 0.14 },
                      }}
                    />
                  ))}
                </motion.svg>
                <AnimatePresence mode="wait">
                  <motion.div
                    className="journey-map-selection"
                    key={`${language}-${cityIndex}`}
                    initial={reduceMotion ? false : { opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: reduceMotion ? 0 : 0.3 }}
                  >
                    <small>{language === "en" ? "SELECTED CITY" : "当前选择"}</small>
                    <strong>{builderOptions.city[cityIndex][language]}</strong>
                    <span>{language === "en" ? "Routes are redrawing around your choice" : "职业路径正围绕你的选择重新展开"}</span>
                  </motion.div>
                </AnimatePresence>
                {builderOptions.city.map((city, index) => (
                  <motion.button
                    type="button"
                    key={city.en}
                    className={cityIndex === index && !customCity.trim() ? "is-active" : ""}
                    aria-pressed={cityIndex === index && !customCity.trim()}
                    style={{ left: `${cityPoints[index].x}%`, top: `${cityPoints[index].y}%` }}
                    initial={reduceMotion ? false : { opacity: 0, scale: 0.72 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: reduceMotion ? 0 : 0.24 + index * 0.07, type: "spring", stiffness: 250, damping: 22 }}
                    whileHover={reduceMotion ? undefined : { scale: 1.08, y: -3 }}
                    whileTap={reduceMotion ? undefined : { scale: 0.96 }}
                    onClick={() => {
                      setCityIndex(index);
                      setCustomCity("");
                      setMatchesVisible(false);
                    }}
                  >
                    <i aria-hidden="true" />
                    <span>{city[language]}</span>
                  </motion.button>
                ))}
                <motion.div
                  className="journey-map-pulse"
                  aria-hidden="true"
                  key={`pulse-${cityIndex}`}
                  style={{ left: `${cityPoints[cityIndex].x}%`, top: `${cityPoints[cityIndex].y}%` }}
                  initial={reduceMotion ? false : { opacity: 0, scale: 0.35 }}
                  animate={reduceMotion ? { opacity: 0.35, scale: 1 } : { opacity: [0.1, 0.5, 0], scale: [0.4, 1.1, 1.45] }}
                  transition={{ duration: reduceMotion ? 0 : 2.8, repeat: reduceMotion ? 0 : Infinity, ease: "easeOut" }}
                />
              </div>
              <label className="journey-custom-city">
                <span>{language === "en" ? "Another city" : "其他城市"}</span>
                <input
                  type="text"
                  value={customCity}
                  onChange={(event) => {
                    setCustomCity(event.target.value);
                    setMatchesVisible(false);
                  }}
                  placeholder={text.customCityPlaceholder}
                />
              </label>
            </fieldset>

            <div className="journey-refine-controls journey-refine-details">
              {choiceGroup(text.brandQuestion, builderOptions.brand, brandIndex, (index) => {
                setBrandIndex(index);
                setMatchesVisible(false);
              })}
              {choiceGroup(text.fieldQuestion, builderOptions.field, fieldIndex, (index) => {
                setFieldIndex(index);
                setMatchesVisible(false);
              })}
              {choiceGroup(text.goalQuestion, builderOptions.goal, goalIndex, (index) => {
                setGoalIndex(index);
                setMatchesVisible(false);
              })}
            </div>
            <button
              className="journey-generate journey-reveal"
              onClick={() => {
                setBranchIndex(goalIndex % persona.branches.length);
                setActiveNode(0);
                setMatchesVisible(true);
              }}
            >
              <span>{text.revealMatches}</span>
              <i aria-hidden="true">↓</i>
            </button>
          </section>

          {matchesVisible ? (
            <section className="journey-matches" aria-live="polite">
              <div className="journey-matches-heading">
                <p className="journey-kicker">{text.matchEyebrow}</p>
                <h2>{text.matchTitle}</h2>
                <p>{text.matchIntro}</p>
                <div>
                  <span>{customCity.trim() || builderOptions.city[cityIndex][language]}</span>
                  <span>{builderOptions.brand[brandIndex][language]}</span>
                  <span>{builderOptions.field[fieldIndex][language]}</span>
                  <span>{builderOptions.goal[goalIndex][language]}</span>
                </div>
              </div>
              <div className="journey-match-grid">
                {matches.map((match, index) => (
                  <article key={match.title.en} style={{ animationDelay: `${index * 120}ms` }}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <small>{match.type[language]}</small>
                    <h3>{match.title[language]}</h3>
                    <strong>{match.place[language]}</strong>
                    <p>{match.description[language]}</p>
                    <i aria-hidden="true">↗</i>
                  </article>
                ))}
              </div>
            </section>
          ) : null}

          <aside className="journey-cue">
            <small>{text.presenterCue}</small>
            <p>{persona.cue[language]}</p>
          </aside>

          <div className="journey-disclaimer">{text.disclaimer}</div>

          <footer className="journey-result-footer">
            <div>
              <p>{text.closing}</p>
              <button onClick={() => setView("builder")}>{text.restart}<span aria-hidden="true">→</span></button>
            </div>
            <img src={assetPath("/brand/be-tm-coral.png")} alt="Be" />
          </footer>
        </section>
      ) : null}
    </main>
  );
}
