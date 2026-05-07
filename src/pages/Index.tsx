import { Link } from "react-router-dom";
import { Leaf, Search, Star, ArrowRight, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const categories = [
  {
    name: "Greenery",
    description: "Lush foliage and houseplants",
    image: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=400&q=80",
  },
  {
    name: "Trimmings",
    description: "Fresh cuts and branches",
    image: "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=400&q=80",
  },
  {
    name: "Fresh Flowers",
    description: "Colorful blooms and arrangements",
    image: "https://images.unsplash.com/photo-1490750967868-88df5691cc52?w=400&q=80",
  },
  {
    name: "Succulents",
    description: "Hardy desert beauties",
    image: "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=400&q=80",
  },
];

const gardenerSteps = [
  { step: 1, title: 'Click "List My Surplus Plants"', desc: "Create a free profile and start listing your extra plants, cuttings, or blooms." },
  { step: 2, title: "Add Your Listing", desc: "Upload a photo, write a short description, set your price, and choose pickup times." },
  { step: 3, title: "Connect with Florists", desc: "Get messages from local florists and coordinate pickup via in-app chat." },
  { step: 4, title: "Complete Sale & Get Reviewed", desc: "Hand off your plants and receive a review to build your reputation." },
];

const floristSteps = [
  { step: 1, title: "Browse Local Botanicals", desc: "Search listings by category, freshness, and location to find unique materials." },
  { step: 2, title: "View Listing Details", desc: "See photos, prices, pickup windows, and reviews to make confident choices." },
  { step: 3, title: "Message the Gardener", desc: "Ask questions, confirm availability, or request special cuttings." },
  { step: 4, title: "Pickup & Leave a Review", desc: "Coordinate pickup and leave feedback for your favorite gardeners." },
];

export default function Index() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero */}
      <section className="relative flex min-h-[480px] items-center overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 h-full w-full object-cover"
          src="https://videos.pexels.com/video-files/855142/855142-hd_1920_1080_25fps.mp4"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative mx-auto max-w-7xl px-4 py-16">
          <div className="max-w-lg">
            <h1 className="text-4xl font-bold leading-tight text-white">
              Where Gardeners and Florists Grow Together
            </h1>
            <p className="mt-4 text-base text-white/90">
              Gardeners can turn surplus plants and cuttings into extra income. Florists can
              discover unique, locally-sourced materials for their next stunning design.
            </p>
            <div className="mt-6 flex gap-3">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
                <Link to="/create-listing">List My Surplus Plants</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                <Link to="/listings">Browse Listings</Link>
              </Button>
            </div>
          </div>

          {/* Testimonial card */}
          <div className="absolute right-8 top-1/2 hidden -translate-y-1/2 lg:block">
            <Card className="w-64 shadow-lg">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <Avatar className="h-10 w-10 shrink-0">
                    <AvatarFallback className="bg-primary text-primary-foreground text-xs">SJ</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-xs font-semibold">Sarah Johnson</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      "GardenGather has transformed how I use my garden surplus. Now my extra
                      cuttings generate income instead of going to waste!"
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="border-b py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="text-center">
            <h2 className="text-3xl font-bold">Turn Surplus Into Supply — Here's How</h2>
            <p className="mt-2 text-muted-foreground">
              Simple steps to connect gardeners and florists in our sustainable marketplace
            </p>
          </div>

          {/* Journey tabs */}
          <div className="mt-4 flex justify-center gap-6 border-b">
            {[
              { label: "List Surplus Plants", icon: <Leaf className="h-4 w-4" /> },
              { label: "Message Florists Directly", icon: <CheckCircle className="h-4 w-4" /> },
              { label: "Local Discovery", icon: <Search className="h-4 w-4" /> },
              { label: "Trust & Reviews", icon: <Star className="h-4 w-4" /> },
            ].map((t) => (
              <button
                key={t.label}
                className="flex items-center gap-1.5 border-b-2 border-transparent px-2 pb-3 pt-4 text-sm text-muted-foreground hover:text-foreground"
              >
                {t.icon} {t.label}
              </button>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {/* Gardener journey */}
            <div>
              <div className="mb-6 flex items-center gap-2">
                <Leaf className="h-5 w-5 text-primary" />
                <h3 className="text-lg font-semibold">Gardener Journey</h3>
              </div>
              <p className="mb-4 text-sm text-muted-foreground">Turn your surplus plants into income</p>
              <div className="space-y-4">
                {gardenerSteps.map((s) => (
                  <div key={s.step} className="flex gap-4">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">
                      {s.step}
                    </div>
                    <div>
                      <p className="font-medium text-sm">{s.title}</p>
                      <p className="text-sm text-muted-foreground">{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Florist journey */}
            <div>
              <div className="mb-6 flex items-center gap-2">
                <Search className="h-5 w-5 text-primary" />
                <h3 className="text-lg font-semibold">Florist Journey</h3>
              </div>
              <p className="mb-4 text-sm text-muted-foreground">Source fresh, local materials</p>
              <div className="space-y-4">
                {floristSteps.map((s) => (
                  <div key={s.step} className="flex gap-4">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">
                      {s.step}
                    </div>
                    <div>
                      <p className="font-medium text-sm">{s.title}</p>
                      <p className="text-sm text-muted-foreground">{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Browse by Category */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="text-center text-3xl font-bold">Browse by Category</h2>
          <p className="mt-2 text-center text-muted-foreground">
            Discover fresh, locally-sourced plants and flowers from gardeners in your area
          </p>
          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
            {categories.map((cat) => (
              <Link
                key={cat.name}
                to={`/listings?category=${cat.name.toLowerCase()}`}
                className="group relative overflow-hidden rounded-xl"
              >
                <div className="aspect-[3/4] bg-cover bg-center transition-transform duration-300 group-hover:scale-105"
                  style={{ backgroundImage: `url('${cat.image}')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-0 p-4">
                  <p className="font-semibold text-white">{cat.name}</p>
                  <p className="text-xs text-white/80">{cat.description}</p>
                </div>
              </Link>
            ))}
          </div>
          <p className="mt-4 text-center text-sm text-muted-foreground">
            Click any category to explore available listings
          </p>
        </div>
      </section>

      {/* How It Works bottom */}
      <section className="bg-[#f5f7f0] py-16">
        <div className="mx-auto max-w-7xl px-4 text-center">
          <h2 className="text-3xl font-bold">How It Works</h2>
          <p className="mt-3 text-muted-foreground">
            Our marketplace creates a sustainable ecosystem connecting gardeners with excess
            plants and florists seeking locally sourced materials.
          </p>
          <Button asChild className="mt-6" size="lg">
            <Link to="/listings">
              Get Started <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
