import { SignatureShowcase } from "./SignatureShowcase";

export function Hero() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[var(--cream)] pt-12 pb-24 sm:pt-16 sm:pb-32"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 right-1/3 h-72 w-72 rounded-full opacity-25 blur-3xl"
        style={{ background: "var(--saffron)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 -left-24 h-80 w-80 rounded-full opacity-20 blur-3xl"
        style={{ background: "var(--leaf)" }}
      />

      <div className="container relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 md:grid-cols-[1.1fr_1fr] md:gap-10 lg:gap-14 xl:gap-20 2xl:max-w-[1440px]">
        {/* Copy */}
        <div className="flex flex-col text-center md:text-left">
          <span className="mx-auto mb-5 inline-flex items-center gap-2 self-center rounded-full border border-[var(--saffron)]/40 bg-background/60 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-[var(--saffron)] backdrop-blur md:mx-0 md:self-start">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--saffron)]" />
            Est. 1998 · Tiffin House
          </span>

          <h1
            className="text-[clamp(2.4rem,9vw,3.4rem)] leading-[1.02] tracking-tight text-[var(--cocoa)] sm:text-[clamp(3rem,7.5vw,4rem)] md:text-[clamp(2.8rem,5.6vw,4rem)] lg:text-[clamp(3.4rem,5.4vw,4.75rem)] xl:text-[clamp(4rem,5.2vw,5.75rem)] 2xl:text-[6.25rem]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            <span className="block whitespace-nowrap">Better breakfast for</span>
            <em className="block whitespace-nowrap font-medium italic text-[var(--saffron)] not-italic-fix">
              Better mornings,
            </em>
            <span className="block whitespace-nowrap">Without overpaying.</span>
          </h1>

          <p
            className="mx-auto mt-6 max-w-md text-lg text-muted-foreground sm:text-xl md:mx-0 md:text-2xl"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            Open daily · 7am – 11am
          </p>

          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center md:justify-start">
            <button
              type="button"
              onClick={() => scrollTo("menu")}
              className="inline-flex items-center justify-center rounded-full bg-[var(--saffron)] px-7 py-3 text-sm font-semibold text-primary-foreground shadow-lg transition hover:opacity-90"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              View Menu
            </button>
            <button
              type="button"
              onClick={() => scrollTo("contact")}
              className="inline-flex items-center justify-center rounded-full border border-[var(--cocoa)]/20 bg-card px-7 py-3 text-sm font-semibold text-[var(--cocoa)] shadow-sm transition hover:bg-[var(--saffron)]/10 hover:border-[var(--saffron)]/40"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              Visit Us
            </button>
          </div>
        </div>

        {/* Showcase */}
        <div className="relative">
          <SignatureShowcase />
        </div>
      </div>
    </section>
  );
}
