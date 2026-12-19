import { getPermalink } from './utils/permalinks';
import { CHECKUP_URL, CTA_M2A, SEMINAR_URL } from './data/offers';

interface NavLink {
  text: string;
  href?: string;
  links?: { text: string; href: string }[];
}

// Rebuild v1 §4 (Allan, 2026-12-19): one offer. SalesAssist, Digital Store and the ebook stay live but unlinked.
export const headerData = {
  links: <NavLink[]>[
    { text: 'Manual → AI', href: getPermalink('/manual-to-ai') },
    { text: 'AI LEAP', href: getPermalink('/ai-leap') },
    { text: 'Our Work', href: getPermalink('/our-work') },
    { text: 'About', href: getPermalink('/about') },
  ],
  cta: { text: CTA_M2A.short, short: 'Beyond ChatGPT', href: SEMINAR_URL },
  checkup: { text: CTA_M2A.checkup, href: CHECKUP_URL },
};
