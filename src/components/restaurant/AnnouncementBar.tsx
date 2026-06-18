export function AnnouncementBar() {
  const message =
    "FRESH BATTER DAILY · DOSA, IDLI, VADA, PONGAL, POORI · OPEN 7AM – 11AM · VISIT US TODAY";
  return (
    <div className="w-full overflow-hidden border-b border-[var(--cocoa)]/15 bg-[var(--cocoa)] py-2 text-[var(--cream)]">
      <div className="flex whitespace-nowrap [animation:announcement_30s_linear_infinite]">
        {Array.from({ length: 4 }).map((_, i) => (
          <span
            key={i}
            className="mx-8 text-xs font-medium uppercase tracking-[0.25em]"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            {message}
          </span>
        ))}
      </div>
    </div>
  );
}
