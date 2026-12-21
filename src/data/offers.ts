/**
 * Offers (Website Update Handoff v2.4, 2026-12-21, §2–§3). Exact names; do not rename.
 * One flagship (Business Transformation & AI Solutions, ISO 9001 Aligned) made of three paid offerings that clients
 * buy alone or combined: Business Process Improvement, the AI LEAP Program and the AI LEAP Academy. Plus free ways in.
 * "Manual → AI" is messaging only, never a program name. Guardrails (§9): the only public price is the Academy's,
 * and it lives in src/content/data/academy-facts.json. No promised results, fix-first in all copy, no ISO jargon.
 */

export const SEMINAR_URL = '/beyond-chatgpt';
export const CHECKUP_URL = '/diagnostic';

// Handoff v2.4 §8: exact CTA labels.
export const CTA_M2A = {
  long: 'Book a free Beyond ChatGPT seminar',
  short: 'Book Beyond ChatGPT',
  checkup: 'Free 30-min check-up',
  aiCheck: 'Take the 2-minute AI check',
  academy: 'Ask about seats for your team',
} as const;

// Handoff v2.4 §2: the paragraph everything comes from. POSITIONING is its one-line form (footer, meta).
export const POSITIONING =
  'PromdiPreneur helps cooperatives and corporations fix how work runs, put AI to work safely, and build employees who can use it well.';
export const POSITIONING_LONG =
  'PromdiPreneur helps cooperatives and corporations do three things: fix how work runs, put AI to work safely, and build employees who can use it well. Each is a separate program. Choose one, or combine them as you grow. We start the right way: fix it first, then AI.';
export const FLAGSHIP = 'Business Transformation & AI Solutions, ISO 9001 Aligned';
export const ACADEMY_URL = '/ai-leap-academy';
export const ACADEMY_INQUIRE = '/ai-leap-academy#inquire';
export const BPI_URL = '/business-process-improvement';
export const LEAP_URL = '/ai-leap';
export const AI_CHECK_URL = '/ai-check';
// ™ claims the mark (no registration needed). Use ® only after the IPOPHL registration is granted.
export const CORE_LINE = 'Fix it first. Then AI.™';
export const ISO_FOUNDATION = 'Built on ISO 9001 · the world’s standard for quality';
export const AUDITOR_LINE =
  'Readiness is reviewed by a licensed ISO 9001 Lead Auditor. An independent certification body decides certification.';

export interface JourneyCard {
  label: string;
  title: string;
  line: string;
}
export interface JourneyStep {
  key: string;
  title: string;
  line: string;
  /** Manual → AI: what the client gets. AI LEAP: what we deliver. */
  get: string;
  /** AI LEAP only. */
  result?: string;
}

// ---------- How the three fit (§3.5): messaging only ----------
export const M2A_START: JourneyCard = { label: 'Today', title: 'Manual work', line: '' };
export const M2A_RESULT: JourneyCard = { label: 'Result', title: 'AI-powered organization', line: '' };
export const FIT_STEPS: JourneyStep[] = [
  { key: '1', title: 'Fix the work', line: 'Business Process Improvement', get: '' },
  { key: '2', title: 'Put AI to work', line: 'AI LEAP Program', get: '' },
  { key: '3', title: 'Build your people', line: 'AI LEAP Academy', get: '' },
];
export const FIT_BAR = 'Start with any one. Combine them as you grow. There’s no fixed order.';
export const FIT_TABLE = [
  {
    quote: 'Every branch does it differently. Reports are late. Only a few people know how things work.',
    start: 'Business Process Improvement',
    href: BPI_URL,
  },
  {
    quote: 'Our processes are solid. We want AI doing real work in them, safely.',
    start: 'AI LEAP Program',
    href: LEAP_URL,
  },
  {
    quote: 'Our people already use AI, but nobody trained them to do it well or safely.',
    start: 'AI LEAP Academy',
    href: ACADEMY_URL,
  },
  {
    quote: 'Our board wants to understand AI before we decide anything.',
    start: 'Beyond ChatGPT (free)',
    href: SEMINAR_URL,
  },
];

// ---------- Free ways in (§3.1). None of these is a gate. ----------
export const FREE_WAYS = [
  {
    title: 'Beyond ChatGPT',
    forWho: 'Boards, CEOs, executives and department heads',
    line: 'A complimentary 60–90 minute executive AI seminar, on-site or online, for qualified organizations. Incidental expenses are covered by the host.',
    cta: CTA_M2A.long,
    href: SEMINAR_URL,
    event: 'cta_beyond_chatgpt_click',
    icon: 'tabler:presentation',
  },
  {
    title: '30-minute check-up',
    forWho: 'Owners and general managers',
    line: 'A one-on-one online call with Allan. Leave with one clear first step.',
    cta: CTA_M2A.checkup,
    href: CHECKUP_URL,
    event: 'checkup_click',
    icon: 'tabler:calendar-event',
  },
  {
    title: '2-minute AI check',
    forWho: 'Anyone, online',
    line: '8 questions and an instant score out of 16. Educational only, not an audit.',
    cta: CTA_M2A.aiCheck,
    href: AI_CHECK_URL,
    event: 'ai_check_start',
    icon: 'tabler:checklist',
  },
];

