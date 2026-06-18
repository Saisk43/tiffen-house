import { useState } from "react";

const tabs = [
  {
    key: "story",
    label: "THE STORY",
    parts: {
      pre: "",
      accent: "",
    post: "Breakfast is part of our everyday life. Tiffin Room was created to bring back that familiar feeling through honest South Indian breakfast.",
    },
  },
  {
    key: "ingredients",
    label: "THE INGREDIENTS",
    parts: {
      pre: "",
      accent: "",
      post: "Great South Indian food depends on the basics done right. We don't believe in overcomplicating recipes or hiding behind heavy masalas.",
    },
  },
  {
    key: "dishes",
    label: "THE DISHES",
    parts: {
      pre: "",
      accent: "",
      post: "Our menu is built around the breakfasts we grew up eating. Simple dishes made with care and served fresh every morning.",
    },
  },
] as const;

export function AboutStrip() {
  const [active, setActive] = useState(0);
  const current = tabs[active];

  return (
    <section
      id="about"
      className="relative border-y border-[var(--border)] bg-[var(--cream)] py-16 sm:py-24"
    >
      <div className="container mx-auto max-w-6xl px-4 sm:px-6">
        {/* Tab pill bar */}
        <div className="mx-auto flex w-full max-w-3xl flex-wrap items-center justify-center gap-1 rounded-full border border-[var(--border)] bg-background p-1.5 shadow-[0_8px_24px_-12px_rgba(60,30,10,0.25)]">
          {tabs.map((t, i) => {
            const isActive = i === active;
            return (
              <button
                key={t.key}
                type="button"
                onClick={() => setActive(i)}
                className={`flex-1 min-w-[110px] rounded-full px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] transition-all duration-300 sm:text-xs ${
                  isActive
                    ? "bg-[var(--saffron)] text-primary-foreground shadow-md"
                    : "text-[var(--cocoa)]/70 hover:text-[var(--cocoa)]"
                }`}
                style={{ fontFamily: "var(--font-sans)" }}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        {/* Content */}
        <div key={current.key} className="mt-12 sm:mt-16 animate-in fade-in slide-in-from-bottom-2 duration-500">
          <h2
            className="mx-auto max-w-6xl text-center leading-[1.02] tracking-tight text-[var(--cocoa)] text-[clamp(2.4rem,9vw,3.4rem)] sm:text-[clamp(3rem,7.5vw,4rem)] md:text-[clamp(2.8rem,5.6vw,4rem)] lg:text-[clamp(3.4rem,5.4vw,4.75rem)] xl:text-[clamp(4rem,5.2vw,5.75rem)] 2xl:text-[6.25rem]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {current.parts.pre && <span className="block">{current.parts.pre}</span>}
            {current.parts.accent && (
              <em className="block font-medium italic text-[var(--saffron)] not-italic-fix">
                {current.parts.accent}
              </em>
            )}
            {current.parts.post && <span className="block">{current.parts.post}</span>}
          </h2>

          {/* Decorative accents */}
          <div className="mt-10 flex items-center justify-center gap-3">
            <span className="h-px w-12 bg-[var(--saffron)]/40" />
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--saffron)]" />
            <span className="h-px w-12 bg-[var(--saffron)]/40" />
          </div>
        </div>
      </div>
    </section>
  );
}
