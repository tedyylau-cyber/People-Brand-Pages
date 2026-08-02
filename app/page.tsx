"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import JourneyExperience from "./journey-experience";

type Language = "en" | "zh";
type PillarKey = "begin" | "belong" | "become";

const assetPath = (path: string) => {
  const base = import.meta.env.BASE_URL || "/";
  return `${base.endsWith("/") ? base : `${base}/`}${path.replace(/^\/+/, "")}`;
};

const sectionIds = ["home", "meaning", "opportunities", "roadmap", "capabilities"];

const heroScenes = [
  {
    image: assetPath("/images/hero-begin-exterior.webp"),
    en: { stage: "Meet Marriott", label: "Begin.", note: "Find a career that fulfills your purpose." },
    zh: { stage: "遇见万豪", label: "加入。", note: "找到一份能实现你目标的职业。" },
  },
  {
    image: assetPath("/images/hero-luminous.webp"),
    en: { stage: "Work at Marriott", label: "Belong.", note: "Be part of something bigger than yourself." },
    zh: { stage: "在万豪工作", label: "归属。", note: "成为比自己更伟大的事业的一部分。" },
  },
  {
    image: assetPath("/images/hero-become-rooftop.webp"),
    en: { stage: "Grow with Marriott", label: "Become.", note: "Discover your own future." },
    zh: { stage: "与万豪共同成长", label: "成长。", note: "探索你自己的未来。" },
  },
] as const;

const pillarVisuals: Record<PillarKey, string> = {
  begin: assetPath("/images/pillar-begin-v2.webp"),
  belong: assetPath("/images/pillar-belong-v2.webp"),
  become: assetPath("/images/pillar-become-v2.webp"),
};

const opportunityVisuals = [
  assetPath("/images/opportunity-be-v2.webp"),
  assetPath("/images/opportunity-career-v2.webp"),
  assetPath("/images/opportunity-relationship-v2.webp"),
] as const;