// ---------- Offering 1: Business Process Improvement (§3.2) ----------
export const BPI_START: JourneyCard = {
  label: 'Today',
  title: 'Inconsistent',
  line: 'Every branch and person does it differently.',
};
export const BPI_RESULT: JourneyCard = {
  label: 'Result',
  title: 'Clear, consistent, controlled',
  line: 'Work runs well, even when key people step away.',
};
export const BPI_BAR = 'ISO 9001 aligned · certification optional';
export const BPI_STEPS: JourneyStep[] = [
  {
    key: '1',
    title: 'Diagnose',
    line: 'See how the work really runs.',
    get: 'A map of the actual process, owners, data and risks, plus your starting numbers. Management approves the findings.',
  },
  {
    key: '2',
    title: 'Standardize',
    line: 'Make the work simple and the same everywhere.',
    get: 'Simplified processes, SOPs your people follow, clear owners, controls and test cases.',
  },
  {
    key: '3',
    title: 'Blueprint',
    line: 'Decide what to improve next, and what it will take.',
    get: 'A ranked roadmap: proposed systems and alternatives, impact, cost, timeline and safeguards.',
  },
];
export const BPI_OPTIONAL: JourneyStep = {
  key: '+',
  title: 'ISO 9001 readiness',
  line: 'Optional. Get ready for certification, if you want it.',
  get: 'Readiness work reviewed by a licensed ISO 9001 Lead Auditor. An independent certification body decides certification.',
};
export const OUTCOMES = [
  { title: 'Clarity', line: 'The process is written down.', icon: 'tabler:file-text' },
  { title: 'Consistency', line: 'It is done the same way every time.', icon: 'tabler:repeat' },
  { title: 'Controls', line: 'Records and accountability.', icon: 'tabler:shield-check' },
  { title: 'Capability', line: 'A trained team.', icon: 'tabler:users' },
  {
    title: 'Readiness',
    line: 'Evidence ready for review. Readiness is not certification.',
    icon: 'tabler:clipboard-check',
  },
];
export const STAY_WITH_YOU = [
  { title: 'Train your team', line: 'Hands-on AI and system training.', icon: 'tabler:school' },
  { title: 'Keep improving', line: 'Monthly support and reviews so results don’t slide back.', icon: 'tabler:refresh' },
  { title: 'Grow your AI skills', line: 'Department workshops and AI champions.', icon: 'tabler:users-group' },
];

export const BEFORE_AFTER: { row: string; before: string; after: string }[] = [
  { row: 'How work is done', before: 'Depends on who is on duty', after: 'One clear way, written down and followed' },
  { row: 'Branches', before: 'Each one does it differently', after: 'Same standard everywhere' },
  { row: 'Reports', before: 'Typed by hand, days late', after: 'Ready on time, with AI doing the routine work' },
  {
    row: 'AI',
    before: 'Staff use it on their own, no rules',
    after: 'Approved tools, trained people, safe data, once the process is ready',
  },
  { row: 'Audits', before: 'A scramble every time', after: 'Records ready, any day' },
  { row: 'Leaders', before: 'Chasing updates and fixing mistakes', after: 'Leading growth' },
];

export const WHY_ISO = [
  {
    title: 'It sticks',
    line: 'Processes stay fixed after we leave, because they’re written, owned and checked.',
    icon: 'tabler:pin',
  },
  {
    title: 'It’s trusted',
    line: 'Big clients, suppliers and regulators know what it means.',
    icon: 'tabler:shield-check',
  },
  {
    title: 'It’s your choice',
    line: 'We get you ready. If you want certification, an independent body decides.',
    icon: 'tabler:hand-click',
  },
];

