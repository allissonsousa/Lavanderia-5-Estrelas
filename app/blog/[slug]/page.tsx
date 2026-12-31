import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getAllSlugs, getPostBySlug, getRelatedPosts } from "../../../lib/posts";
import ReadingProgress from "../../../components/blog/ReadingProgress";
import PostHeader from "../../../components/blog/PostHeader";
import PostContent from "../../../components/blog/content/PostContent";
import PostSidebar from "../../../components/blog/PostSidebar";
import RelatedSection from "../../../components/blog/RelatedSection";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return {
    title: `${post.title} | Lavanderia 5 Estrelas`,
    description: post.excerpt,
  };
}

export default async function PostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const related = getRelatedPosts(post.slug, 3);

  return (
    <>
      <ReadingProgress />
      <div className="container">
        <PostHeader post={post} />
        <div className="post-hero-img">
          <Image src={post.heroImage} alt="" fill sizes="(max-width: 1200px) 100vw, 1160px" priority />
        </div>

        <div className="post-layout">
          <div className="post-main">
            <PostContent blocks={post.content} />
            <div className="author-box">
              <strong>{post.author.name}</strong>
              <span>{post.author.role}</span>
            </div>
          </div>
          <PostSidebar toc={post.toc} />
        </div>
      </div>

      <RelatedSection related={related} />
    </>
  );
}
