import Link from "next/link";
import type { PostSummary } from "@/lib/posts";

export function formatDate(date: string) {
  return date.replaceAll("-", ".");
}

export function PostCard({ post }: { post: PostSummary }) {
  return (
    <article className="post-card">
      <time dateTime={post.date}>{formatDate(post.date)}</time>
      <h3><Link href={`/posts/${post.slug}/`}>{post.title}</Link></h3>
      <p>{post.excerpt}</p>
      <Link className="text-link" href={`/posts/${post.slug}/`}>继续阅读 →</Link>
    </article>
  );
}
