"use client";

import { useMemo, useState } from "react";
import { PostMetadata } from "./PostMetadata";
import PostPreview from "./PostPreview";

/** All posts with a live search over titles and subtitles. */
export default function PostList({ posts }: { posts: PostMetadata[] }) {
  const [q, setQ] = useState("");
  const shown = useMemo(() => {
    const s = q.trim().toLowerCase();
    return s ? posts.filter((p) => `${p.title} ${p.subtitle}`.toLowerCase().includes(s)) : posts;
  }, [q, posts]);
  return (
    <section id="posts" className="scroll-mt-20">
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <h2 className="text-2xl font-bold">
          Latest posts <span className="text-base font-normal text-white/40">({shown.length})</span>
        </h2>
        <label className="relative block sm:w-64">
          <span className="sr-only">Search posts</span>
          <span aria-hidden className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-white/40">
            ⌕
          </span>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search posts…"
            className="w-full rounded-xl border border-white/10 bg-white/[0.04] py-2 pr-3 pl-8 text-sm text-white placeholder:text-white/35 outline-none transition focus:border-lime-300/60 focus:bg-white/[0.07]"
          />
        </label>
      </div>
      {shown.length ? (
        <div className="grid gap-4 sm:grid-cols-2">
          {shown.map((p, i) => (
            <PostPreview key={p.slug} {...p} index={i} />
          ))}
        </div>
      ) : (
        <p className="rounded-2xl border border-dashed border-white/10 p-8 text-center text-white/50">Nothing about “{q}” yet. Maybe that’s my next post 👀</p>
      )}
    </section>
  );
}
