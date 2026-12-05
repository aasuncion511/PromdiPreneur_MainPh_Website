import { getPermalink } from './utils/permalinks';
import { BOOKING_URL, CTA_V2 } from './data/brand';

interface NavLink {
  text: string;
  href?: string;
  links?: { text: string; href: string }[];
}

// Primary navigation. Website v2 §4 (Allan, 2026-12-05). Contact, Privacy and Terms live in the footer.
export const headerData = {
  links: <NavLink[]>[
    { text: 'Get Customers', href: getPermalink('/salesassist') },
    { text: 'Improve Operations', href: getPermalink('/business-improvement') },
    { text: 'All Services', href: `${getPermalink('/')}#services` },
    { text: 'Our Work', href: getPermalink('/our-work') },
    { text: 'Tools', href: getPermalink('/products') },
    { text: 'About', href: getPermalink('/about') },
  ],
  cta: { text: CTA_V2.book, short: CTA_V2.bookShort, href: BOOKING_URL },
};
