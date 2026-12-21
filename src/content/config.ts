import { z, defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';

const metadataDefinition = () =>
  z
    .object({
      title: z.string().optional(),
      ignoreTitleTemplate: z.boolean().optional(),

      canonical: z.string().url().optional(),

      robots: z
        .object({
          index: z.boolean().optional(),
          follow: z.boolean().optional(),
        })
        .optional(),

      description: z.string().optional(),

      openGraph: z
        .object({
          url: z.string().optional(),
          siteName: z.string().optional(),
          images: z
            .array(
              z.object({
                url: z.string(),
                width: z.number().optional(),
                height: z.number().optional(),
              })
            )
            .optional(),
          locale: z.string().optional(),
          type: z.string().optional(),
        })
        .optional(),

      twitter: z
        .object({
          handle: z.string().optional(),
          site: z.string().optional(),
          cardType: z.string().optional(),
        })
        .optional(),
    })
    .optional();

const postCollection = defineCollection({
  loader: glob({ pattern: ['*.md', '*.mdx'], base: 'src/data/post' }),
  schema: z.object({
    publishDate: z.date().optional(),
    updateDate: z.date().optional(),
    draft: z.boolean().optional(),

    title: z.string(),
    excerpt: z.string().optional(),
    image: z.string().optional(),

    category: z.string().optional(),
    tags: z.array(z.string()).optional(),
    author: z.string().optional(),

    metadata: metadataDefinition(),
  }),
});

// Handoff v2.4 §7A item 1: editable site content as typed collections. Every field is required unless marked
// optional, and objects are strict, so the build fails when an entry is missing a field or has a typo'd key.
const status = z.enum(['available', 'planned']);

const academyModules = defineCollection({
  loader: file('src/content/data/academy-modules.json'),
  schema: z
    .object({
      id: z.string(),
      track: z.enum(['foundation', 'chatgpt', 'claude']),
      order: z.number().int().positive(),
      title: z.string().min(1),
      produce: z.string().min(1),
      status,
    })
    .strict(),
});

const academyLabs = defineCollection({
  loader: file('src/content/data/academy-labs.json'),
  schema: z
    .object({
      id: z.string(),
      order: z.number().int().positive(),
      title: z.string().min(1),
      line: z.string().min(1),
      icon: z.string().startsWith('tabler:'),
      status,
    })
    .strict(),
});

const academyFacts = defineCollection({
  loader: file('src/content/data/academy-facts.json'),
  schema: z
    .object({
      id: z.string(),
      name: z.string(),
      price: z.number().positive(),
      currency: z.literal('PHP'),
      vatInclusive: z.boolean(),
      seatsMin: z.number().int(),
      seatsMax: z.number().int(),
      accessDays: z.number().int(),
      accessMonths: z.number().int(),
      workingDays: z.number().int(),
      hoursPerMonth: z.number().int(),
      enrollEmail: z.string().email(),
      tracks: z.array(z.object({ id: z.string(), name: z.string(), label: z.string(), note: z.string() }).strict()),
      inclusions: z.array(z.object({ text: z.string(), status }).strict()).min(1),
      notIncluded: z.array(z.string()).min(1),
      rubric: z.array(z.object({ label: z.string(), points: z.number().int() }).strict()).min(1),
      passMark: z.number().int(),
    })
    .strict(),
});

const caseStudies = defineCollection({
  loader: file('src/content/data/case-studies.json'),
  schema: z
    .object({
      id: z.string(),
      order: z.number().int(),
      label: z.string(),
      title: z.string(),
      summary: z.string(),
      steps: z.array(z.object({ label: z.string(), text: z.string() }).strict()),
      kind: z.enum(['client', 'own', 'track']),
      note: z.string().optional(),
      stat: z.string().optional(),
      statLine: z.string().optional(),
      link: z.string().optional(),
      linkText: z.string().optional(),
    })
    .strict(),
});

const faqs = defineCollection({
  loader: file('src/content/data/faqs.json'),
  schema: z
    .object({
      id: z.string(),
      page: z.enum(['home', 'academy']),
      order: z.number().int(),
      q: z.string().min(1),
      a: z.string().min(1),
    })
    .strict(),
});

export const collections = {
  post: postCollection,
  academyModules,
  academyLabs,
  academyFacts,
  caseStudies,
  faqs,
};
