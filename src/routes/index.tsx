import { createFileRoute } from "@tanstack/react-router";
import { TopNav } from "@/components/restaurant/TopNav";
import { AnnouncementBar } from "@/components/restaurant/AnnouncementBar";
import { Hero } from "@/components/restaurant/Hero";
import { AboutStrip } from "@/components/restaurant/AboutStrip";
import { SignatureDishes } from "@/components/restaurant/SignatureDishes";
import { CustomerReviews } from "@/components/restaurant/CustomerReviews";
import { Footer } from "@/components/restaurant/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Tiffin House — Authentic South Indian Breakfast" },
      {
        name: "description",
        content:
          "Idli, dosa, poori, vada, and pongal — slow-cooked the traditional way. Visit our mini restaurant for an authentic South Indian breakfast.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="min-h-screen bg-background">
      <AnnouncementBar />
      <TopNav />
      <Hero />
      <AboutStrip />
      <SignatureDishes />
      <CustomerReviews />
      <Footer />
    </main>
  );
}
