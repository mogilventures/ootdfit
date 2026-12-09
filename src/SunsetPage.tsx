import { Analytics } from "@vercel/analytics/react";
import { Footer } from "./components/Footer";

const REPO_URL = "https://github.com/mogilventures/ootdfit";
const README_SETUP_URL = `${REPO_URL}#run-it-yourself`;

const SETUP_LINES: Array<{ command: string; note?: string }> = [
  { command: `git clone ${REPO_URL}.git` },
  { command: "cd ootdfit && npm install" },
  { command: "npx convex dev --once", note: "creates your Convex deployment" },
  { command: "npx @convex-dev/auth", note: "sets up sign-in keys" },
  { command: "npx convex env set GOOGLE_AI_API_KEY YOUR_GEMINI_API_KEY" },
  { command: "npm run dev" },
];

/**
 * Static page served at ootdfit.com now that the hosted app is shut down.
 * It must not talk to Convex: no client, no queries, no auth.
 */
export function SunsetPage() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-gray-50 to-white select-text">
      <header className="h-14 sm:h-16 flex items-center border-b bg-white/95 shadow-sm px-4 sm:px-6">
        <p className="text-lg sm:text-xl font-bold text-primary">OOTD Collage</p>
      </header>

      <main className="flex-1">
        <div className="max-w-2xl mx-auto px-5 sm:px-6 pt-14 pb-16 sm:pt-20 sm:pb-24">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-gray-900 leading-[1.1] [text-wrap:balance]">
            OOTD Collage is no longer hosted
          </h1>
          <p className="mt-5 text-lg sm:text-xl text-gray-600 leading-relaxed [text-wrap:pretty]">
            It turned an outfit photo into a labeled fashion-collage mood board using Google's Gemini
            image model. The code is open source, so you can still run it with your own keys.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5">
            <a
              href={REPO_URL}
              className="group inline-flex items-center justify-center gap-2.5 self-start min-h-[48px] px-6 py-3 rounded-xl bg-primary text-white text-base font-semibold shadow-[0_1px_2px_rgba(0,0,0,0.12),0_4px_12px_-2px_rgba(74,93,35,0.35)] hover:bg-primary-hover transition-[background-color,transform] duration-150 ease-out active:scale-[0.96] motion-reduce:active:scale-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-primary"
            >
              <GitHubMark />
              Run it yourself — it's open source
            </a>
            <span className="text-sm text-gray-500 font-mono">github.com/mogilventures/ootdfit</span>
          </div>

          <figure className="mt-14 sm:mt-16">
            <div className="grid grid-cols-2 gap-3 sm:gap-5">
              <ExampleImage src="/sunset/before.jpg" label="Before" alt="Mirror selfie of an outfit" />
              <ExampleImage
                src="/sunset/after.jpg"
                label="After"
                alt="Collage of the same outfit with each piece cut out and labeled"
                highlight
              />
            </div>
            <figcaption className="mt-3 text-sm text-gray-500">
              An outfit photo, and the collage OOTD Collage made from it.
            </figcaption>
          </figure>

          <section aria-labelledby="self-host-heading" className="mt-14 sm:mt-16">
            <h2 id="self-host-heading" className="text-2xl font-bold tracking-tight text-gray-900">
              Host your own copy
            </h2>
            <p className="mt-3 text-gray-600 leading-relaxed">
              You need Node.js, a free{" "}
              <a href="https://www.convex.dev/" className={inlineLinkClass}>
                Convex
              </a>{" "}
              account and a Gemini API key from{" "}
              <a href="https://aistudio.google.com/apikey" className={inlineLinkClass}>
                Google AI Studio
              </a>
              . Then run:
            </p>
            <pre
              tabIndex={0}
              aria-label="Setup commands"
              className="mt-4 overflow-x-auto rounded-lg bg-stone-900 p-4 sm:p-5 text-[13px] sm:text-sm leading-7 text-stone-100 font-mono focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <code>
                {SETUP_LINES.map(({ command, note }) => (
                  <span key={command} className="block whitespace-pre">
                    {command}
                    {note ? <span className="text-stone-400">{`  # ${note}`}</span> : null}
                  </span>
                ))}
              </code>
            </pre>
            <p className="mt-4 text-gray-600 leading-relaxed">
              The{" "}
              <a href={README_SETUP_URL} className={inlineLinkClass}>
                README
              </a>{" "}
              explains each step and every environment variable.
            </p>
          </section>
        </div>
      </main>

      <Footer />
      <Analytics />
    </div>
  );
}

const inlineLinkClass =
  "text-primary font-medium underline underline-offset-2 decoration-primary/40 hover:decoration-primary transition-[text-decoration-color] duration-150 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

function ExampleImage({
  src,
  label,
  alt,
  highlight = false,
}: {
  src: string;
  label: string;
  alt: string;
  highlight?: boolean;
}) {
  return (
    <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-stone-100 shadow-[0_1px_2px_rgba(0,0,0,0.06),0_8px_24px_-8px_rgba(0,0,0,0.18)]">
      <img src={src} alt={alt} decoding="async" className="h-full w-full object-cover" />
      <div className="pointer-events-none absolute inset-0 rounded-xl outline outline-1 -outline-offset-1 outline-black/10" />
      <span
        className={`absolute top-3 left-3 rounded-full px-3 py-1 text-xs font-semibold shadow-sm ${
          highlight ? "bg-primary text-white" : "bg-white/90 text-gray-800"
        }`}
      >
        {label}
      </span>
    </div>
  );
}

function GitHubMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" className="h-5 w-5 shrink-0" fill="currentColor">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
    </svg>
  );
}
