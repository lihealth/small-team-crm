const UNSPLASH = (id: string, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`;

export type SiteImage = { src: string; alt: string };

export const NEWS_IMAGES: Record<string, SiteImage> = {
  saas: {
    src: UNSPLASH("1556761175-5973dc0f32e7"),
    alt: "Small team collaborating with laptops",
  },
  pipeline: {
    src: UNSPLASH("1460925895917-afdab827c52f"),
    alt: "Sales pipeline dashboard on screen",
  },
  pricing: {
    src: UNSPLASH("1554224155-6726b3ff858f"),
    alt: "Planning budget and pricing",
  },
  team: {
    src: UNSPLASH("1522071820081-009f0129c71c"),
    alt: "Startup team meeting",
  },
  integration: {
    src: UNSPLASH("1551288049-bebda4e38f71"),
    alt: "Software integrations and analytics",
  },
  mobile: {
    src: UNSPLASH("1512941937669-90a1d58a57b6"),
    alt: "Mobile CRM on smartphone",
  },
};
