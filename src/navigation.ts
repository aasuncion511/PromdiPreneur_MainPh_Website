import { getPermalink } from './utils/permalinks';
import { CHECKUP_URL } from './data/offers';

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
  // Virtual Allan (2026-12-20): the free check-up is the main action; the 2-minute AI check is the low-commitment one.
  cta: { text: 'Book a free check-up', short: 'Free check-up', href: CHECKUP_URL, event: 'checkup_click' },
  checkup: { text: '2-minute AI check', href: '/ai-check' },
};