// ---------- Offering 2: AI LEAP Program (§3.3) ----------
export const LEAP_START: JourneyCard = {
  label: 'Today',
  title: 'Scattered',
  line: 'AI used here and there, with no rules.',
};
export const LEAP_RESULT: JourneyCard = {
  label: 'Result',
  title: 'AI-powered',
  line: 'AI that keeps working and improving under your control.',
};
export const LEAP_BAR = 'Start at the stage that fits. Each stage is scoped in writing with a clear result.';
export const LEAP_STAGES: JourneyStep[] = [
  {
    key: 'L',
    title: 'Learn',
    line: 'Everyone understands AI and the rules.',
    get: 'Beyond ChatGPT for leaders, AI awareness for a staff group, and an approved AI use policy.',
    result: 'Safe, confident first steps',
  },
  {
    key: 'E',
    title: 'Equip',
    line: 'Teams use approved AI tools at work.',
    get: 'Approved tools and access set up, role-specific instructions, and hands-on practice.',
    result: 'Staff who show they can use AI safely in their roles',
  },
  {
    key: 'A',
    title: 'Automate',
    line: 'Routine work runs with AI, and a person approves.',
    get: 'A readiness and risk check, approved workflows or AI agents with human review, testing, operating instructions and handover.',
    result: 'Faster turnaround and fewer manual steps, measured against your baseline',
  },
  {
    key: 'P',
    title: 'Partner',
    line: 'AI becomes part of how you run.',
    get: 'AI champions, monitoring, clear owners and a regular improvement cycle.',
    result: 'AI that keeps working and improving under your control',
  },
];

export const SELF_CHECK = [
  { stage: 'Learn', q: 'Do your leaders and staff know what AI can and can’t do, and the rules for using it?' },
  { stage: 'Equip', q: 'Do most of your staff use approved AI tools in their daily work?' },
  { stage: 'Automate', q: 'Does AI already handle routine steps in at least one process, with a person approving?' },
  { stage: 'Partner', q: 'Do you have AI assistants and trained AI champions across departments or branches?' },
];

export const SAFE_AI = [
  'Approved tools only',
  'No personal or member data in unapproved AI tools',
  'A person approves before anything is sent, changed or decided',
  'A named owner for every AI workflow',
  'Tested, with a manual fallback',
  'Aligned with the Data Privacy Act of 2012 (RA 10173)',
];

export const FIX_FIRST_RULE =
  'Before we automate, we check the process. If it isn’t under control, we fix that process first through Business Process Improvement.';

// ---------- Beyond ChatGPT (§3.1, §5.2) ----------
export const SEMINAR_SEES = [
  {
    title: 'AI in plain language',
    line: 'What’s real and what’s hype.',
    icon: 'tabler:message-language',
  },
  {
    title: 'A live demonstration',
    line: 'AI doing real work from your industry.',
    icon: 'tabler:player-play',
  },
  {
    title: 'Where AI pays off',
    line: 'In cooperatives and companies like yours.',
    icon: 'tabler:chart-arrows-vertical',
  },
  {
    title: 'Safe and responsible AI',
    line: 'Data privacy, clear rules and human oversight.',
    icon: 'tabler:lock-check',
  },
];

export const SEMINAR_AGENDA = [
  { title: 'The business landscape', min: 10 },
  { title: 'AI in plain language', min: 15 },
  { title: 'Executive applications', min: 15 },
  { title: 'Live workflow demonstration', min: 20 },
  { title: 'Industry applications', min: 10 },
  { title: 'Privacy, governance and oversight', min: 10 },
  { title: 'Discussion and next steps', min: 10 },
];

// ---------- Shared home content (§5.1) ----------
export const PAIN_SIGNS = [
  { text: 'Each branch does it differently.', icon: 'tabler:git-fork' },
  { text: 'Reports are typed by hand and arrive days late.', icon: 'tabler:file-time' },
  { text: 'Only two or three people know how things really work.', icon: 'tabler:user-question' },
  { text: 'Staff use ChatGPT on their own, with no rules on data.', icon: 'tabler:alert-triangle' },
  { text: 'Audits are a scramble every time.', icon: 'tabler:clipboard-x' },
  { text: 'Leaders spend their day chasing updates.', icon: 'tabler:run' },
];

export const PROBLEM_CARDS = {
  good: {
    title: 'AI on a clear process',
    line: 'Work gets faster, cheaper and the same every time, in every branch.',
  },
  bad: {
    title: 'AI on a messy process',
    line: 'You get the same mess, only faster. Errors spread. Money is wasted on tools nobody trusts.',
  },
};

export const FOUNDER = {
  name: 'Allan Asuncion',
  role: 'Founder, Business & AI Solutions Implementer',
  years: '20+ years in corporate and business operations',
  // Sources: AUNLP certificate (Feb 2018) and Allan's Executive Case Studies (Dec 2026).
  // Copy rewrite (Allan, 2026-12-19): lead with operations proof. NLP credential moves to /about.
  proof: [
    'Built 5LINX’s first Asian operation from scratch',
    'Designed and ran digital check-in for the 35th Mindanao Business Conference',
    '20+ years running operations, distribution and service businesses',
    'Facilitated sessions for Royal Caribbean crew and power-plant engineers',
  ],
  quote:
    'I don’t sell software. I fix how organizations work, using systems I run in my own businesses, and then I add the AI.',
};
