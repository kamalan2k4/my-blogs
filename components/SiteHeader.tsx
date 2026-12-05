"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

// The light-mode button never gives you light mode: it roasts you instead.
const phrases = [
  "Oh, you really thought light mode was a thing here? That’s adorable 😆. But let’s stick to the dark side—it’s where the real devs hang out! 🌑💻",
  "Did someone say ‘light mode’? 😱 Sorry, we don’t do that here. Only darkness and brilliance—deal with it. 😎🌚",
  "Trying to switch to light mode, huh? 🎨 Sorry, this is a high-class coding zone, not a PowerPoint presentation! 💡🚫",
  "Light mode? Aww, sweet. 😌 But we’re serious developers here, so grab a coffee, embrace the shadows, and let’s get to work! ☕️🌙",
  "Light mode? Really? That’s cute. 😂 But in here, we’re all about the midnight vibes. If you can’t handle it, grab a flashlight! 🔦😎",
  "Oh, so you wanted light mode? 😂 Sorry, but we save the retina-burning for the beginners. Welcome to the shadows! 🌑✨",
  "Light mode? Oh, honey, this is a developer's den, not a Word doc. 🌚 Get cozy with the dark side; we don’t do ‘bright’ here. 😏💼",
  "Just tried to switch to light mode? 😂 Nice try, rookie! Around here, only the bold stick to the dark side. 🌑🕶️",
  "Bright mode? Ouch, that’s amateur hour, my friend. 🌞 Stick with the pros—dark mode is where the magic happens. 🔮😎",
  "Light mode request? 🙄 Sure, and let’s throw in some Comic Sans while we’re at it. Dark mode is the real deal here. 😆🖤",
  "Dude, you’re kidding, right? We’re developers, seriously. Light mode? Nah, we live in the shadows where the real coding magic happens! 😎🌑",
  "Switching to light mode? Brave choice, rookie! 🌞 But the dark side has cookies and code, so maybe stay a while. 🍪🌌",
];

export default function SiteHeader() {
  const [phrase, setPhrase] = useState<string | null>(null);
  return (
    <>
      <nav className="sticky top-0 z-40 -mx-6 mb-2 flex items-center justify-between gap-3 border-b border-white/5 bg-[#0d0c12]/70 px-6 py-3 backdrop-blur-xl">
        <Link href="/" className="group flex items-center gap-2.5">
          <span className="relative inline-flex h-9 w-9 overflow-hidden rounded-full ring-2 ring-lime-300/40 transition group-hover:ring-lime-300">
            <Image src="/profile.jpg" width={36} height={36} alt="" className="object-cover" />
          </span>
          <span className="font-bold tracking-tight">
            <span className="text-gradient">kamal&apos;s</span> <span className="text-white/90">blog</span>
          </span>
        </Link>
        <div className="flex items-center gap-1 text-sm">
          <Link href="/#posts" className="rounded-full px-3 py-1.5 text-white/70 transition hover:bg-white/5 hover:text-white">
            Posts
          </Link>
          <a href="https://kamalan-cs.vercel.app" className="hidden rounded-full px-3 py-1.5 text-white/70 transition hover:bg-white/5 hover:text-white sm:inline">
            Portfolio ↗
          </a>
          <button
            type="button"
            aria-label="Switch to light mode"
            onClick={() => setPhrase(phrases[Math.floor(Math.random() * phrases.length)])}
            className="ml-1 grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/5 text-lg transition hover:rotate-12 hover:border-lime-300/50"
          >
            🌙
          </button>
        </div>
      </nav>

      {phrase && (
        <div role="dialog" aria-modal="true" aria-label="Light mode?" className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-6 backdrop-blur-sm" onClick={() => setPhrase(null)}>
          <div className="pop-in w-full max-w-sm rounded-2xl border border-lime-300/20 bg-[#141319] p-6 text-center shadow-2xl shadow-lime-500/10" onClick={(e) => e.stopPropagation()}>
            <Image src="/roasted.jpg" width={120} height={120} className="mx-auto rounded-full ring-4 ring-amber-300/30" alt="Roasted" />
            <p className="mt-4 text-white/90">{phrase}</p>
            <button type="button" autoFocus onClick={() => setPhrase(null)} className="mt-5 w-full rounded-xl bg-lime-300 px-4 py-2.5 font-semibold text-black transition hover:bg-lime-200">
              Fine, I&apos;ll stay dark 😎
            </button>
          </div>
        </div>
      )}
    </>
  );
}
