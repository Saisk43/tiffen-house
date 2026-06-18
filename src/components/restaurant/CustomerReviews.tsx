import { useState } from "react";
import { Star, Quote } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

type Review = {
  name: string;
  location: string;
  rating: number;
  date: string;
  text: string;
  initials: string;
};

const reviews: Review[] = [
  {
    name: "Priya Ramachandran",
    location: "T. Nagar, Chennai",
    rating: 5,
    date: "2 weeks ago",
    initials: "PR",
    text: "Walking into Anna Tiffin House feels like stepping back into my grandmother's kitchen. The idli is impossibly soft, the sambar has that smoky depth you only get from slow cooking, and the coconut chutney tastes like it was ground fresh that morning — because it was. I've been searching years for a place that respects the craft of South Indian breakfast, and I've finally found it. The ghee roast dosa is now a Sunday ritual for our entire family.",
  },
  {
    name: "Arjun Krishnan",
    location: "Bangalore",
    rating: 5,
    date: "1 month ago",
    initials: "AK",
    text: "Best medu vada in the city, hands down. Crisp shell, fluffy interior, perfectly spiced.",
  },
  {
    name: "Meera Lakshmi",
    location: "Adyar",
    rating: 5,
    date: "3 weeks ago",
    initials: "ML",
    text: "I ordered the ven pongal expecting the usual restaurant version — bland, oily, forgettable. What arrived was something else entirely. Creamy without being heavy, generous with cashews and cracked pepper, finished with a spoon of nei that perfumed the whole bowl. My husband, who claims he 'doesn't like pongal,' finished mine and ordered his own. We're regulars now.",
  },
  {
    name: "Karthik Subramanian",
    location: "Mylapore",
    rating: 4,
    date: "1 week ago",
    initials: "KS",
    text: "Authentic flavors, fair prices, friendly service. The poori kurma combo is exactly what a weekend breakfast should be.",
  },
  {
    name: "Divya Iyer",
    location: "Velachery",
    rating: 5,
    date: "2 months ago",
    initials: "DI",
    text: "What sets this place apart isn't just the food — it's the care. You can tell the batter is fermented properly, the sambar simmered for hours, the chutneys ground fresh. In a city full of shortcuts, Anna Tiffin Room is a quiet rebellion in favor of doing things the right way. Bring cash, come hungry, leave happy.",
  },
  {
    name: "Ravi Shankar",
    location: "Anna Nagar",
    rating: 5,
    date: "5 days ago",
    initials: "RS",
    text: "Filter coffee here is the real deal. Strong, frothy, served in the steel tumbler. Perfect with their crispy dosa.",
  },
];

const CHAR_LIMIT = 180;

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${
            i < rating
              ? "fill-[var(--saffron)] text-[var(--saffron)]"
              : "fill-none text-muted-foreground/30"
          }`}
          aria-hidden
        />
      ))}
    </div>
  );
}

function ReviewCard({ review }: { review: Review }) {
  const [expanded, setExpanded] = useState(false);
  const isLong = review.text.length > CHAR_LIMIT;
  const displayed = expanded || !isLong
    ? review.text
    : review.text.slice(0, CHAR_LIMIT).trimEnd() + "…";

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-[var(--border)] bg-card p-7 shadow-sm transition-shadow duration-300 hover:shadow-xl">
      <Quote
        className="absolute right-5 top-5 h-12 w-12 text-[var(--saffron)]/15"
        aria-hidden
      />

      <StarRating rating={review.rating} />

      <p
        className="mt-5 flex-1 text-[15px] leading-relaxed text-[var(--cocoa)]/85"
        style={{ fontFamily: "var(--font-sans)" }}
      >
        {displayed}
      </p>

      {isLong && (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="mt-3 self-start text-sm font-medium text-[var(--saffron)] underline-offset-4 transition hover:underline"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          {expanded ? "Show less" : "Read more"}
        </button>
      )}

      <div className="mt-6 flex items-center gap-3 border-t border-[var(--border)] pt-5">
        <div
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--saffron)]/15 text-sm font-semibold text-[var(--saffron)]"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          {review.initials}
        </div>
        <div className="min-w-0">
          <div
            className="truncate text-sm font-semibold text-[var(--cocoa)]"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            {review.name}
          </div>
          <div className="truncate text-xs text-muted-foreground">
            {review.location} · {review.date}
          </div>
        </div>
      </div>
    </article>
  );
}

export function CustomerReviews() {
  return (
    <section
      id="reviews"
      className="relative overflow-hidden bg-background py-24 sm:py-32"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-20 right-0 h-72 w-72 rounded-full opacity-20 blur-3xl"
        style={{ background: "var(--leaf)" }}
      />

      <div className="container relative mx-auto max-w-6xl px-6">
        <div className="mb-14 flex flex-col items-center text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--leaf)]/40 bg-[var(--cream)] px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-[var(--leaf)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--leaf)]" />
            Loved by guests
          </span>
          <h2
            className="text-4xl leading-[1.05] tracking-tight text-[var(--cocoa)] sm:text-5xl md:text-6xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            What our{" "}
            <em className="font-medium italic text-[var(--saffron)]">
              regulars
            </em>{" "}
            say
          </h2>

          <div className="mt-6 flex items-center gap-3">
            <StarRating rating={5} />
            <span
              className="text-sm text-muted-foreground"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              <span className="font-semibold text-[var(--cocoa)]">4.9</span> from
              over 1,200 reviews
            </span>
          </div>
        </div>

        <Carousel
          opts={{ align: "start", loop: true }}
          className="w-full"
        >
          <CarouselContent className="-ml-4">
            {reviews.map((review) => (
              <CarouselItem
                key={review.name}
                className="pl-4 sm:basis-1/2 lg:basis-1/3"
              >
                <div className="h-full">
                  <ReviewCard review={review} />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>

          <div className="mt-10 flex items-center justify-center gap-3">
            <CarouselPrevious
              className="static translate-y-0 h-11 w-11 border-[var(--border)] bg-card text-[var(--cocoa)] hover:bg-[var(--saffron)] hover:text-primary-foreground hover:border-[var(--saffron)]"
            />
            <CarouselNext
              className="static translate-y-0 h-11 w-11 border-[var(--border)] bg-card text-[var(--cocoa)] hover:bg-[var(--saffron)] hover:text-primary-foreground hover:border-[var(--saffron)]"
            />
          </div>
        </Carousel>
      </div>
    </section>
  );
}