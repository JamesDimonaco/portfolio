"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { animate, useInView, useMotionValueEvent, useScroll } from "framer-motion";
import { Check, Github, X } from "lucide-react";
import { cn } from "@/lib/utils";

// Keep in step with the `pinned` variant in app/globals.css
const PINNED = "(prefers-reduced-motion: no-preference) and (min-width: 64rem) and (min-height: 500px)";
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
const PLAY_SECONDS = 9;

function useMedia(query: string) {
  return useSyncExternalStore(
    (onChange) => {
      const media = window.matchMedia(query);
      media.addEventListener("change", onChange);
      return () => media.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

/** 0 to 1. Follows the scroll on big screens, and plays by itself on small ones. */
function useDemoProgress(ref: React.RefObject<HTMLElement | null>) {
  const pinned = useMedia(PINNED);
  const reducedMotion = useMedia(REDUCED_MOTION);
  // Starts when the card reaches the middle of the screen, however short the screen is
  const inView = useInView(ref, { margin: "-45% -40%", once: true });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [scrolled, setScrolled] = useState(0);
  const [played, setPlayed] = useState(0);
  const round = (value: number) => Math.round(value * 200) / 200;

  useMotionValueEvent(scrollYProgress, "change", (value) => setScrolled(round(value)));

  useEffect(() => {
    if (pinned || reducedMotion || !inView) return;
    const playback = animate(0, 1, {
      duration: PLAY_SECONDS,
      ease: "linear",
      onUpdate: (value) => setPlayed(round(value)),
    });
    return () => playback.stop();
  }, [pinned, reducedMotion, inView]);

  if (reducedMotion) return 1;
  return pinned ? scrolled : played;
}

/** How far `p` is through the slice from `from` to `to`, as 0 to 1. */
function slice(p: number, from: number, to: number) {
  return Math.min(1, Math.max(0, (p - from) / (to - from)));
}

function typed(text: string, amount: number) {
  return text.slice(0, Math.round(text.length * amount));
}

type Demo = {
  name: string;
  intro: string;
  href: string;
  code?: string;
  /** Each caption lights up once progress reaches `at` */
  captions: { at: number; text: string }[];
  className: string;
  Mock: (props: { p: number }) => React.ReactNode;
};

function DemoPanel({ name, intro, href, code, captions, className, Mock }: Demo) {
  const ref = useRef<HTMLElement>(null);
  const p = useDemoProgress(ref);
  const current = captions.findLastIndex((caption) => p >= caption.at);

  return (
    <section
      ref={ref}
      className={cn("relative max-lg:w-[88%] max-lg:shrink-0 max-lg:snap-center max-lg:rounded-2xl pinned:h-[240vh]", className)}
    >
      <div className="flex py-5 lg:items-center lg:py-20 pinned:sticky pinned:top-0 pinned:h-svh pinned:pt-14 pinned:pb-0">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 lg:grid lg:grid-cols-[2fr_3fr] lg:items-center lg:gap-16 lg:px-6 xl:px-0">
          <div className="space-y-2 lg:space-y-6">
            <div className="flex items-center justify-between lg:justify-start lg:gap-6">
              <h3 className="text-2xl font-extrabold tracking-tight lg:text-6xl">
                <a
                  href={href}
                  target="_blank"
                  rel="noopener"
                  className="rounded-sm underline decoration-2 underline-offset-4 outline-none hover:no-underline focus-visible:ring-[3px] focus-visible:ring-current lg:decoration-4 lg:underline-offset-8"
                >
                  {name}
                </a>
              </h3>
              {code && (
                <a
                  href={code}
                  target="_blank"
                  rel="noopener"
                  aria-label={`${name} code`}
                  className="rounded-md p-1.5 outline-none hover:bg-white/15 focus-visible:ring-[3px] focus-visible:ring-current"
                >
                  <Github className="size-5 lg:size-7" />
                </a>
              )}
            </div>
            <p className="max-w-md text-sm lg:text-xl">{intro}</p>
            {/* Small screens show the current caption only, in a fixed two-line space so the card never changes height */}
            <ol className="max-lg:motion-safe:h-12 text-sm lg:space-y-2 lg:text-lg">
              {captions.map((caption, i) => (
                <li
                  key={caption.text}
                  className={cn(
                    "transition-opacity duration-300",
                    i === current ? "font-bold" : "opacity-60 max-lg:motion-safe:sr-only",
                  )}
                >
                  {caption.text}
                </li>
              ))}
            </ol>
          </div>
          <div aria-hidden="true" className="my-auto min-w-0">
            <Mock p={p} />
          </div>
        </div>
      </div>
    </section>
  );
}

const cards = [
  { name: "RTX 5080 Triple Fan", price: "£1,679", fans: 3, colour: "#26262b" },
  { name: "RTX 5080 Twin Fan", price: "£1,699", fans: 2, colour: "#1f3b63" },
  { name: "RTX 5090 Triple Fan", price: "£6,499", fans: 3, colour: "#57534e" },
];
const DEAL = 1;
const DEAL_PRICE = "£1,599";

function GraphicsCard({ fans, colour }: { fans: number; colour: string }) {
  return (
    <div className="flex h-9 w-fit items-center gap-1 rounded-md px-1.5 lg:h-14 lg:gap-1.5 lg:px-2" style={{ background: colour }}>
      {Array.from({ length: fans }, (_, i) => (
        <span key={i} className="size-5 rounded-full border-[5px] border-white/25 bg-black/40 lg:size-9 lg:border-8" />
      ))}
    </div>
  );
}

function PageAlertMock({ p }: { p: number }) {
  const url = typed("pixelparts.example/graphics-cards", slice(p, 0.02, 0.25));
  const wish = typed("RTX 5080 under £1,600", slice(p, 0.33, 0.55));
  const dropped = p >= 0.7;
  const alerted = p >= 0.8;

  return (
    <div className="relative space-y-3 text-[#14161c] lg:space-y-4">
      <div className="overflow-hidden rounded-xl bg-white shadow-xl">
        <div className="flex items-center justify-between bg-[#ffd12e] px-4 py-2 font-bold lg:py-3 lg:text-lg">
          Pixel Parts
          <span className="text-sm font-normal">Demo shop</span>
        </div>
        <div className="grid grid-cols-3 divide-x divide-black/10">
          {cards.map((card, i) => {
            const isDeal = i === DEAL && dropped;
            return (
              <div key={card.name} className={cn("space-y-2 p-2.5 transition-colors duration-500 lg:p-4", isDeal && "bg-[#dbe5ff]")}>
                <GraphicsCard fans={card.fans} colour={card.colour} />
                <p className="text-xs leading-tight lg:text-sm">{card.name}</p>
                <p className="text-sm font-bold lg:text-lg">
                  {isDeal && <s className="mr-1.5 hidden font-normal opacity-60 sm:inline">{card.price}</s>}
                  {isDeal ? DEAL_PRICE : card.price}
                </p>
              </div>
            );
          })}
        </div>
      </div>
      <div className="grid gap-2.5 rounded-xl bg-white p-4 shadow-xl lg:gap-4 lg:p-6">
        <MockField label="URL to monitor" value={url} typing={p > 0.02 && p < 0.25} />
        <MockField label="What are you looking for?" value={wish} typing={p > 0.33 && p < 0.55} />
      </div>
      <div
        className={cn(
          // Drops in from the top on phones, so it never covers what was asked for
          "absolute inset-x-3 -top-3 rounded-xl bg-[#14161c] px-4 py-2 text-white shadow-2xl transition duration-500 ease-out sm:left-auto sm:right-4 sm:w-80 lg:-bottom-5 lg:top-auto lg:py-4",
          alerted ? "translate-y-0 opacity-100" : "-translate-y-6 opacity-0 lg:translate-y-10",
        )}
      >
        <p className="font-bold">PageAlert</p>
        <p className="text-sm">
          {cards[DEAL].name} is now {DEAL_PRICE}
        </p>
      </div>
    </div>
  );
}

function MockField({ label, value, typing }: { label: string; value: string; typing: boolean }) {
  return (
    <div>
      <p className="mb-1 text-sm font-bold">{label}</p>
      <p className="flex h-9 items-center overflow-hidden whitespace-nowrap rounded-md border border-black/30 px-3 text-sm lg:h-11 lg:text-base">
        {value}
        {typing && <span className="ml-px h-5 w-0.5 bg-current" />}
      </p>
    </div>
  );
}

const attempts = ["freind", "friend", "friend", "friend"];
const word = "friend";
const keyboard = ["qwertyuiop", "asdfghjkl", "zxcvbnm"];

function LexiKeyMock({ p }: { p: number }) {
  const position = p * attempts.length;
  const attempt = Math.min(attempts.length - 1, Math.floor(position));
  // Letters finish three quarters through each attempt, leaving a pause to read the result
  const count = Math.min(word.length, Math.floor((position - attempt) * 8));
  const finished = count === word.length;
  const pressed = finished || count === 0 ? null : attempts[attempt][count - 1];
  const streak = attempt === 0 ? 0 : attempt - 1 + (finished ? 1 : 0);

  return (
    <div className="space-y-5 lg:space-y-8">
      <div className="flex justify-center gap-1.5 lg:gap-2.5">
        {[...word].map((letter, i) => {
          const shown = i < count ? attempts[attempt][i] : "";
          const wrong = shown !== "" && shown !== letter;
          return (
            <span
              key={i}
              className={cn(
                "flex h-14 w-11 items-center justify-center rounded-lg border-2 text-3xl font-bold lg:h-24 lg:w-20 lg:text-6xl",
                shown === "" && "border-white/25",
                shown !== "" && !wrong && "border-[#8fd3ff] text-[#8fd3ff]",
                wrong && "border-[#ff8a7a] text-[#ff8a7a]",
              )}
            >
              {shown}
            </span>
          );
        })}
      </div>
      <div className="flex h-7 items-center justify-center gap-2 text-base lg:text-lg">
        {attempt === 0 ? (
          finished && (
            <>
              <X className="size-5 text-[#ff8a7a]" /> It&apos;s i before e here
            </>
          )
        ) : (
          <>
            {[1, 2, 3].map((n) => (
              <span
                key={n}
                className={cn(
                  "flex size-6 items-center justify-center rounded-full border-2",
                  n <= streak ? "border-[#8fd3ff] bg-[#8fd3ff] text-[#0d1020]" : "border-white/30",
                )}
              >
                {n <= streak && <Check className="size-4" strokeWidth={3} />}
              </span>
            ))}
            <span>{streak} of 3</span>
          </>
        )}
      </div>
      <div className="space-y-1.5 lg:space-y-2.5">
        {keyboard.map((row) => (
          <div key={row} className="flex justify-center gap-1 lg:gap-2">
            {[...row].map((key) => (
              <span
                key={key}
                className={cn(
                  "flex h-10 w-[8.6%] items-center justify-center rounded-md text-base transition duration-150 lg:h-14 lg:text-xl",
                  key === pressed ? "translate-y-0.5 bg-[#8fd3ff] font-bold text-[#0d1020]" : "bg-white/10",
                )}
              >
                {key}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

// Real answers from taxonsync.org/api/v1/translate?input=Bacteroides%20vulgatus, checked 2026-12-26
const oldName = "Bacteroides vulgatus";
const databases = [
  { name: "NCBI", answer: "Phocaeicola vulgatus" },
  { name: "GTDB", answer: "Phocaeicola vulgatus" },
  { name: "SILVA", answer: "Bacteroides vulgatus" },
  { name: "Greengenes2", answer: "Phocaeicola_A vulgatus" },
  { name: "eHOMD", answer: "Phocaeicola vulgatus" },
];

function TaxonSyncMock({ p }: { p: number }) {
  const compared = p >= 0.78;

  return (
    <div className="space-y-4 lg:space-y-6">
      <p className="flex h-12 items-center rounded-md border-2 border-[#4a2f22] bg-white px-4 text-lg italic lg:h-16 lg:text-2xl">
        {typed(oldName, slice(p, 0.02, 0.28))}
        {p < 0.28 && <span className="ml-px h-6 w-0.5 bg-current" />}
      </p>
      <dl className="divide-y divide-[#4a2f22]/20">
        {databases.map((database, i) => {
          const found = p >= 0.36 + i * 0.08;
          const stillOld = database.answer === oldName;
          return (
            <div
              key={database.name}
              className={cn(
                "flex items-baseline justify-between gap-3 px-2 py-2.5 transition-colors duration-500 lg:py-4 lg:text-xl",
                compared && stillOld && "bg-[#f3c9a8]",
              )}
            >
              <dt className="text-sm lg:text-base">{database.name}</dt>
              <dd className={cn("whitespace-nowrap text-sm italic transition-opacity duration-300 lg:text-xl", found ? "opacity-100" : "opacity-0", compared && "font-bold")}>
                {database.answer}
              </dd>
            </div>
          );
        })}
      </dl>
      <p className={cn("text-lg font-bold transition-opacity duration-500 lg:text-2xl", compared ? "opacity-100" : "opacity-0")}>
        One bacterium, three names.
      </p>
    </div>
  );
}

const demos: Demo[] = [
  {
    name: "PageAlert",
    intro: "It checks a web page and messages you when the thing you want turns up.",
    href: "https://pagealert.io",
    code: "https://github.com/JamesDimonaco/PageAlert",
    captions: [
      { at: 0, text: "Paste a link to the page." },
      { at: 0.3, text: "Say what you're after in plain English." },
      { at: 0.66, text: "It messages you on Telegram, Discord or email." },
    ],
    className: "bg-[#2450d0] text-white",
    Mock: PageAlertMock,
  },
  {
    name: "LexiKey",
    intro: "Typing practice for dyslexic people, which I'm building partly so I can type faster.",
    href: "https://www.lexikey.org",
    code: "https://github.com/JamesDimonaco/LexiKey",
    captions: [
      { at: 0, text: "Type words grouped by spelling rule." },
      { at: 0.19, text: "Miss one and it comes back." },
      { at: 0.5, text: "Three in a row and it stops coming back." },
    ],
    className: "bg-[#0d1020] text-white",
    Mock: LexiKeyMock,
  },
  {
    name: "TaxonSync",
    intro: "Bacteria get renamed and the databases don't always agree, so my brother Nicholas and I built this.",
    href: "https://www.taxonsync.org",
    captions: [
      { at: 0, text: "Type an old name." },
      { at: 0.32, text: "It looks the name up in five databases." },
      { at: 0.78, text: "See where they agree and where they don't." },
    ],
    className: "bg-[#fbfbf6] text-[#241711]",
    Mock: TaxonSyncMock,
  },
];

export function ProjectDemos() {
  return (
    <div className="swipe-row mx-0! gap-3">
      {demos.map((demo) => (
        <DemoPanel key={demo.name} {...demo} />
      ))}
    </div>
  );
}
