import { notFound } from "next/navigation";
import { BLOG_PREVIEW_DATA, getBlogBySlug } from "@/lib/clinic-data";
import { buildPageMetadata } from "@/lib/seo";
import { SiteShell } from "@/components/layout/SiteShell";
import { BlogArticleContent } from "@/components/pages/BlogArticleContent";

interface BlogArticlePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return BLOG_PREVIEW_DATA.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogArticlePageProps) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) {
    return buildPageMetadata({
      title: "Article Not Found | [Clinic Name Placeholder]",
      description: "Requested article could not be found.",
      path: `/blog/${slug}`,
    });
  }
  return buildPageMetadata({
    title: `${post.title.en} | [Clinic Name Placeholder]`,
    description: post.excerpt.en,
    path: `/blog/${post.slug}`,
  });
}

export default async function BlogArticlePage({ params }: BlogArticlePageProps) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) {
    notFound();
  }

  return (
    <SiteShell>
      <BlogArticleContent post={post} />
    </SiteShell>
  );
}