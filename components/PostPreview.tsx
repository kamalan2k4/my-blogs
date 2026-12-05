"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { PostMetadata } from "./PostMetadata";

const fmt = (d: string) => {
  const t = new Date(d);
  return isNaN(t.getTime()) ? "" : t.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
};

/** A post card: a spotlight that follows the cursor, a gradient edge on hover, and its view count. */
const PostPreview = (props: PostMetadata & { index?: number }) => {
  const { slug, title, subtitle, date, minutes, index = 0 } = props;
  const [views, setViews] = useState<number | null>(null);
  const card = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    let alive = true;
    fetch(`/api/views?slug=${slug}`)
      .then((r) => r.json())
      .then((d) => alive && typeof d.views === "number" && setViews(d.views))
      .catch(() => undefined);
    return () => {
      alive = false;
    };
  }, [slug]);

  const move = (e: React.MouseEvent) => {
    const el = card.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--x", `${e.clientX - r.left}px`);
    el.style.setProperty("--y", `${e.clientY - r.top}px`);
  };

  return (
    <Link ref={card} href={`/posts/${slug}`} onMouseMove={move} className="card reveal group relative flex flex-col rounded-2xl p-5" style={{ animationDelay: `${0.05 * index}s` }}>
      <div className="flex items-center gap-2 text-xs text-white/45">
        <time dateTime={date}>{fmt(date)}</time>
        <span aria-hidden>·</span>
        <span>{minutes} min read</span>
      </div>
      <h3 className="mt-2 text-lg font-bold leading-snug text-white transition group-hover:text-lime-300">{title}</h3>
      <p className="mt-2 flex-1 text-sm text-[#deb887]/90">{subtitle}</p>
      <div className="mt-4 flex items-center justify-between text-xs">
        <span className="font-semibold text-lime-300/90">
          Read <span className="inline-block transition group-hover:translate-x-1">→</span>
        </span>
        {views !== null && <span className="text-white/40">{views} views</span>}
      </div>
    </Link>
  );
};

export default PostPreview;
