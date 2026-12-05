import { getPermalink } from './utils/permalinks';
import { BOOKING_URL, CTA_V2 } from './data/brand';

interface NavLink {
  text: string;
  href?: string;
  links?: { text: string; href: string }[];
}

// Primary navigation. Website v2.1 (Allan, 2026-12-05): the three services, flagship first. Contact, Privacy and Terms live in the footer.
export const headerData = {
  links: <NavLink[]>[
    { text: 'Business Improvement', href: getPermalink('/business-improvement') },
    { text: 'SalesAssist', href: getPermalink('/salesassist') },
    { text: 'Digital Store', href: getPermalink('/products') },
    { text: 'Our Work', href: getPermalink('/our-work') },
    { text: 'About', href: getPermalink('/about') },
  ],
  cta: { text: CTA_V2.book, short: CTA_V2.bookShort, href: BOOKING_URL },
};
