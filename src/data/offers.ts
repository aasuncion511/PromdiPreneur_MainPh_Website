/**
 * The ONE offer the site sells (Website Rebuild Handoff v1, 2026-12-19, §2–§3). Exact names; do not rename.
 * Manual → AI is the flagship, AI LEAP its AI-only sub-program, Beyond ChatGPT the free entry seminar.
 * Guardrails (§9): no prices, no promised results, fix-first in all copy, no ISO jargon on the public site.
 */

export const SEMINAR_URL = '/beyond-chatgpt';
export const CHECKUP_URL = '/diagnostic';

export const CTA_M2A = {
  long: 'Book a free Beyond ChatGPT seminar',
  short: 'Book Beyond ChatGPT',
  checkup: 'Free 30-min check-up',
} as const;

export const POSITIONING =
  'We take cooperatives and corporations from manual work to AI-powered operations, the right way: fix the process first, then add the AI.';
export const CORE_LINE = 'Fix it first. Then AI.';
export const ISO_FOUNDATION = 'Built on ISO 9001 · the world’s standard for quality';
export const AUDITOR_LINE = 'Readiness is reviewed by a licensed ISO 9001 Lead Auditor with 15 years in the field.';
export const NO_PRICE = 'Scoped and quoted in writing';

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

// ---------- Manual → AI (§3.2) ----------
export const M2A_START: JourneyCard = {
  label: 'Today',
  title: 'Manual',
  line: 'Work lives in people’s heads. Every branch does it differently.',
};
export const M2A_RESULT: JourneyCard = {
  label: 'Result',
  title: 'AI-Powered',
  line: 'Clear, fast, consistent, audit-ready.',
};
export const M2A_STEPS: JourneyStep[] = [
  {
    key: '1',
    title: 'Review',
    line: 'See how the business really runs.',
    get: 'A clear map of your processes, what’s working, what’s leaking time and money, and your starting numbers.',
  },
  {
    key: '2',
    title: 'Fix',
    line: 'Make the work simple and the same everywhere.',
    get: 'Cleaned-up processes, SOPs your people actually follow, and a clear owner for each task.',
  },
  {
    key: '3',
    title: 'Plan',
    line: 'Pick the AI that will pay off.',
    get: 'A short list of AI and automation projects, ranked by value, with cost and timeline.',
  },
  {
    key: '4',
    title: 'Automate',
    line: 'Build it and teach your team.',
    get: 'Working AI and automation, staff trained to use it, and before-and-after results.',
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
  { row: 'AI', before: 'Staff use it on their own, no rules', after: 'Approved tools, trained people, safe data' },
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

// ---------- AI LEAP (§3.3) ----------
export const LEAP_START: JourneyCard = {
  label: 'Today',
  title: 'Scattered',
  line: 'AI used here and there, with no rules.',
};
export const LEAP_RESULT: JourneyCard = M2A_RESULT;
export const LEAP_BAR = 'Start at any stage. Stop at any stage.';
export const LEAP_STAGES: JourneyStep[] = [
  {
    key: 'L',
    title: 'Learn',
    line: 'Everyone understands AI and the rules.',
    get: 'Beyond ChatGPT seminar for leaders, AI basics for staff, and a clear AI use policy.',
    result: 'Safe, confident first steps',
  },
  {
    key: 'E',
    title: 'Equip',
    line: 'Every desk uses AI every day.',
    get: 'Approved AI tools set up, hands-on workshops by department, and ready-made prompts for each role.',
    result: 'Hours saved on emails, reports and research',
  },
  {
    key: 'A',
    title: 'Automate',
    line: 'Routine work runs by itself.',
    get: 'A quick check of the process, 1 to 3 AI workflows with a human approval step, and training for the people who run them.',
    result: 'Faster turnaround, fewer errors',
  },
  {
    key: 'P',
    title: 'Partner',
    line: 'AI becomes part of the team.',
    get: 'AI assistants across departments and branches, trained AI champions, clear rules and monthly support.',
    result: 'An organization that runs smarter every month',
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
  'No personal or member data in unapproved AI',
  'A human approval step on every automation',
  'A named owner for every AI tool',
  'Data handling aligned with the Data Privacy Act of 2012 (RA 10173)',
];

export const FIX_FIRST_RULE =
  'Before we automate, we check the process. If it’s broken, we fix that one process first.';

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
