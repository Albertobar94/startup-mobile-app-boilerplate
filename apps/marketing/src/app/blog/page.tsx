import Link from "next/link";
import type React from "react";
import { PostCard } from "@/components/blog/post-card";
import { getBlogPosts } from "@/lib/mdx";

export const metadata = {
  title: "Blog",
  description: "Latest news and updates",
};

export default function BlogPage(): React.ReactElement {
  const posts = getBlogPosts();

  return (
    <div className="mx-auto max-w-4xl px-4 py-16">
      <h1 className="mb-8 text-3xl font-bold">Blog</h1>
      <div className="grid gap-8 md:grid-cols-2">
        {posts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
    </div>
  );
}
