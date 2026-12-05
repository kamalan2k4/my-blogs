import fs from "fs";
import Link from "next/link";
import Markdown from "markdown-to-jsx";
import matter from "gray-matter";
import getPostMetadata, { formatDate } from "../../../components/getPostMetadata";
import ReadingProgress from "../../../components/ReadingProgress";

const getPostContent = (slug: string) => {
  const content = fs.readFileSync(`posts/${slug}.md`, "utf8");
  return matter(content);
};

export const generateStaticParams = async () => getPostMetadata().map((post) => ({ slug: post.slug }));

const PostPage = (props: { params: { slug: string } }) => {
  const slug = props.params.slug;
  const post = getPostContent(slug);
  const all = getPostMetadata();
  const i = all.findIndex((p) => p.slug === slug);
  const meta = all[i];
  const newer = i > 0 ? all[i - 1] : null;
  const older = i >= 0 && i < all.length - 1 ? all[i + 1] : null;
  // The post's own first heading usually repeats the title; skip it.
  const body = post.content.replace(/^\s*#\s+[^\r\n]*\r?\n/, "");
  return (
    <>
      <ReadingProgress />
      <Link href="/#posts" className="mt-8 inline-flex items-center gap-1 text-sm text-white/50 transition hover:text-lime-300">
        ← All posts
      </Link>
      <header className="reveal mt-6 mb-10">
        <div className="flex flex-wrap items-center gap-2 text-sm text-white/45">
          {meta && <time dateTime={meta.date}>{formatDate(meta.date)}</time>}
          {meta && <span aria-hidden>·</span>}
          {meta && <span>{meta.minutes} min read</span>}
        </div>
        <h1 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">{post.data.title}</h1>
        {post.data.subtitle && <p className="mt-4 text-lg text-[#deb887]">{post.data.subtitle}</p>}
        <div aria-hidden className="mt-8 h-px bg-gradient-to-r from-lime-300/60 via-amber-300/30 to-transparent" />
      </header>

      <article className="prose prose-invert max-w-none sm:prose-lg markdown-content">
        <Markdown>{body}</Markdown>
      </article>

      <nav aria-label="More posts" className="mt-16 grid gap-3 sm:grid-cols-2">
        {older ? (
          <Link href={`/posts/${older.slug}`} className="card group rounded-2xl p-4">
            <span className="text-xs text-white/45">← Older</span>
            <span className="mt-1 block font-semibold text-white group-hover:text-lime-300">{older.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {newer && (
          <Link href={`/posts/${newer.slug}`} className="card group rounded-2xl p-4 text-right">
            <span className="text-xs text-white/45">Newer →</span>
            <span className="mt-1 block font-semibold text-white group-hover:text-lime-300">{newer.title}</span>
          </Link>
        )}
      </nav>
    </>
  );
};

export default PostPage;
