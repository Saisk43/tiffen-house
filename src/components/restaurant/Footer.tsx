import { Youtube, Instagram, Twitter } from "lucide-react";

const socials = [
  { href: "https://youtube.com", label: "YouTube", Icon: Youtube },
  { href: "https://instagram.com", label: "Instagram", Icon: Instagram },
  { href: "https://twitter.com", label: "Twitter", Icon: Twitter },
];

export function Footer() {
  return (
    <footer className="mt-16 border-t border-[var(--border)] bg-[var(--cream)]">
      <div className="container mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 py-12">
        <span
          className="text-2xl tracking-tight text-[var(--cocoa)]"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Tiffin House
        </span>
        <p
          className="text-center text-sm text-muted-foreground"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          Stay connected. Fresh batter, hot tiffin, every morning.
        </p>
        <div className="flex items-center gap-3">
          {socials.map(({ href, label, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="grid h-11 w-11 place-items-center rounded-full border border-[var(--cocoa)]/15 bg-card text-[var(--cocoa)] transition hover:bg-[var(--saffron)] hover:text-primary-foreground hover:border-[var(--saffron)]"
            >
              <Icon className="h-5 w-5" />
            </a>
          ))}
        </div>
        <div
          className="mt-4 text-xs uppercase tracking-[0.2em] text-muted-foreground"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          © {new Date().getFullYear()} Tiffin House
        </div>
      </div>
    </footer>
  );
}
