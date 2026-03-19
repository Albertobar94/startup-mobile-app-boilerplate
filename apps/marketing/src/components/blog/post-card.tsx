import Link from "next/link";
import type React from "react";
import type { BlogPost } from "@/lib/mdx";

interface PostCardProps {
  post: BlogPost;
}

export function PostCard({ post }: PostCardProps): React.ReactElement {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group rounded-2xl border border-gray-200 p-6 transition-colors hover:border-gray-400 dark:border-gray-800 dark:hover:border-gray-600"
    >
      <p className="mb-2 text-sm text-gray-500">{post.date}</p>
      <h2 className="mb-2 text-xl font-semibold group-hover:text-blue-600">{post.title}</h2>
      <p className="text-sm text-gray-600 dark:text-gray-400">{post.description}</p>
    </Link>
  );
}