const copy = {
  en: {
    nav: ["Perspective", "Opportunities", "First-year plan", "Self-assessment"],
    eyebrow: "GREATER CHINA · PEOPLE BRAND",
    heroLead: "Bring",
    heroAccent: "Be",
    heroTail: " to life—across every career journey.",
    heroBody:
      "People Brand turns Marriott’s EVP into a consistent, credible experience—from what talent first discovers and associates share to how people join, belong, grow and stay connected.",
    explore: "My perspective",
    presenter: "Designed for a focused conversation",
    notesButton: "Presenter notes",
    notesClose: "Hide notes",
    notesHeading: "Conversation guide",
    skipIntro: "Skip intro",
    soundOn: "Sound on",
    soundOff: "Sound off",
    meaningEyebrow: "01 · THE STRATEGIC CONNECTION",
    meaningTitle: "Connect the promise with what people experience.",
    meaningBody:
      "People Brand is not simply content or communication. It connects Marriott’s EVP, real associate voices, candidate and associate experience, and talent strategy—helping people choose Marriott, belong and grow here, while contributing to talent and business outcomes.",
    valueChainLabel: "FROM PROMISE TO VALUE",
    valueChain: ["EVP", "Associate voices", "Lived experience", "Talent & business outcomes"],
    pillars: {
      begin: {
        label: "Begin.",
        title: "Create a meaningful first connection.",
        body: "Use local talent insight to connect Marriott’s opportunities with what priority audiences value in their careers and lives.",
      },
      belong: {
        label: "Belong.",
        title: "Make belonging something people can feel—and share.",
        body: "Let real associate voices and experiences show how people are welcomed, respected and part of something bigger.",
      },
      become: {
        label: "Become.",
        title: "Show clear paths to become.",
        body: "Show how brands, roles, locations and development opportunities can open different paths for people to grow and discover their future.",
      },
    },
    opportunityEyebrow: "02 · INITIAL PROPOSALS",
    opportunityTitle: "Three opportunities to build on Be in Greater China.",
    opportunityIntro:
      "Content is a starting point. The greater opportunity is to connect Marriott’s strengths with what matters to talent—then use channels, data and experience improvement to turn attention into lasting value.",
    opportunityDetailLabel: "What this could involve",
    opportunities: [
      {
        number: "01",
        title: "Bring Be to life",
        text: "Local talent insight + real associate voices + career stories rooted in experience.",
        outcome: "Relevance & resonance",
        details: [
          "Start with priority talent groups and the moments that shape their decisions.",
          "Adapt global Be messages to local context while protecting the core promise.",
          "Create a repeatable story engine that helps hotels and associates contribute authentic, usable content.",
        ],
      },
      {
        number: "02",
        title: "Brand portfolio → Career possibilities",
        text: "Turn 30+ brands, diverse roles and destinations into career paths people can picture.",
        outcome: "Attraction & career mobility",
        details: [
          "Show how roles, brands, locations and capabilities connect across a career.",
          "Make career development and internal mobility easier to see and navigate.",
          "Use the framework across social channels, recruitment platforms, campaigns, events, hotels and internal communications.",
        ],
      },
      {
        number: "03",
        title: "Campaign → Relationship → Better experience",
        text: "Use content to connect, CRM and communities to sustain the relationship, and data to improve the candidate experience.",
        outcome: "Connection, conversion & improvement",
        details: [
          "Plan relevant touchpoints across the candidate and associate journeys.",
          "Connect early-career talent, people not yet ready to apply, previous candidates, alumni and internal talent.",
          "Use channel, CRM, feedback and conversion data to improve decisions and processes—not only report reach.",
        ],
      },
    ],
    roadmapEyebrow: "03 · FIRST-YEAR PLAN & DELIVERY",
    roadmapTitle: "Understand the priorities. Build the system. Prove and scale what works.",
    roadmapIntro:
      "A practical first year that moves from shared understanding to repeatable execution—across strategy, content, channels, candidate experience, measurement and team capability.",
    roadmapDetailLabel: "Hover to explore",
    phases: [
      {
        quarter: "Q1",
        title: "Understand & agree priorities",
        text: "Build a shared view of workforce priorities, priority talent and the current candidate journey.",
        details: ["Meet with TA, HRBP, business, hotel and partner teams to clarify talent priorities", "Review personas, journeys, channels, story sources, existing processes and assets", "Map cross-functional partners; agree governance, KPI baselines and ways of working"],
      },
      {
        quarter: "Q2",
        title: "Build foundations & activate",
        text: "Create the core frameworks and launch one priority recruitment marketing initiative.",
        details: ["Set local messaging and creative standards", "Build a story contribution mechanism, career stories, toolkits and clear channel roles", "Launch an always-on content plan and one priority campaign"],
      },
      {
        quarter: "Q3",
        title: "Strengthen relationships & influence",
        text: "Improve candidate engagement and strengthen Marriott’s voice in the talent market.",
        details: ["Test a talent community and CRM use case", "Use engagement and candidate feedback to improve one priority experience or process", "Strengthen associate sharing, partnerships, employer awards and market intelligence"],
      },
      {
        quarter: "Q4",
        title: "Optimize, scale & prepare Year 2",
        text: "Review results, expand what works and set up the next year.",
        details: ["Review brand, talent and hiring results, conversion and ROI", "Expand proven tools and help TA and hotel teams use them well", "Turn results into a clear resource case; review budget, vendors, capability and the Year 2 roadmap"],
      },
    ],
    capabilityEyebrow: "04 · A CANDID SELF-ASSESSMENT",
    capabilityTitle: "A clear view of my strengths—and where I need to keep learning.",
    capabilityBody:
      "I still have areas where I need to build depth, particularly in TA practice, CRM and employer brand measurement. At the same time, I can apply several strengths from day one: people insight, brand and creative judgment, experience and process design, analytical thinking, and cross-functional delivery. I would pair those strengths with a focused effort to learn the business, priority talent and candidate journey quickly.",
    strengthsTitle: "Transferable strengths",
    strengths: ["People insight", "Brand management & governance", "Strategic storytelling", "Experience & process design", "Cross-functional delivery"],
    growthTitle: "Priority learning areas",
    growth: ["Talent acquisition practice", "Talent CRM & community", "External talent market insight", "Employer brand measurement"],
    closing: "Begin your purpose. Belong to something bigger. Become the best version of you.",
  },
  zh: {
    nav: ["核心理解", "潜在机会", "首年计划", "自我审视"],
    eyebrow: "大中华区 · 人才品牌",
    heroLead: "让",
    heroAccent: "Be",
    heroTail: "，贯穿每一段职业旅程。",
    heroBody:
      "人才品牌让万豪的雇主价值主张贯穿完整的人才旅程——从最初认识万豪，到选择加入、在这里归属和成长，以及离开后保持联系。",
    explore: "我的思考",
    presenter: "为与 Clara 的一次聚焦对话而设计",
    notesButton: "演示讲稿",
    notesClose: "隐藏讲稿",
    notesHeading: "对话提示",
    skipIntro: "跳过开场",
    soundOn: "开启声音",
    soundOff: "关闭声音",
    meaningEyebrow: "01 · 战略连接点",
    meaningTitle: "让雇主价值主张成为真实体验。",
    meaningBody:
      "人才品牌不只是内容或传播。它连接万豪的雇主价值主张、员工真实声音、候选人与员工体验，以及人才战略——让人才愿意选择万豪、在这里归属和成长，并转化为人才与业务成果。",
    valueChainLabel: "从承诺到价值",
    valueChain: ["雇主价值主张", "员工真实声音", "亲身体验", "人才与业务成果"],
    pillars: {
      begin: {
        label: "Begin.",
        title: "让与万豪的第一次接触产生共鸣。",
        body: "从本地人才洞察出发，把万豪提供的机会与重点人才对职业和生活的期待连接起来。",
      },
      belong: {
        label: "Belong.",
        title: "让归属感可以被感受，也愿意被分享。",
        body: "通过真实的员工声音与经历，让人才看到人们如何被欢迎、被尊重，并成为更大事业的一部分。",
      },
      become: {
        label: "Become.",
        title: "让成就自我的路径清晰可见。",
        body: "呈现不同品牌、岗位、城市和发展机会，如何为人才打开成长与探索未来的不同路径。",
      },
    },
    opportunityEyebrow: "02 · 一些初步构想",
    opportunityTitle: "围绕 Be，我看到三个值得进一步探索的机会。",
    opportunityIntro:
      "内容只是起点。更大的机会，是把万豪已有的优势与人才真正关心的事情连接起来，再通过渠道、数据与体验优化，把关注转化为持续价值。",
    opportunityDetailLabel: "可以如何推进",
    opportunities: [
      {
        number: "01",
        title: "让 Be 在本地真实可感",
        text: "本地人才洞察 + 真实员工声音 + 源于亲身经历的职业故事。",
        outcome: "相关性与共鸣",
        details: [
          "从重点人才群体及影响他们选择的关键时刻出发。",
          "在保持 Be 核心承诺的前提下，让全球信息更贴近本地语境。",
          "建立可持续的故事共创机制，让酒店与员工提供真实、可用的内容。",
        ],
      },
      {
        number: "02",
        title: "品牌组合 → 职业发展机会",
        text: "把 30 多个品牌、丰富的岗位和目的地，转化为人才能够想象的职业发展路径。",
        outcome: "人才吸引与职业流动",
        details: [
          "清晰呈现岗位、品牌、城市与能力如何在一段职业旅程中相互连接。",
          "让职业发展与内部流动机会更清晰，也更容易找到。",
          "在社交媒体、招聘平台、招聘活动、酒店和内部沟通等渠道持续使用。",
        ],
      },
      {
        number: "03",
        title: "招聘活动 → 持续关系 → 体验优化",
        text: "用内容建立连接，以人才社区和 CRM 维系关系，再用数据改善候选人体验。",
        outcome: "连接、转化与优化",
        details: [
          "围绕候选人旅程与员工旅程，规划有意义的沟通触点。",
          "连接初入职场的人才、尚未准备申请的人、过往候选人、离职员工和内部人才。",
          "结合渠道、CRM、反馈与转化数据优化决策和流程，而不只汇报阅读量。",
        ],
      },
    ],
    roadmapEyebrow: "03 · 首年计划与实施",
    roadmapTitle: "先看清重点，再搭建体系；用结果验证，再逐步推广。",
    roadmapIntro: "第一年从形成共同理解开始，逐步建立可持续执行的工作体系，覆盖战略、内容、渠道、候选人体验、衡量机制与团队能力。",
    roadmapDetailLabel: "悬停查看具体安排",
    phases: [
      {
        quarter: "Q1",
        title: "理解现状，明确重点",
        text: "与相关团队形成对业务人才重点、重点人才群体和现有候选人旅程的共同理解。",
        details: ["与 TA、HRBP、业务、酒店及相关团队访谈，明确人才重点", "盘点人才画像、旅程、渠道、故事来源、现有流程与资产", "梳理跨部门伙伴，明确治理方式、KPI 基线和协作节奏"],
      },
      {
        quarter: "Q2",
        title: "搭建基础，启动实践",
        text: "建立核心框架，并围绕一个重点招聘需求启动招聘营销项目。",
        details: ["建立本地信息框架与创意标准", "建立故事共创机制、职业故事与工具包，并明确各渠道作用", "启动常态化内容计划和一个重点招聘项目"],
      },
      {
        quarter: "Q3",
        title: "深化关系，扩大影响",
        text: "提升候选人互动，并增强万豪在人才市场中的影响力。",
        details: ["测试一个人才社区与 CRM 应用场景", "结合互动与候选人反馈，优化一个重点体验或流程", "深化员工分享、外部合作、雇主奖项与人才市场洞察"],
      },
      {
        quarter: "Q4",
        title: "复盘优化，规划第二年",
        text: "复盘成效，推广有效实践，并完成下一年度规划。",
        details: ["复盘品牌、人才与招聘结果，以及转化和投资回报", "推广已验证的工具，支持 TA 与酒店团队有效使用", "用结果形成清晰的资源依据，并复盘预算、供应商、团队能力与第二年计划"],
      },
    ],
    capabilityEyebrow: "04 · 坦诚的自我审视",
    capabilityTitle: "看清自己的优势，也看清需要继续学习的地方。",
    capabilityBody:
      "坦率地说，我目前在人才招聘实践、CRM 和雇主品牌衡量方面仍有需要深入学习的地方。但我过去积累的几项能力可以直接带到这个岗位：理解人的洞察、品牌与创意判断、体验和流程设计、分析思维，以及推动不同团队共同交付。进入岗位后，我会快速理解业务、重点人才和候选人旅程，再把这些能力转化为实际成果。",
    strengthsTitle: "我具备的可迁移能力",
    strengths: ["人才洞察", "品牌管理与治理", "战略叙事", "体验与流程设计", "跨团队推进与落地"],
    growthTitle: "需要继续补足的领域",
    growth: ["人才招聘业务实践", "人才 CRM 与人才社区", "外部人才市场洞察", "雇主品牌衡量"],
    closing: "开始实现目标，归属于更大的事业，成就非凡自我。",
  },
} as const;

