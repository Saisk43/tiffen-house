import { useEffect, useRef, useState } from "react";
import idliAsset from "@/assets/dish-idli.jpg";
import dosaAsset from "@/assets/dish-dosa.jpg";
import vadaAsset from "@/assets/dish-vada.jpg";

const idliImg = idliAsset;
const dosaImg = dosaAsset;
const vadaImg = vadaAsset;

const dishes = [
  { key: "dosa", name: "Masala Dosa", image: dosaImg },
  { key: "idli", name: "Idli", image: idliImg },
  { key: "vada", name: "Medu Vada", image: vadaImg },
] as const;

export function SignatureShowcase() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const dragState = useRef<{ x: number; dragging: boolean } | null>(null);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // Auto-advance every 5s
  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => {
      setActive((i) => (i + 1) % dishes.length);
    }, 5000);
    return () => clearInterval(t);
  }, [paused, active]);

  // Pointer drag to swipe
  const onPointerDown = (e: React.PointerEvent) => {
    dragState.current = { x: e.clientX, dragging: true };
    setPaused(true);
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onPointerUp = (e: React.PointerEvent) => {
    if (!dragState.current) return;
    const dx = e.clientX - dragState.current.x;
    if (Math.abs(dx) > 40) {
      setActive((i) =>
        dx < 0 ? (i + 1) % dishes.length : (i - 1 + dishes.length) % dishes.length,
      );
    }
    dragState.current = null;
    setTimeout(() => setPaused(false), 1200);
  };

  return (
    <div
      className="relative mx-auto w-[88%] sm:w-full"
      style={{ maxWidth: "clamp(260px, 32vw, 380px)", minWidth: "240px" }}
    >
      <div
        className="relative flex flex-col overflow-hidden border border-[var(--border)] bg-gradient-to-b from-[var(--cream)] to-background ring-1 ring-[var(--border)] shadow-[0_30px_60px_-20px_rgba(60,30,10,0.35)]"
        style={{ borderRadius: "9999px 9999px 1.75rem 1.75rem", aspectRatio: "1 / 1.9" }}
      >
        {/* Curved label */}
        <div className="relative w-full overflow-visible pt-[8%]">
          <svg
            viewBox="0 0 460 240"
            preserveAspectRatio="xMidYMin meet"
            className="mx-auto block h-auto w-[86%] overflow-visible"
            aria-hidden
          >
            <defs>
              <path
                id="topArc"
                d="M 40,210 A 190,190 0 0 1 420,210"
                fill="none"
              />
            </defs>
            <text
              fill="var(--saffron)"
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "24px",
                fontWeight: 800,
                letterSpacing: "0.22em",
              }}
            >
              <textPath href="#topArc" startOffset="50%" textAnchor="middle">
                OUR TOP SELLING
              </textPath>
            </text>
          </svg>
        </div>

        {/* Active dish image */}
        <div
          className="relative mx-auto my-auto flex aspect-square w-[78%] cursor-grab touch-pan-y items-center justify-center active:cursor-grabbing"
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div
            aria-hidden
            className="absolute inset-2 rounded-full"
            style={{
              background:
                "radial-gradient(circle at 50% 45%, color-mix(in oklab, var(--saffron) 18%, transparent), transparent 70%)",
            }}
          />
          {dishes.map((d, i) => (
            <img
              key={d.key}
              src={d.image}
              alt={d.name}
              draggable={false}
              style={{ transitionTimingFunction: "cubic-bezier(0.22,1,0.36,1)", willChange: "opacity, transform, filter" }}
              className={`absolute inset-0 h-full w-full select-none rounded-full object-cover shadow-xl transition-all duration-1000 ${
                i === active
                  ? "scale-100 opacity-100 blur-0 float-y"
                  : "scale-95 opacity-0 blur-sm"
              }`}
            />
          ))}
        </div>

        {/* Selector row */}
        <div className="mt-6 grid grid-cols-3 border-t border-[var(--border)]">
          {dishes.map((d, i) => {
            const isActive = i === active;
            const num = String(i + 1).padStart(2, "0");
            return (
              <button
                key={d.key}
                type="button"
                aria-pressed={isActive}
                onClick={() => {
                  setActive(i);
                  setPaused(true);
                  setTimeout(() => setPaused(false), 1500);
                }}
                className={`group relative flex min-h-[72px] flex-col items-center justify-center gap-1 px-2 py-3 text-[11px] font-semibold uppercase tracking-wider transition-colors ${
                  isActive
                    ? "bg-[var(--saffron)]/10 text-[var(--cocoa)]"
                    : "text-muted-foreground hover:text-[var(--cocoa)]"
                }`}
                style={{ fontFamily: "var(--font-sans)" }}
              >
                <span
                  className="text-base leading-none text-[var(--saffron)]"
                  style={{ fontFamily: "var(--font-display)", fontStyle: "italic" }}
                >
                  {num}
                </span>
                <span className="leading-tight">{d.name}</span>
                <span
                  className={`absolute bottom-0 left-1/2 h-[2px] -translate-x-1/2 bg-[var(--saffron)] transition-all duration-500 ${
                    isActive ? "w-8" : "w-0"
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* CTA */}
        <button
          type="button"
          onClick={() => scrollTo("menu")}
          className="group flex w-full items-center justify-center gap-2 border-t border-[var(--border)] bg-[var(--cream)] py-4 text-sm font-bold uppercase tracking-[0.2em] text-[var(--cocoa)] transition-colors duration-300 ease-out hover:bg-[var(--cocoa)] hover:text-[var(--cream)]"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          <span>Explore Menu</span>
          <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
        </button>
      </div>
    </div>
  );
}
