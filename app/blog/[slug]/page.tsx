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
    title: `${post.title} — Blog · Lavanderia 5 Estrelas`,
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
      </div>

      <div className="container">
        <div className="post-hero-img">
          <Image src={post.heroImage} alt={post.title} fill sizes="(max-width: 1024px) 100vw, 900px" priority />
        </div>
      </div>

      <div className="container">
        <div className="post-layout">
          <div>
            <PostContent blocks={post.content} />

            <div className="post-tags">
              {post.tags.map((tag) => (
                <span className="post-tag" key={tag}>
                  # {tag}
                </span>
              ))}
            </div>

            <div className="author-box">
              <div className="author-box-avatar">{post.author.initials}</div>
              <div>
                <div className="author-box-name">{post.author.name}</div>
                <div className="author-box-role">{post.author.role} · Lavanderia 5 Estrelas</div>
                <p className="author-box-bio">
                  Parte da equipe da Lavanderia 5 Estrelas dedicada a levar cuidado técnico e prático para o dia a dia
                  de quem confia em nós.
                </p>
              </div>
            </div>
          </div>

          <PostSidebar toc={post.toc} related={related} />
        </div>
      </div>

      <RelatedSection related={related} />
    </>
  );
}
