import { notFound } from "next/navigation";
import type React from "react";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Sidebar } from "@/components/layout/sidebar";
import { getDoc, getDocs } from "@/lib/mdx";

interface DocPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getDocs().map((doc) => ({ slug: doc.slug }));
}

export async function generateMetadata({ params }: DocPageProps) {
  const { slug } = await params;
  const doc = getDoc(slug);
  if (!doc) {
    return {};
  }
  return { title: doc.title };
}

export default async function DocPage({ params }: DocPageProps): Promise<React.ReactElement> {
  const { slug } = await params;
  const doc = getDoc(slug);

  if (!doc) {
    notFound();
  }

  return (
    <div className="flex gap-8">
      <Sidebar />
      <article className="min-w-0 flex-1">
        <Breadcrumbs items={[{ label: "Docs", href: "/" }, { label: doc.title }]} />
        <h1 className="mb-6 text-3xl font-bold">{doc.title}</h1>
        <div className="prose prose-lg dark:prose-invert max-w-none">{doc.description}</div>
      </article>
    </div>
  );
}
