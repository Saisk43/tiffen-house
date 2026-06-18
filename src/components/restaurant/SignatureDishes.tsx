import idliAsset from "@/assets/dish-idli.jpg";
import dosaAsset from "@/assets/dish-dosa.jpg";
import poriAsset from "@/assets/dish-pori.jpg";
import vadaAsset from "@/assets/dish-vada.jpg";
import pongalAsset from "@/assets/dish-pongal.jpg";

const idliImg = idliAsset;
const dosaImg = dosaAsset;
const poriImg = poriAsset;
const vadaImg = vadaAsset;
const pongalImg = pongalAsset;

type Dish = {
  name: string;
  tamil: string;
  description: string;
  price: string;
  image: string;
  tags: string[];
};

const dishes: Dish[] = [
  {
    name: "Idli",
    tamil: "இட்லி",
    description:
      "Pillow-soft steamed rice cakes, fermented overnight and served with coconut chutney and piping-hot sambar.",
    price: "₹60",
    image: idliImg,
    tags: ["Steamed", "Vegan", "Signature"],
  },
  {
    name: "Masala Dosa",
    tamil: "மசாலா தோசை",
    description:
      "Lace-thin golden crepe wrapped around spiced potato masala, griddled in pure ghee on cast iron.",
    price: "₹110",
    image: dosaImg,
    tags: ["Crispy", "Ghee-roast", "Bestseller"],
  },
  {
    name: "Poori",
    tamil: "பூரி",
    description:
      "Hand-rolled wheat breads puffed in hot oil till golden, paired with our slow-cooked potato kurma.",
    price: "₹80",
    image: poriImg,
    tags: ["Fried", "Comfort", "Hearty"],
  },
  {
    name: "Medu Vada",
    tamil: "மெது வடை",
    description:
      "Crisp-edged urad dal donuts with a fluffy heart, scented with black pepper, ginger, and curry leaves.",
    price: "₹70",
    image: vadaImg,
    tags: ["Crispy", "Protein-rich", "Vegan"],
  },
  {
    name: "Ven Pongal",
    tamil: "வெண் பொங்கல்",
    description:
      "Creamy rice and moong dal porridge tempered with cashews, cracked pepper, cumin, and a spoon of ghee.",
    price: "₹90",
    image: pongalImg,
    tags: ["Comfort", "Warm", "Mild"],
  },
];

function DishCard({ dish }: { dish: Dish }) {
  return (
    <article
      tabIndex={0}
      className="group/card relative h-[260px] w-[200px] flex-shrink-0 overflow-hidden rounded-3xl border border-[var(--border)] bg-card shadow-sm transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-2xl hover:z-10 hover:w-[340px] focus:w-[340px] active:w-[340px] sm:h-[320px] sm:w-[240px] sm:hover:w-[420px] sm:focus:w-[420px] sm:active:w-[420px] outline-none"
    >
      <div className="absolute inset-0">
        <img
          src={dish.image}
          alt={`${dish.name} — ${dish.description}`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover/card:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        <div className="absolute right-4 top-4 rounded-full bg-background/95 px-3 py-1.5 text-sm font-semibold text-[var(--cocoa)] shadow-lg backdrop-blur">
          {dish.price}
        </div>
      </div>

      {/* Compact label (visible by default, hidden on hover) */}
      <div className="absolute inset-x-0 bottom-0 p-5 transition-opacity duration-300 group-hover/card:opacity-0 group-focus/card:opacity-0 group-active/card:opacity-0">
        <div
          className="text-[10px] font-medium uppercase tracking-[0.2em] text-white/80"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          {dish.tamil}
        </div>
        <h3
          className="mt-1 text-2xl text-white"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {dish.name}
        </h3>
      </div>

      {/* Expanded details (revealed on hover) */}
      <div className="absolute inset-0 flex flex-col justify-end p-6 opacity-0 transition-opacity duration-500 group-hover/card:opacity-100 group-focus/card:opacity-100 group-active/card:opacity-100">
        <div
          className="text-[10px] font-medium uppercase tracking-[0.2em] text-white/80"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          {dish.tamil}
        </div>
        <h3
          className="mt-1 text-3xl text-white"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {dish.name}
        </h3>
        <p
          className="mt-3 text-sm leading-relaxed text-white/90"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          {dish.description}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {dish.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-medium tracking-wide text-white backdrop-blur"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

export function SignatureDishes() {
  const loop = [...dishes, ...dishes];

  return (
    <section
      id="menu"
      className="relative overflow-hidden bg-[var(--cream)] py-24 sm:py-32"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full opacity-30 blur-3xl"
        style={{ background: "var(--saffron)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-32 -right-20 h-80 w-80 rounded-full opacity-20 blur-3xl"
        style={{ background: "var(--leaf)" }}
      />

      <div className="container relative mx-auto max-w-6xl px-6">
        <div className="mb-16 flex flex-col items-center text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--saffron)]/40 bg-background/60 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-[var(--saffron)] backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--saffron)]" />
            Our Menu
          </span>
          <h2
            className="text-4xl leading-[1.05] tracking-tight text-[var(--cocoa)] sm:text-5xl md:text-6xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Signature{" "}
            <em className="font-medium italic text-[var(--saffron)]">Dishes</em>
          </h2>
          <p
            className="mt-5 max-w-xl text-base text-muted-foreground sm:text-lg"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            Hover any dish to pause the reel and reveal the full story.
          </p>
        </div>
      </div>

      {/* Marquee */}
      <div className="group/reel relative">
        {/* edge fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-20 w-12 bg-gradient-to-r from-[var(--cream)] to-transparent sm:w-24" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-20 w-12 bg-gradient-to-l from-[var(--cream)] to-transparent sm:w-24" />

        <div
          className="marquee-track flex w-max gap-4 px-4 sm:gap-6 sm:px-6"
        >
          {loop.map((dish, idx) => (
            <DishCard key={`${dish.name}-${idx}`} dish={dish} />
          ))}
        </div>
      </div>
    </section>
  );
}
