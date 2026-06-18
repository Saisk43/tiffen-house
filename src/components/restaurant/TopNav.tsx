import { useEffect, useState } from "react";
import { User, ShoppingBag, MousePointer2, Menu as MenuIcon, X } from "lucide-react";

const leftLinks = [
  { href: "#menu", label: "Menu" },
  { href: "#about", label: "About" },
];

const CURSORS = [
  { key: "off", label: "Default" },
  { key: "chili", label: "Chili" },
  { key: "dosa", label: "Dosa" },
  { key: "coffee", label: "Coffee" },
] as const;

export function TopNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [cursorIdx, setCursorIdx] = useState(0);
  const [burst, setBurst] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const cls = CURSORS.map((c) => `fun-cursor-${c.key}`);
    document.body.classList.remove(...cls);
    const active = CURSORS[cursorIdx].key;
    if (active !== "off") document.body.classList.add(`fun-cursor-${active}`);
    return () => {
      document.body.classList.remove(...cls);
    };
  }, [cursorIdx]);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const id = href.slice(1);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      history.replaceState(null, "", href);
    }
    setOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-[var(--border)] bg-background/85 backdrop-blur-md shadow-sm"
          : "bg-background/60 backdrop-blur"
      }`}
    >
      <div className="container mx-auto grid h-16 max-w-6xl grid-cols-[auto_1fr_auto] items-center gap-2 px-4 sm:px-6">
        {/* Left: Menu + About (desktop) / Hamburger (mobile) */}
        <div className="flex items-center">
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-full border border-[var(--border)] bg-card text-[var(--cocoa)] md:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <MenuIcon className="h-4 w-4" />}
          </button>
          <nav className="hidden items-center gap-1 md:flex">
            {leftLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={(e) => handleClick(e, l.href)}
                className="rounded-full px-4 py-2 text-sm font-medium text-[var(--cocoa)]/80 transition hover:bg-[var(--saffron)]/10 hover:text-[var(--saffron)]"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                {l.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Middle: brand */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="justify-self-center text-base sm:text-lg tracking-tight text-[var(--cocoa)] whitespace-nowrap"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Tiffin House
        </a>

        {/* Right: login, cart, cursor toggle */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            aria-label="Log in"
            className="hidden sm:inline-flex items-center gap-2 rounded-full border border-[var(--cocoa)]/15 bg-card px-3 py-2 text-xs font-semibold uppercase tracking-wider text-[var(--cocoa)] transition hover:bg-[var(--saffron)]/10"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            <User className="h-4 w-4" />
            Log in
          </button>
          <button
            type="button"
            aria-label="Log in"
            className="grid h-10 w-10 place-items-center rounded-full border border-[var(--cocoa)]/15 bg-card text-[var(--cocoa)] sm:hidden"
          >
            <User className="h-4 w-4" />
          </button>

          <button
            type="button"
            aria-label="Cart"
            className="relative grid h-10 w-10 place-items-center rounded-full border border-[var(--cocoa)]/15 bg-card text-[var(--cocoa)] transition hover:bg-[var(--saffron)]/10"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="absolute -top-1 -right-1 grid h-4 w-4 place-items-center rounded-full bg-[var(--saffron)] text-[10px] font-bold text-primary-foreground">
              0
            </span>
          </button>

          <div className="ml-1 pl-1.5 border-l border-[var(--cocoa)]/15">
            <button
              type="button"
              onClick={() => {
                setCursorIdx((i) => (i + 1) % CURSORS.length);
                setBurst((b) => b + 1);
              }}
              aria-label={`Cursor: ${CURSORS[cursorIdx].label}. Click to change.`}
              title={`Cursor: ${CURSORS[cursorIdx].label} — click to cycle`}
              className={`relative grid h-10 w-10 place-items-center rounded-xl border-2 transition ${
                cursorIdx > 0
                  ? "border-[var(--saffron)] bg-[var(--saffron)]/15 text-[var(--saffron)]"
                  : "border-dashed border-[var(--cocoa)]/30 bg-transparent text-[var(--cocoa)] hover:bg-[var(--saffron)]/10"
              }`}
            >
              {/* click burst lines above arrow */}
              <span
                key={burst}
                aria-hidden
                className="pointer-events-none absolute left-1/2 top-0 click-burst"
              >
                <svg width="18" height="10" viewBox="0 0 18 10" fill="none">
                  <path d="M3 8 L1 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  <path d="M9 7 L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  <path d="M15 8 L17 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </span>
              <MousePointer2 className="h-4 w-4" />
              <span className="absolute -bottom-1 -right-1 grid h-4 min-w-4 px-1 place-items-center rounded-full bg-[var(--cocoa)] text-[9px] font-bold text-[var(--cream)]">
                {cursorIdx}
              </span>
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="border-t border-[var(--border)] bg-background/95 backdrop-blur md:hidden">
          <nav className="container mx-auto flex max-w-6xl flex-col px-6 py-3">
            {leftLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={(e) => handleClick(e, l.href)}
                className="rounded-lg px-3 py-3 text-base font-medium text-[var(--cocoa)] hover:bg-[var(--saffron)]/10"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                {l.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
