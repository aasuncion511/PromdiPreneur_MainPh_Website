import { getCollection, getEntry } from 'astro:content';

/**
 * AI LEAP Academy facts, read only from the content collections (handoff v2.4 §7A item 1).
 * The price lives in src/content/data/academy-facts.json and nowhere else; format it with peso().
 */
export const peso = (n: number) => '₱' + Math.round(n).toLocaleString('en-PH');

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
    priceLabel: peso(f.price),
    seatsLabel: `${f.seatsMin}–${f.seatsMax}`,
    modules: { foundation: byTrack('foundation'), chatgpt: byTrack('chatgpt'), claude: byTrack('claude') },
    labs,
  };
}

/** FAQs for a page. "{price}" in an answer is replaced with the Academy price so it is never hard-coded. */
export async function getFaqs(page: 'home' | 'academy') {
  const facts = await getEntry('academyFacts', 'academy');
  const price = facts ? peso(facts.data.price) : '';
  return (await getCollection('faqs', (e) => e.data.page === page))
    .map((e) => ({ ...e.data, a: e.data.a.replace('{price}', price) }))
    .sort((a, b) => a.order - b.order);
}

export async function getCases() {
  return (await getCollection('caseStudies')).map((e) => ({ id: e.id, ...e.data })).sort((a, b) => a.order - b.order);
}
