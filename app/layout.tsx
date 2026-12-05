import Script from "next/script";
import SiteHeader from "../components/SiteHeader";
import "../styles/globals.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body>
        {/* Plausible Analytics */}
        <Script async src="https://plausible.io/js/pa-Vb2Is6ehl8_kGyF11joqo.js" />
        <Script id="plausible-init" strategy="afterInteractive">
          {`
            window.plausible = window.plausible || function() {
              (plausible.q = plausible.q || []).push(arguments)
            };
            plausible.init = plausible.init || function(i) {
              plausible.o = i || {};
            };
            plausible.init();
          `}
        </Script>
        {/* Slow aurora behind everything. */}
        <div aria-hidden className="aurora" />
        <div className="relative mx-auto max-w-3xl px-6">
          <SiteHeader />
          {children}
          <footer className="mt-20 flex flex-col items-center gap-3 border-t border-white/5 py-8 text-sm text-white/50 sm:flex-row sm:justify-between">
            <p>
              Designed by <span className="text-gradient font-semibold">kamal</span> · written with way too much coffee ☕
            </p>
            <div className="flex gap-4">
              <a className="hover:text-lime-300" href="https://kamalan-cs.vercel.app">
                Portfolio
              </a>
              <a className="hover:text-lime-300" href="https://github.com/kamalan2k4">
                GitHub
              </a>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