const speakerNotes = {
  en: {
    home: {
      time: "Opening · 45 sec",
      title: "Frame the conversation",
      paragraphs: [
        "Clara, rather than walk through a traditional interview deck, I wanted to use this experience to share one perspective: how People Brand can bring Be to life across every career journey in Greater China. It is not a finished answer; I hope it gives us a useful starting point for discussion.",
        "The starting idea is simple. Whether someone is discovering Marriott, considering a role, working and growing here, moving across brands, or staying connected after they leave, they should be able to understand what it can mean to begin, belong and become at Marriott.",
      ],
    },
    meaning: {
      time: "Perspective · 75 sec",
      title: "Define People Brand strategically",
      paragraphs: [
        "My understanding is that People Brand is not a communications layer added at the end. It connects Marriott’s EVP with what candidates and associates actually see, hear and experience. That connection should influence why people choose Marriott, why associates belong and grow, and how talent outcomes support the business.",
        "Be gives us a strong, intentionally simple global anchor through Begin, Belong and Become. The opportunity in Greater China is to keep Be untranslated and protect its core promise, while making its meaning locally relevant through associate voices, career stories and consistent experiences.",
      ],
    },
    opportunities: {
      time: "Strategic opportunities · 90 sec",
      title: "Explain three connected opportunities",
      paragraphs: [
        "I do not think the main opportunity is simply to produce more content. Content is the starting point; its value grows when real stories travel through the right channels, build relationships and generate insight that improves the experience.",
        "The three opportunities remain connected: bring Be to life through local insight and associate voices; turn Marriott’s brands, roles and locations into career possibilities people can picture; and extend one-off recruitment activity into longer-term talent relationships. The additional discipline is to connect content, channels, CRM and feedback data so that we improve decisions and candidate processes—not only report reach.",
      ],
    },
    roadmap: {
      time: "First-year plan · 90 sec",
      title: "Show how I would move from understanding to delivery",
      paragraphs: [
        "I would begin by understanding the business and the current experience rather than rushing to create. In Q1, I would work with TA, HR, business, hotel and cross-functional partners to clarify workforce priorities, priority talent, the candidate journey, existing processes, story sources and the measurement baseline.",
        "From there, I would build on what already works: the core messaging, a repeatable story contribution mechanism, toolkits and channel roles, then launch one priority recruitment marketing initiative. In the second half of the year, I would use engagement and candidate feedback to improve one priority experience or process, strengthen talent relationships and market influence, and turn results into a clear case for what to scale and resource next.",
      ],
    },
    capabilities: {
      time: "Optional appendix · 60 sec",
      title: "Offer a candid self-assessment",
      paragraphs: [
        "There are areas where I would still need to build depth, particularly in TA practice, CRM and employer brand measurement. I see those as focused learning priorities, not something to hide.",
        "At the same time, I can bring several relevant strengths from day one: people insight, brand and creative judgment, experience and process design, analytical thinking, and the ability to connect different teams around delivery. I would combine those strengths with a deliberate effort to learn the business, priority talent and candidate journey quickly, then build with TA and the wider talent ecosystem.",
      ],
    },
  },
  zh: {
    home: {
      time: "开场 · 约 45 秒",
      title: "先定义这次对话",
      paragraphs: [
        "Clara，这次我没有准备一份传统的面试汇报，而是想通过这个页面分享一个思考：人才品牌可以如何让 Be 贯穿大中华区的每一段职业旅程。这还不是一个完整答案，我希望它能成为我们进一步讨论的起点。",
        "这个思考的出发点很简单。无论一个人正在认识万豪、考虑加入、在这里工作和成长、跨品牌发展，还是离开后仍与万豪保持联系，都应该能够理解在万豪“开始、归属、成为”意味着什么。",
      ],
    },
    meaning: {
      time: "核心理解 · 约 75 秒",
      title: "从战略连接定义人才品牌",
      paragraphs: [
        "我理解的人才品牌，并不是在最后加上一层传播包装，而是把万豪的雇主价值主张，与候选人和员工实际看到、听到和感受到的体验连接起来。它需要影响人才为什么选择万豪、员工为什么愿意归属和成长，以及人才成果如何支持业务。",
        "Be 通过 Begin、Belong 和 Become 提供了一个刻意保持简洁的全球锚点。大中华区的机会，是保留 Be、不翻译其品牌名称并守住核心承诺，同时通过员工声音、职业故事与一致的体验，让它在本地语境中更有意义。",
      ],
    },
    opportunities: {
      time: "战略机会 · 约 90 秒",
      title: "讲清三个相互连接的机会",
      paragraphs: [
        "我认为最主要的机会不只是创造更多内容。内容只是起点；真实故事进入合适的渠道、建立持续关系，并产生可用于优化体验的洞察之后，才会形成更大价值。",
        "三个机会仍然相互连接：通过本地洞察和员工声音让 Be 真实可感；把品牌、岗位与城市转化为人才能够想象的职业发展机会；让一次性的招聘活动延伸为持续的人才关系。需要补强的是，把内容、渠道、CRM 和反馈数据连接起来，用于改善决策与候选人流程，而不只是汇报阅读量。",
      ],
    },
    roadmap: {
      time: "首年计划 · 约 90 秒",
      title: "说明如何从理解现状走向实际交付",
      paragraphs: [
        "我会先理解业务和现有体验，而不是急着创造内容。第一季度，我会与 TA、HR、业务、酒店及跨部门伙伴共同明确业务人才重点、重点人才群体、候选人旅程、现有流程、故事来源和衡量基线。",
        "在此基础上，先承接已经有效的做法，再建立核心信息框架、可持续的故事共创机制、工具包与渠道分工，并围绕一个重点招聘需求启动项目。下半年结合互动与候选人反馈，改善一个重点体验或流程，深化人才关系与外部影响，并用结果说明下一步应该推广什么、投入什么。",
      ],
    },
    capabilities: {
      time: "备用页 · 约 60 秒",
      title: "坦诚说明自己的优势与学习重点",
      paragraphs: [
        "坦率地说，我目前在人才招聘实践、CRM 和雇主品牌衡量方面仍有需要深入学习的地方。我会把它们作为清晰的学习重点，而不是回避这些差距。",
        "与此同时，我有几项能够立即迁移到这个岗位的能力：理解人的洞察、品牌与创意判断、体验和流程设计、分析思维，以及连接不同团队共同交付。进入岗位后，我会一边快速理解业务、重点人才和候选人旅程，一边与 TA 和更广泛的人才团队共同推进实际工作。",
      ],
    },
  },
} as const;

