export interface DocPage {
  slug: string;
  title: string;
  description: string;
  order: number;
}

const docs: DocPage[] = [
  {
    slug: "getting-started",
    title: "Getting Started",
    description: "Set up your development environment and run the app for the first time.",
    order: 1,
  },
  {
    slug: "architecture",
    title: "Architecture",
    description: "Understand the project structure, design decisions, and conventions.",
    order: 2,
  },
];

export function getDocs(): DocPage[] {
  return docs.sort((a, b) => a.order - b.order);
}

export function getDoc(slug: string): DocPage | undefined {
  return docs.find((doc) => doc.slug === slug);
}
