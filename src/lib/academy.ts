import { getCollection, getEntry } from 'astro:content';

/**
 * AI LEAP Academy facts, read only from the content collections (handoff v2.4 §7A item 1).
 * No prices are published anywhere on the site (Allan, 21 Dec 2026): seats are quoted in writing by email.
 */

export async function getAcademy() {
  const facts = await getEntry('academyFacts', 'academy');
  if (!facts) throw new Error('academyFacts entry "academy" is missing');
  const modules = (await getCollection('academyModules')).map((e) => e.data);
  const byTrack = (t: 'foundation' | 'chatgpt' | 'claude') =>
    modules.filter((m) => m.track === t).sort((a, b) => a.order - b.order);
  const labs = (await getCollection('academyLabs')).map((e) => e.data).sort((a, b) => a.order - b.order);
  const f = facts.data;
  return {
    ...f,
    modules: { foundation: byTrack('foundation'), chatgpt: byTrack('chatgpt'), claude: byTrack('claude') },
    labs,
  };
}

/** FAQs for a page, in order. */
export async function getFaqs(page: 'home' | 'academy') {
  return (await getCollection('faqs', (e) => e.data.page === page))
    .map((e) => e.data)
    .sort((a, b) => a.order - b.order);
}

export async function getCases() {
  return (await getCollection('caseStudies')).map((e) => e.data).sort((a, b) => a.order - b.order);
}
