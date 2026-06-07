const UNSPLASH = (id, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`;

export const NEWS_IMAGE_POOL = {
  saas: {
    src: UNSPLASH("1556761175-5973dc0f32e7"),
    alt: "Small team collaborating with laptops",
    tags: ["guide", "preview", "saas"],
  },
  pipeline: {
    src: UNSPLASH("1460925895917-afdab827c52f"),
    alt: "Sales pipeline dashboard",
    tags: ["pipeline", "analysis", "preview"],
  },
  pricing: {
    src: UNSPLASH("1554224155-6726b3ff858f"),
    alt: "Budget and pricing planning",
    tags: ["pricing", "analysis", "guide"],
  },
  team: {
    src: UNSPLASH("1522071820081-009f0129c71c"),
    alt: "Startup team meeting",
    tags: ["team", "guide", "recap"],
  },
  integration: {
    src: UNSPLASH("1551288049-bebda4e38f71"),
    alt: "Software integrations",
    tags: ["integration", "analysis"],
  },
  mobile: {
    src: UNSPLASH("1512941937669-90a1d58a57b6"),
    alt: "Mobile CRM on phone",
    tags: ["mobile", "preview"],
  },
};

const HINT_MAP = {
  saas: "saas",
  pipeline: "pipeline",
  pricing: "pricing",
  team: "team",
  integration: "integration",
  mobile: "mobile",
};

export function pickNewsImage({ hint, usedSrcs, slug }) {
  const key = HINT_MAP[hint] ?? "saas";
  const pool = Object.values(NEWS_IMAGE_POOL);
  const preferred = NEWS_IMAGE_POOL[key] ?? NEWS_IMAGE_POOL.saas;
  if (!usedSrcs.has(preferred.src)) {
    return { src: preferred.src, alt: preferred.alt };
  }
  for (const img of pool) {
    if (!usedSrcs.has(img.src)) return { src: img.src, alt: img.alt };
  }
  return { src: preferred.src, alt: `${preferred.alt} — ${slug}` };
}
