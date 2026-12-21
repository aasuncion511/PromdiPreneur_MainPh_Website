import { getPermalink } from './utils/permalinks';
import { CHECKUP_URL, SEMINAR_URL } from './data/offers';

interface NavLink {
  text: string;
  href?: string;
  links?: { text: string; href: string }[];
}

// Handoff v2.4 §4 (Allan, 2026-12-21): three offerings + proof + founder. Beyond ChatGPT is the primary button;
// the free 30-min check-up is the small secondary link. "Manual → AI" is messaging only, never a nav item.
export const headerData = {
  links: <NavLink[]>[
    { text: 'Process Improvement', href: getPermalink('/business-process-improvement') },
    { text: 'AI LEAP Program', href: getPermalink('/ai-leap') },
    { text: 'AI LEAP Academy', href: getPermalink('/ai-leap-academy') },
    { text: 'Our Work', href: getPermalink('/our-work') },
    { text: 'About', href: getPermalink('/about') },
  ],
  cta: { text: 'Book Beyond ChatGPT', short: 'Beyond ChatGPT', href: SEMINAR_URL, event: 'cta_beyond_chatgpt_click' },
  checkup: { text: 'Free 30-min check-up', href: CHECKUP_URL, event: 'checkup_click' },
};