export default function Home() {
  const [language, setLanguage] = useState<Language>("en");
  const [pillar, setPillar] = useState<PillarKey>("begin");
  const [activeSection, setActiveSection] = useState("home");
  const [heroScene, setHeroScene] = useState(0);
  const [showSpeakerNotes, setShowSpeakerNotes] = useState(false);
  const [showIntro, setShowIntro] = useState(true);
  const [introMuted, setIntroMuted] = useState(true);
  const [introProgress, setIntroProgress] = useState(0);
  const [introExiting, setIntroExiting] = useState(false);
  const [activePhase, setActivePhase] = useState<number | null>(null);
  const [showJourneyExperience, setShowJourneyExperience] = useState(false);
  const introVideoRef = useRef<HTMLVideoElement>(null);
  const text = useMemo(() => copy[language], [language]);
  const activeNote = speakerNotes[language][activeSection as keyof typeof speakerNotes.en];

  useEffect(() => {
    document.documentElement.lang = language === "en" ? "en" : "zh-CN";
  }, [language]);

  useEffect(() => {
    const syncJourneyView = () => {
      const isJourney = window.location.hash === "#career-journey";
      setShowJourneyExperience(isJourney);
      if (isJourney) setShowIntro(false);
    };
    syncJourneyView();
    window.addEventListener("hashchange", syncJourneyView);
    window.addEventListener("popstate", syncJourneyView);
    return () => {
      window.removeEventListener("hashchange", syncJourneyView);
      window.removeEventListener("popstate", syncJourneyView);
    };
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShowIntro(false);
      return;
    }
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setHeroScene((current) => (current + 1) % heroScenes.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.16, rootMargin: "0px 0px -8%" },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { threshold: [0.35, 0.55, 0.75] },
    );
    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  const goTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const toggleLanguage = () => {
    const sectionToKeep = activeSection;
    setLanguage((current) => (current === "en" ? "zh" : "en"));
    window.requestAnimationFrame(() => {
      document.getElementById(sectionToKeep)?.scrollIntoView({ behavior: "auto", block: "start" });
    });
  };

  const toggleSpeakerNotes = () => {
    const scrollPosition = window.scrollY;
    setShowSpeakerNotes((current) => !current);
    window.requestAnimationFrame(() => window.scrollTo(0, scrollPosition));
  };

  const finishIntro = () => {
    if (introExiting) return;
    setIntroExiting(true);
    window.setTimeout(() => setShowIntro(false), 720);
  };

  const toggleIntroSound = () => {
    const nextMuted = !introMuted;
    setIntroMuted(nextMuted);
    if (introVideoRef.current) {
      introVideoRef.current.muted = nextMuted;
      void introVideoRef.current.play();
    }
  };

  const openJourneyExperience = () => {
    window.history.pushState({ careerJourney: true }, "", "#career-journey");
    setShowSpeakerNotes(false);
    setShowJourneyExperience(true);
  };

  const closeJourneyExperience = () => {
    window.history.replaceState({}, "", `${window.location.pathname}${window.location.search}`);
    setShowJourneyExperience(false);
    window.requestAnimationFrame(() => {
      document.getElementById("opportunities")?.scrollIntoView({ behavior: "auto", block: "start" });
    });
  };

  if (showJourneyExperience) {
    return (
      <JourneyExperience
        language={language}
        onToggleLanguage={() => setLanguage((current) => (current === "en" ? "zh" : "en"))}
        onClose={closeJourneyExperience}
      />
    );
  }

  return (
    <main className={`site-shell lang-${language} ${showIntro ? "intro-running" : "intro-complete"}`}>
      {showIntro ? (
        <div className={`be-intro be-intro-video ${introExiting ? "is-exiting" : ""}`} aria-label={language === "en" ? "Be opening film" : "Be 开场影片"}>
          <video
            ref={introVideoRef}
            autoPlay
            muted={introMuted}
            playsInline
            preload="auto"
            poster={assetPath("/brand/be-opening-film-poster.jpg")}
            onEnded={finishIntro}
            onError={finishIntro}
            onTimeUpdate={(event) => {
              const video = event.currentTarget;
              setIntroProgress(video.duration ? video.currentTime / video.duration : 0);
            }}
          >
            <source
              src={assetPath("/brand/be-opening-film-optimized.webm")}
              type='video/webm; codecs="av01.0.05M.08, opus"'
            />
            <source src={assetPath("/brand/be-opening-film-optimized.mp4")} type="video/mp4" />
          </video>
          <div className="be-intro-video-shade" aria-hidden="true" />
          <div className="be-intro-video-controls">
            <button onClick={toggleIntroSound}>{introMuted ? text.soundOn : text.soundOff}</button>
            <button onClick={finishIntro}>{text.skipIntro}</button>
          </div>
          <div className="be-intro-video-progress" aria-hidden="true">
            <i style={{ transform: `scaleX(${introProgress})` }} />
          </div>
        </div>
      ) : null}
      <header className="topbar">
        <button className="brand-lockup" onClick={() => goTo("home")} aria-label="Back to opening">
          <img src={assetPath("/brand/be-tm-coral.png")} alt="Be" />
          <span aria-hidden="true" className="brand-divider" />
          <span>Begin.<br />Belong.<br />Become.</span>
        </button>
        <nav aria-label="Presentation sections">
          {sectionIds.slice(1).map((id, index) => (
            <button key={id} onClick={() => goTo(id)} className={activeSection === id ? "is-active" : ""}>
              {text.nav[index]}
            </button>
          ))}
        </nav>
        <div className="topbar-actions">
          <button
            className={`notes-toggle ${showSpeakerNotes ? "is-active" : ""}`}
            onClick={toggleSpeakerNotes}
            aria-expanded={showSpeakerNotes}
            aria-controls="speaker-notes"
          >
            {text.notesButton}
          </button>
          <button
            className="language-toggle"
            onClick={toggleLanguage}
            aria-label={language === "en" ? "切换至中文" : "Switch to English"}
          >
            <span className={language === "en" ? "active" : ""}>EN</span>
            <i />
            <span className={language === "zh" ? "active" : ""}>中文</span>
          </button>
        </div>
      </header>

      <aside className="section-rail" aria-label="Presentation progress">
        {sectionIds.map((id, index) => (
          <button
            key={id}
            onClick={() => goTo(id)}
            className={activeSection === id ? "is-active" : ""}
            aria-label={`Go to section ${index + 1}`}
          >
            <span>{String(index + 1).padStart(2, "0")}</span>
          </button>
        ))}
      </aside>

      {showSpeakerNotes && activeNote ? (
        <aside className="speaker-notes" id="speaker-notes" aria-label={text.notesHeading}>
          <div className="speaker-notes-topline">
            <span>{text.notesHeading}</span>
            <span>{activeNote.time}</span>
          </div>
          <h2>{activeNote.title}</h2>
          <div className="speaker-script">
            {activeNote.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <button onClick={toggleSpeakerNotes}>{text.notesClose}</button>
        </aside>
      ) : null}

      <section className="hero snap-section" id="home">
        <div className="hero-visual" aria-hidden="true">
          {heroScenes.map((scene, index) => (
            <div
              className={`hero-image ${heroScene === index ? "is-active" : ""}`}
              key={scene.image}
              style={{ backgroundImage: `url("${scene.image}")` }}
            />
          ))}
        </div>
        <div className="hero-be-watermark" aria-hidden="true">
          <img src={assetPath("/brand/be-tm-coral.png")} alt="" />
        </div>
        <div className="hero-content">
          <p className="eyebrow">{text.eyebrow}</p>
          <h1>
            <span className="hero-title-lockup hero-title-first-line">
              {text.heroLead}{" "}
              <img className="hero-title-logo" src={assetPath("/brand/be-tm-coral.png")} alt={text.heroAccent} />
              {language === "zh" ? "，" : text.heroTail}
            </span>
            {language === "zh" ? <span className="hero-title-second-line">贯穿每一段职业旅程。</span> : null}
          </h1>
          <p className="hero-body">{text.heroBody}</p>
          <button className="explore-button" onClick={() => goTo("meaning")}>
            <span>{text.explore}</span>
            <i aria-hidden="true">↓</i>
          </button>
        </div>
        <div className="hero-story" aria-live="polite">
          <div className="hero-story-copy" key={`${language}-${heroScene}`}>
            <small>
              {String(heroScene + 1).padStart(2, "0")} / {String(heroScenes.length).padStart(2, "0")} · {heroScenes[heroScene][language].stage}
            </small>
            <strong>{heroScenes[heroScene][language].label}</strong>
            <span>{heroScenes[heroScene][language].note}</span>
          </div>
          <div className="hero-story-controls" aria-label="Career journey scenes">
            {heroScenes.map((scene, index) => (
              <button
                key={scene.image}
                className={heroScene === index ? "is-active" : ""}
                onClick={() => setHeroScene(index)}
                aria-label={`Show ${scene[language].label}`}
              >
                <i />
              </button>
            ))}
          </div>
        </div>
        <p className="presenter-note">{text.presenter}</p>
      </section>

      <section className="meaning snap-section" id="meaning">
        <div className="section-heading" data-reveal>
          <p className="eyebrow">{text.meaningEyebrow}</p>
          <h2>{text.meaningTitle}</h2>
          <p>{text.meaningBody}</p>
          <div className="value-chain" aria-label={text.valueChainLabel}>
            <span>{text.valueChainLabel}</span>
            <ol>
              {text.valueChain.map((item) => <li key={item}>{item}</li>)}
            </ol>
          </div>
        </div>
        <div className="pillar-experience" data-reveal>
          <div className="pillar-tabs" role="tablist" aria-label="Be pillars">
            {(Object.keys(text.pillars) as PillarKey[]).map((key) => (
              <button
                key={key}
                role="tab"
                aria-selected={pillar === key}
                className={pillar === key ? "is-active" : ""}
                onClick={() => setPillar(key)}
              >
                <span>{text.pillars[key].label}</span>
                <i aria-hidden="true" />
              </button>
            ))}
          </div>
          <div className="pillar-detail" role="tabpanel" key={`${language}-${pillar}`}>
            <div className="pillar-copy">
              <span className="pillar-number">
                {String((["begin", "belong", "become"] as PillarKey[]).indexOf(pillar) + 1).padStart(2, "0")}
              </span>
              <h3>{text.pillars[pillar].title}</h3>
              <p>{text.pillars[pillar].body}</p>
            </div>
            <div
              className="pillar-visual"
              style={{ backgroundImage: `url("${pillarVisuals[pillar]}")` }}
              aria-hidden="true"
            />
            <div className="detail-orbit" aria-hidden="true" />
          </div>
        </div>
      </section>

      <section className="opportunities snap-section" id="opportunities">
        <div className="opportunity-intro" data-reveal>
          <p className="eyebrow">{text.opportunityEyebrow}</p>
          <h2>{text.opportunityTitle}</h2>
          <p>{text.opportunityIntro}</p>
        </div>
        <div className="opportunity-grid">
          {text.opportunities.map((item, index) => (
            <article
              className="opportunity-card"
              key={item.number}
              data-reveal
              tabIndex={0}
              style={{ transitionDelay: `${index * 90}ms` }}
            >
              <div
                className="opportunity-card-image"
                style={{ backgroundImage: `url("${opportunityVisuals[index]}")` }}
                aria-hidden="true"
              >
                <div className="card-top">
                  <span>{item.number}</span>
                  <i aria-hidden="true">↗</i>
                </div>
              </div>
              <div className="opportunity-card-copy">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <strong>{item.outcome}</strong>
              </div>
              <div className="opportunity-card-detail">
                <small>{text.opportunityDetailLabel}</small>
                <h3>{item.title}</h3>
                <ul>{item.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
                <strong>{item.outcome}</strong>
                {index === 1 ? (
                  <button className="opportunity-prototype-link" onClick={openJourneyExperience}>
                    <span>{language === "en" ? "Experience the prototype" : "进入职业旅程原型"}</span>
                    <i aria-hidden="true">→</i>
                  </button>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="roadmap snap-section" id="roadmap">
        <div className="roadmap-intro" data-reveal>
          <p className="eyebrow">{text.roadmapEyebrow}</p>
          <h2>{text.roadmapTitle}</h2>
          <p>{text.roadmapIntro}</p>
        </div>
        <p className="roadmap-interaction-hint">{text.roadmapDetailLabel}</p>
        <div
          className={`roadmap-track ${activePhase === null ? "" : `is-detail-active active-phase-${activePhase}`}`}
          onMouseLeave={() => setActivePhase(null)}
        >
          {text.phases.map((phase, index) => (
            <article
              key={phase.quarter}
              className="phase-card"
              data-reveal
              tabIndex={0}
              style={{ transitionDelay: `${index * 90}ms` }}
              onMouseEnter={() => setActivePhase(index)}
              onFocus={() => setActivePhase(index)}
              onBlur={() => setActivePhase(null)}
            >
              <div className="phase-marker">
                <span>{phase.quarter}</span>
                <i aria-hidden="true" />
              </div>
              <div className="phase-overview">
                <small>{String(index + 1).padStart(2, "0")}</small>
                <h3>{phase.title}</h3>
                <p>{phase.text}</p>
              </div>
            </article>
          ))}
          {activePhase !== null ? (
            <aside className="roadmap-detail-panel" key={`${language}-${activePhase}`} aria-live="polite">
              <div className="roadmap-detail-meta">
                <span>{text.phases[activePhase].quarter}</span>
                <span>{String(activePhase + 1).padStart(2, "0")} / 04</span>
              </div>
              <h3>{text.phases[activePhase].title}</h3>
              <p>{text.phases[activePhase].text}</p>
              <ul>{text.phases[activePhase].details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
            </aside>
          ) : null}
        </div>
      </section>

      <section className="capabilities snap-section" id="capabilities">
        <div className="capability-statement" data-reveal>
          <p className="eyebrow">{text.capabilityEyebrow}</p>
          <h2>{text.capabilityTitle}</h2>
          <p>{text.capabilityBody}</p>
        </div>
        <div className="capability-lists" data-reveal>
          <div>
            <h3>{text.strengthsTitle}</h3>
            <ul>{text.strengths.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
          <div>
            <h3>{text.growthTitle}</h3>
            <ul>{text.growth.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
        </div>
        <footer className="closing">
          <p className="closing-statement">{text.closing}</p>
          <div className="closing-brand-lockup" aria-label="Be — Begin, Belong, Become">
            <img src={assetPath("/brand/be-tm-coral.png")} alt="Be" />
            <span aria-hidden="true" className="closing-brand-divider" />
            <span>Begin.<br />Belong.<br />Become.</span>
          </div>
        </footer>
      </section>
    </main>
  );
}
