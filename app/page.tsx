import Image from "next/image";
import getPostMetadata from "../components/getPostMetadata";
import PostList from "../components/PostList";

const HomePage = () => {
  const posts = getPostMetadata();
  const minutes = posts.reduce((a, p) => a + p.minutes, 0);
  return (
    <>
      <header className="relative py-14 text-center sm:py-20">
        <div className="relative mx-auto h-36 w-36">
          <span aria-hidden className="ring-spin absolute -inset-1.5 rounded-full" />
          <Image src="/profile.jpg" width={144} height={144} priority className="relative h-36 w-36 rounded-full border-4 border-[#0d0c12] object-cover" alt="Kamal" />
          <span aria-hidden className="float absolute -right-3 -bottom-1 rounded-full bg-[#141319] px-2 py-1 text-xl shadow-lg">💻</span>
        </div>
        <h1 className="reveal mt-7 text-4xl font-extrabold tracking-tight sm:text-6xl">
          <span className="text-gradient">kamal&apos;s</span> blog
        </h1>
        <p className="reveal mt-3 text-lg text-white/70" style={{ animationDelay: "0.12s" }}>
          🤟 Coding stories, deep dives and the occasional TLE tragedy.
        </p>

        <dl className="reveal mx-auto mt-8 grid max-w-md grid-cols-3 gap-3" style={{ animationDelay: "0.24s" }}>
          {[
            [posts.length, "posts"],
            [minutes, "min of reading"],
            ["∞", "cups of coffee"],
          ].map(([n, l]) => (
            <div key={String(l)} className="rounded-2xl border border-white/5 bg-white/[0.03] px-2 py-3">
              <dt className="sr-only">{l}</dt>
              <dd className="text-2xl font-bold text-lime-300">{n}</dd>
              <dd className="text-xs text-white/50">{l}</dd>
            </div>
          ))}
        </dl>

        <details className="reveal group mx-auto mt-8 max-w-xl rounded-2xl border border-white/5 bg-white/[0.03] p-4 text-left text-[#deb887]" style={{ animationDelay: "0.36s" }}>
          <summary className="flex cursor-pointer list-none items-center justify-between font-semibold text-white/85">
            👋 About me
            <span className="text-white/40 transition group-open:rotate-45">+</span>
          </summary>
          <p className="mt-3 leading-relaxed">
            Hey there, I’m Kamal! 🤘 A tech enthusiast with a knack for sharing my mostly silly (and occasionally brilliant 🤯) discoveries in the coding world. This blog is my playground, where I spill the beans on what I’m learning—whether it’s the basics, the latest tech, or random tidbits that might make you go, “Wait, that’s a thing?” 😅
          </p>
          <p className="mt-3 leading-relaxed">
            Here, you’ll find a mix of flexing, cheeky jokes, and even the occasional “mokka” humor to keep things real. Coding is fun, and I write these posts with that same energy! So if you’re having a rough day, stop by—you’ll either walk away grinning or at least wondering, “What was that?!” 😜
          </p>
          <p className="mt-3 leading-relaxed">Stick around, laugh a little, learn a lot, and remember: coding is fun, and so is reading about it here! 🎉</p>
        </details>
      </header>

      <PostList posts={posts} />
    </>
  );
};

export default HomePage;
