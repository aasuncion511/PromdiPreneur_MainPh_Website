/**
 * Tool stack shown on Home (Website v2.1, Allan 2026-12-05), taken from portfolio.promdipreneur.com.
 * Logos are hosted locally (Simple Icons / SVG Logos, CC0; Lobe Icons, MIT; official HighLevel asset).
 * Showing a logo names a tool we work in. It does not imply a certification or partnership.
 */
export interface Tool {
  name: string;
  logo: string;
  /** One-colour black logo: inverted on dark grounds. */
  mono?: boolean;
}
const t = (name: string, file: string, mono?: boolean): Tool => ({ name, logo: `/images/tools/${file}.svg`, mono });

export const TOOLS = {
  ghl: t('GoHighLevel', 'highlevel'),
  workspace: t('Google Workspace', 'google-workspace'),
  sheets: t('Google Sheets', 'googlesheets'),
  appsScript: t('Google Apps Script', 'googleappsscript'),
  gmail: t('Gmail', 'gmail'),
  n8n: t('n8n', 'n8n'),
  meta: t('Meta Ads', 'meta'),
  chatgpt: t('ChatGPT', 'chatgpt', true),
  claude: t('Claude', 'claude'),
  gemini: t('Gemini', 'gemini'),
  claudeCode: t('Claude Code', 'claude-code'),
  codex: t('Codex', 'codex'),
  grok: t('Grok', 'grok', true),
  aiStudio: t('Google AI Studio', 'google-ai-studio', true),
  manus: t('Manus', 'manus', true),
  render: t('Render', 'render', true),
  turso: t('Turso', 'turso', true),
  slack: t('Slack', 'slack'),
  github: t('GitHub', 'github', true),
  netlify: t('Netlify', 'netlify'),
  supabase: t('Supabase', 'supabase'),
  clickup: t('ClickUp', 'clickup'),
  make: t('Make', 'make'),
  zapier: t('Zapier', 'zapier'),
};

export const TOOL_GROUPS = [
  { title: 'CRM, automation & customer journeys', tools: [TOOLS.ghl, TOOLS.n8n, TOOLS.meta, TOOLS.make, TOOLS.zapier] },
  {
    title: 'Operations & records',
    tools: [TOOLS.workspace, TOOLS.sheets, TOOLS.appsScript, TOOLS.gmail, TOOLS.clickup, TOOLS.slack],
  },
  {
    title: 'AI',
    tools: [
      TOOLS.chatgpt,
      TOOLS.claude,
      TOOLS.gemini,
      TOOLS.grok,
      TOOLS.aiStudio,
      TOOLS.manus,
      TOOLS.claudeCode,
      TOOLS.codex,
    ],
  },
  {
    title: 'Web apps & hosting',
    tools: [TOOLS.github, TOOLS.netlify, TOOLS.render, TOOLS.supabase, TOOLS.turso],
  },
];

/** The 8 logos around PromdiPreneur in the hero hub diagram. */
export const HUB_TOOLS = [
  TOOLS.ghl,
  TOOLS.sheets,
  TOOLS.workspace,
  TOOLS.appsScript,
  TOOLS.n8n,
  TOOLS.meta,
  TOOLS.claude,
  TOOLS.chatgpt,
];
