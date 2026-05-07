import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Search, MapPin, SlidersHorizontal, Map, List, Plus, X, TrendingUp, Locate } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import Navbar from "@/components/Navbar";

const MOCK_LISTINGS = [
  { id: "1", title: "Bushes", price: 20, location: "Sunnyvale, CA", category: "Greenery", seller: "Kelly Wu", initials: "KW", image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&q=80", trending: true },
  { id: "2", title: "Test 2", price: 40, location: "San Jose, CA", category: "Flowers", seller: "Kelly Wu", initials: "KW", image: "https://images.unsplash.com/photo-1490750967868-88df5691cc52?w=400&q=80", trending: true },
  { id: "3", title: "Succulent Collection", price: 15, location: "Portland, OR", category: "Succulents", seller: "Kat Wu", initials: "KW2", image: "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=400&q=80", trending: true, saved: true },
  { id: "4", title: "Lavender Bundles", price: 12.5, location: "Austin, TX", category: "Flowers", seller: "Kat Wu", initials: "KW2", image: "https://images.unsplash.com/photo-1468327768560-75b778cbb551?w=400&q=80", trending: true },
  { id: "5", title: "Potted Ferns", price: 22, location: "San Jose, CA", category: "Greenery", seller: "Kelly Wu", initials: "KW", image: "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=400&q=80", trending: false },
];

function ListingCard({ listing }: { listing: typeof MOCK_LISTINGS[0] }) {
  return (
    <Link to={`/listings/${listing.id}`} className="group block">
      <Card className="overflow-hidden transition-shadow hover:shadow-md">
        <div className="relative aspect-[4/3] overflow-hidden bg-muted">
          <img src={listing.image} alt={listing.title} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
          <span className="absolute left-2 top-2 rounded bg-primary px-2 py-0.5 text-xs font-semibold text-white">
            ${listing.price.toFixed(2)}
          </span>
          {listing.saved && (
            <span className="absolute right-2 top-2 rounded bg-red-500 px-1.5 py-0.5 text-[10px] font-semibold text-white">Save</span>
          )}
        </div>
        <CardContent className="p-3">
          <p className="font-semibold text-sm">{listing.title}</p>
          <p className="mt-0.5 text-xs text-muted-foreground">{listing.location}</p>
          <div className="mt-1.5 flex items-center justify-between">
            <Badge variant="secondary" className="text-[10px]">{listing.category}</Badge>
            <div className="flex items-center gap-1">
              <Avatar className="h-5 w-5">
                <AvatarFallback className="bg-primary text-primary-foreground text-[9px]">{listing.initials}</AvatarFallback>
              </Avatar>
              <span className="text-[11px] text-muted-foreground">{listing.seller}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

export default function Listings() {
  const [searchParams] = useSearchParams();
  const [showBanner, setShowBanner] = useState(true);
  const [viewMode, setViewMode] = useState<"list" | "map">("list");
  const [activeFilters, setActiveFilters] = useState<string[]>(
    searchParams.get("category") ? [`Category: ${searchParams.get("category")}`] : []
  );

  const trending = MOCK_LISTINGS.filter((l) => l.trending);
  const available = MOCK_LISTINGS;

  return (
    <div className="min-h-screen bg-[#f5f7f0]">
      <Navbar />

      {/* Welcome banner */}
      {showBanner && (
        <div className="flex items-center justify-between bg-white px-4 py-2 text-sm shadow-sm">
          <span className="text-muted-foreground">
            Welcome to Garden Gather! Find fresh, locally-sourced plants and flowers from gardeners in your area.
          </span>
          <button onClick={() => setShowBanner(false)} className="ml-4 text-muted-foreground hover:text-foreground">
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      <div className="mx-auto max-w-7xl px-4 py-6">
        {/* Search + filters bar */}
        <div className="flex flex-wrap gap-2">
          <div className="relative flex-1 min-w-48">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search plants..." className="bg-white pl-9" />
          </div>
          <div className="relative flex-1 min-w-40">
            <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Location..." className="bg-white pl-9" />
          </div>
          <Button variant="outline" className="gap-2 bg-white">
            <SlidersHorizontal className="h-4 w-4" /> Filters
          </Button>
        </div>

        {/* Active filter tags */}
        {activeFilters.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-2">
            {activeFilters.map((f) => (
              <Badge key={f} variant="secondary" className="gap-1 pr-1">
                {f}
                <button onClick={() => setActiveFilters((prev) => prev.filter((x) => x !== f))}>
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            ))}
          </div>
        )}

        {/* Title row */}
        <div className="mt-6 flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">Browse Fresh Plants &amp; Flowers</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Discover fresh flowers and plants from local gardeners
            </p>
            <p className="mt-1 text-xs text-muted-foreground">{available.length} results found</p>
          </div>
          <div className="flex items-center gap-2">
            <Button asChild size="sm" className="gap-1.5">
              <Link to="/create-listing">
                <Plus className="h-4 w-4" /> Create Listing
              </Link>
            </Button>
          </div>
        </div>

        {/* View toggle */}
        <div className="mt-4 flex items-center gap-1">
          <Button variant="ghost" size="sm" className="gap-1.5 text-xs">
            <Locate className="h-3.5 w-3.5" /> Geolocate Listings
          </Button>
          <div className="ml-auto flex rounded-md border bg-white">
            <Button
              variant={viewMode === "list" ? "default" : "ghost"}
              size="sm"
              className="rounded-r-none gap-1.5 text-xs"
              onClick={() => setViewMode("list")}
            >
              <List className="h-3.5 w-3.5" /> List
            </Button>
            <Button
              variant={viewMode === "map" ? "default" : "ghost"}
              size="sm"
              className="rounded-l-none gap-1.5 text-xs"
              onClick={() => setViewMode("map")}
            >
              <Map className="h-3.5 w-3.5" /> Map
            </Button>
          </div>
        </div>

        {/* Trending Now */}
        <section className="mt-6">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <TrendingUp className="h-4 w-4 text-primary" />
              <h2 className="font-semibold">Trending Now</h2>
            </div>
            <Button variant="link" size="sm" className="text-xs" asChild>
              <Link to="/listings">View All →</Link>
            </Button>
          </div>
          <p className="mb-3 text-xs text-muted-foreground">Popular items in your area</p>
          <div className="flex gap-3 overflow-x-auto pb-2">
            {trending.map((l) => (
              <div key={l.id} className="w-44 shrink-0">
                <ListingCard listing={l} />
              </div>
            ))}
          </div>
        </section>

        {/* Available listings grid */}
        <section className="mt-8">
          <h2 className="mb-4 font-semibold">{available.length} Available Listings</h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {available.map((l) => (
              <ListingCard key={l.id} listing={l} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
