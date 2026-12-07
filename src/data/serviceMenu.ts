/**
 * Website v2 §5 (Allan, 2026-12-05): the ONE list of services. The home "All Services" menu (#services),
 * /salesassist#services and /business-improvement#paths all read from here. No prices in this file:
 * every service is scoped and quoted in writing (the only published prices live in src/data/pricing.ts).
 */

export interface ServiceGroup {
  id: string;
  title: string;
  items: string[];
}

export interface ServicePillar {
  id: 'customers' | 'operations';
  title: string;
  /** Where each chip links to (section anchor on the pillar page). */
  href: string;
  link: { text: string; href: string };
  groups: ServiceGroup[];
}

export const SERVICE_MENU: ServicePillar[] = [
  {
    id: 'customers',
    title: 'Get more customers',
    href: '/salesassist#services',
    link: { text: 'See SalesAssist plans →', href: '/salesassist#plans' },
    groups: [
      {
        id: 'get-found',
        title: 'Get found',
        items: ['Business website', 'Google Business Profile', 'Facebook & Instagram page setup', 'Waze & Apple Maps'],
      },
      {
        id: 'get-inquiries',
        title: 'Get more inquiries',
        items: [
          'SalesAssist Messenger replies',
          'Sales funnels & landing pages',
          'Local ads campaign launch',
          'Monthly social media content',
        ],
      },
      { id: 'follow-up', title: 'Follow up & book', items: ['CRM & lead follow-up', 'Booking & reminders'] },
      {
        id: 'keep-customers',
        title: 'Keep customers',
        items: ['Reviews & repeat customers', 'Win-back & referrals', 'Business growth dashboard'],
      },
    ],
  },
  {
    id: 'operations',
    title: 'Improve operations',
    href: '/business-improvement#paths',
    link: { text: 'How it works →', href: '/business-improvement#method' },
    groups: [
      { id: 'assess', title: 'Assess', items: ['Operations diagnostic', 'Business improvement blueprint'] },
      {
        id: 'fix',
        title: 'Fix & standardize',
        items: ['Process improvement & SOPs', 'Roles, controls & checklists'],
      },
      {
        id: 'systems',
        title: 'Systems & automation',
        items: [
          'Business systems setup',
          'AI & workflow automation',
          'GoHighLevel setup & snapshots',
          'Custom systems: booking, payments, job tracking',
        ],
      },
      { id: 'quality', title: 'Quality & support', items: ['ISO 9001 readiness', 'Monthly improvement support'] },
    ],
  },
];

/**
 * Where a chip links to (Website v2 §5): customer chips jump to their group on /salesassist#services
 * (e.g. /salesassist#get-found); operations chips go to /business-improvement#paths.
 */
export const groupHref = (pillar: ServicePillar, group: ServiceGroup) =>
  pillar.id === 'customers' ? `${pillar.href.split('#')[0]}#${group.id}` : pillar.href;
