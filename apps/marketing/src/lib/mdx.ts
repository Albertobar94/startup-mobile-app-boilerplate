export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  author: string;
}

const posts: BlogPost[] = [
  {
    slug: "hello-world",
    title: "Hello World",
    description:
      "Welcome to our blog. Learn about our journey building the ultimate mobile app boilerplate.",
    date: "2026-03-19",
    author: "Team",
  },
];

export function getBlogPosts(): BlogPost[] {
  return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getBlogPost(slug: string): BlogPost | undefined {
  return posts.find((post) => post.slug === slug);
}
