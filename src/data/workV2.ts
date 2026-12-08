/**
 * Website v2 /our-work (Allan, 2026-12-05). One line per project with an honest status badge.
 * Wording follows the live portfolio (portfolio.promdipreneur.com/projects). No invented results.
 * K-Egg added with client approval (Allan, 2026-12-01).
 */
import type { DestinationId } from './brand';

export type WorkTone = 'live' | 'progress' | 'partner';

export interface WorkV2 {
  id: string;
  title: string;
  badge: string;
  tone: WorkTone;
  line: string;
  /** Photo key for the four proof images (see src/pages/our-work.astro). */
  photo?: 'freshStart' | 'freshStartSite' | 'socri' | 'kegg' | 'store' | 'kits' | 'minbizcon' | 'payroll';
  /** Optional live link shown under the line (goes through the /go layer). */
  link?: { dest: DestinationId; text: string };
}

export const WORK_V2: WorkV2[] = [
  {
    id: 'fresh-start',
    title: 'Fresh Start Cleaning Services',
    badge: 'Our own company · Live',
    tone: 'live',
    line: 'Inquiries, quotes, crews, service and follow-up.',
    photo: 'freshStart',
  },
  {
    id: 'fresh-start-website',
    title: 'Fresh Start Cleaning: Website & Quote Requests',
    badge: 'Our own company · Live',
    tone: 'live',
    line: 'Services, real client reviews and a free-quote form that goes straight into the CRM.',
    photo: 'freshStartSite',
    link: { dest: 'freshStartSite', text: 'freshstartclean.shop' },
  },
  {
    id: 'socri-website',
    title: 'Socri Private Resort: Website & Booking',
    badge: 'Client · Live',
    tone: 'live',
    line: 'socriresort.com: packages, live availability calendar, booking requests into the CRM.',
    photo: 'socri',
  },
  {
    id: 'socri-payments',
    title: 'Socri: Online Payment Automation',
    badge: 'Designed · Waiting on payment regulations',
    tone: 'progress',
    line: 'Pay the reservation fee online, verify it automatically, lock the date.',
  },
  {
    id: 'minbizcon',
    title: '35th Mindanao Business Conference',
    badge: 'Official Digital Check-In Partner',
    tone: 'partner',
    line: 'Registration and three-day QR check-in on Google tools.',
    photo: 'minbizcon',
  },
  {
    id: 'kegg',
    title: 'K-Egg Drop Kauswagan',
    badge: 'Client · Blueprint delivered',
    tone: 'live',
    line: 'Business blueprint for handling Facebook inquiries, steadier daily operations and future branches.',
    photo: 'kegg',
  },
  {
    id: 'digital-store',
    title: 'PromdiPreneur Digital Store',
    badge: 'Our own · Live',
    tone: 'live',
    line: 'One GHL store, two post-purchase journeys.',
    photo: 'store',
  },
  {
    id: 'payroll',
    title: 'PromdiPreneur Payroll',
    badge: 'Our product · Live',
    tone: 'live',
    line: 'Google Sheets + Apps Script payroll that runs every cutoff the same way.',
    photo: 'payroll',
  },
  {
    id: 'cleaning-kits',
    title: 'Cleaning Business Kits',
    badge: 'Our product · Live',
    tone: 'live',
    line: 'Operations know-how from a real cleaning company, sold through a funnel.',
    photo: 'kits',
  },
  {
    id: 'meta-ads',
    title: 'Meta Ads for our own store and cleaning company',
    badge: 'Running since Oct 2026 · early results',
    tone: 'progress',
    line: 'Paid traffic tests; sales not reported yet.',
  },
  {
    id: 'car-rental-os',
    title: 'Car Rental OS',
    badge: 'Working build · demo on request',
    tone: 'progress',
    line: 'Booking website + rental workspace for PH car rentals.',
  },
  {
    id: 'dealership-os',
    title: 'Dealership Showroom & Sales OS',
    badge: 'Working concept · proposal stage',
    tone: 'progress',
    line: 'Showroom site + owner sales pipeline for a pre-owned car dealer in CDO.',
  },
];
