import { Link } from "react-router-dom";
import { MapPin, Star, Package, MessageCircle, Calendar, BadgeCheck, Leaf, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const MOCK_PROFILE = {
  name: "Kelly Wu",
  initials: "KW",
  role: "Gardener",
  location: "Sunnyvale, CA",
  memberSince: "March 2024",
  bio: "Passionate home gardener with a 400 sq ft backyard bursting with seasonal flowers, herbs, and succulents. I love sharing the abundance of my garden with local florists who can turn them into something beautiful.",
  cover: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1400&q=80",
  stats: { listings: 3, sales: 12, rating: 4.8, reviews: 12 },
  badges: ["Fast Responder", "Top Seller", "Verified"],
};

const MOCK_LISTINGS = [
  {
    id: "1", title: "Bushes", price: 20, category: "Greenery",
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&q=80",
  },
  {
    id: "2", title: "Test 2", price: 40, category: "Flowers",
    image: "https://images.unsplash.com/photo-1490750967868-88df5691cc52?w=400&q=80",
  },
  {
    id: "3", title: "Succulent Collection", price: 15, category: "Succulents",
    image: "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=400&q=80",
  },
];

const MOCK_REVIEWS = [
  {
    id: "r1", reviewer: "Petal & Co.", initials: "PC", rating: 5,
    text: "Kelly's plants were incredibly fresh and exactly as described. The lavender bundles smelled amazing — our customers loved them. Will definitely order again!",
    listing: "Bushes", date: "April 2025",
  },
  {
    id: "r2", reviewer: "Bloom Studio", initials: "BS", rating: 5,
    text: "Super easy to work with, great communication, and the succulents arrived in perfect condition. A+ seller.",
    listing: "Succulent Collection", date: "March 2025",
  },
  {
    id: "r3", reviewer: "Green Thumb Florals", initials: "GT", rating: 4,
    text: "Good variety and fair prices. Pickup was smooth. Would recommend to other florists in the area.",
    listing: "Test 2", date: "February 2025",
  },
];

function StarRating({ rating, size = "sm" }: { rating: number; size?: "sm" | "lg" }) {
  const starSize = size === "lg" ? "h-5 w-5" : "h-3.5 w-3.5";
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          className={`${starSize} ${n <= Math.round(rating) ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground/30"}`}
        />
      ))}
    </div>
  );
}

export default function Profile() {
  const { name, initials, role, location, memberSince, bio, cover, stats, badges } = MOCK_PROFILE;

  return (
    <div className="min-h-screen bg-[#f5f7f0]">
      <Navbar user={{ initials, name }} />

      {/* Cover + Avatar */}
      <div className="relative h-48 bg-cover bg-center md:h-64" style={{ backgroundImage: `url('${cover}')` }}>
        <div className="absolute inset-0 bg-black/30" />
      </div>

      <div className="mx-auto max-w-6xl px-4">
        {/* Avatar row — overlaps cover */}
        <div className="-mt-12 mb-6 flex flex-wrap items-end justify-between gap-4">
          <div className="flex items-end gap-4">
            <Avatar className="h-24 w-24 border-4 border-white shadow-md">
              <AvatarFallback className="bg-primary text-primary-foreground text-2xl font-bold">
                {initials}
              </AvatarFallback>
            </Avatar>
            <div className="pb-1">
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold">{name}</h1>
                <BadgeCheck className="h-5 w-5 text-primary" />
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" /> {location}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" /> Member since {memberSince}
                </span>
              </div>
            </div>
          </div>
          <Button asChild className="gap-2 mb-1" size="sm">
            <Link to="/messages">
              <MessageCircle className="h-4 w-4" /> Message Seller
            </Link>
          </Button>
        </div>

        {/* Body */}
        <div className="grid grid-cols-1 gap-6 pb-12 lg:grid-cols-3">
          {/* Main — listings + reviews */}
          <div className="space-y-6 lg:col-span-2">

            {/* Active listings */}
            <Card>
              <CardHeader className="pb-3 pt-4">
                <CardTitle className="flex items-center gap-2 text-base">
                  <Leaf className="h-4 w-4 text-primary" /> Active Listings
                  <Badge variant="secondary" className="ml-auto text-xs">{MOCK_LISTINGS.length}</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="pb-4">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {MOCK_LISTINGS.map((listing) => (
                    <Link
                      key={listing.id}
                      to={`/listings/${listing.id}`}
                      className="group overflow-hidden rounded-lg border bg-white transition-shadow hover:shadow-md"
                    >
                      <div className="relative aspect-[4/3] overflow-hidden">
                        <img
                          src={listing.image}
                          alt={listing.title}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        <span className="absolute left-2 top-2 rounded bg-primary px-2 py-0.5 text-xs font-semibold text-white">
                          ${listing.price.toFixed(2)}
                        </span>
                      </div>
                      <div className="p-2.5">
                        <p className="text-sm font-medium">{listing.title}</p>
                        <Badge variant="secondary" className="mt-1 text-[10px]">{listing.category}</Badge>
                      </div>
                    </Link>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Reviews */}
            <Card>
              <CardHeader className="pb-3 pt-4">
                <CardTitle className="flex items-center gap-2 text-base">
                  <Star className="h-4 w-4 text-primary" /> Reviews
                  <Badge variant="secondary" className="ml-auto text-xs">{stats.reviews}</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="pb-4">
                {/* Summary */}
                <div className="mb-4 flex items-center gap-4 rounded-lg bg-[#f5f7f0] p-4">
                  <div className="text-center">
                    <p className="text-4xl font-bold text-primary">{stats.rating}</p>
                    <StarRating rating={stats.rating} size="lg" />
                    <p className="mt-1 text-xs text-muted-foreground">{stats.reviews} reviews</p>
                  </div>
                  <Separator orientation="vertical" className="h-16" />
                  <div className="flex-1 space-y-1.5">
                    {[5, 4, 3].map((star) => {
                      const count = star === 5 ? 9 : star === 4 ? 2 : 1;
                      return (
                        <div key={star} className="flex items-center gap-2 text-xs">
                          <span className="w-3 text-muted-foreground">{star}</span>
                          <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                            <div
                              className="h-full rounded-full bg-yellow-400"
                              style={{ width: `${(count / stats.reviews) * 100}%` }}
                            />
                          </div>
                          <span className="w-4 text-right text-muted-foreground">{count}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Individual reviews */}
                <div className="divide-y">
                  {MOCK_REVIEWS.map((review) => (
                    <div key={review.id} className="py-4 first:pt-0 last:pb-0">
                      <div className="flex items-start gap-3">
                        <Avatar className="h-8 w-8 shrink-0">
                          <AvatarFallback className="bg-primary/10 text-primary text-xs">
                            {review.initials}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <p className="text-sm font-medium">{review.reviewer}</p>
                            <p className="text-xs text-muted-foreground">{review.date}</p>
                          </div>
                          <div className="mt-0.5 flex items-center gap-2">
                            <StarRating rating={review.rating} />
                            <span className="text-[11px] text-muted-foreground">re: {review.listing}</span>
                          </div>
                          <p className="mt-2 text-sm text-muted-foreground">{review.text}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-4 lg:col-span-1">

            {/* Stats */}
            <Card>
              <CardContent className="grid grid-cols-2 divide-x divide-y p-0">
                {[
                  { label: "Listings", value: stats.listings, icon: <Leaf className="h-4 w-4 text-primary" /> },
                  { label: "Total Sales", value: stats.sales, icon: <ShoppingBag className="h-4 w-4 text-primary" /> },
                  { label: "Rating", value: stats.rating, icon: <Star className="h-4 w-4 text-primary" /> },
                  { label: "Reviews", value: stats.reviews, icon: <Package className="h-4 w-4 text-primary" /> },
                ].map((s) => (
                  <div key={s.label} className="flex flex-col items-center gap-1 p-4">
                    {s.icon}
                    <p className="text-xl font-bold">{s.value}</p>
                    <p className="text-xs text-muted-foreground">{s.label}</p>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* About */}
            <Card>
              <CardHeader className="pb-2 pt-4">
                <CardTitle className="text-sm font-semibold">About</CardTitle>
              </CardHeader>
              <CardContent className="pb-4">
                <p className="text-sm text-muted-foreground leading-relaxed">{bio}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  <Badge variant="secondary" className="text-xs">
                    <Leaf className="mr-1 h-3 w-3" /> {role}
                  </Badge>
                </div>
              </CardContent>
            </Card>

            {/* Badges */}
            <Card>
              <CardHeader className="pb-2 pt-4">
                <CardTitle className="text-sm font-semibold">Badges</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2 pb-4">
                {badges.map((badge) => (
                  <div
                    key={badge}
                    className="flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/5 px-3 py-1"
                  >
                    <BadgeCheck className="h-3.5 w-3.5 text-primary" />
                    <span className="text-xs font-medium text-primary">{badge}</span>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* CTA */}
            <Button asChild className="w-full gap-2" size="lg">
              <Link to="/messages">
                <MessageCircle className="h-4 w-4" /> Message {name.split(" ")[0]}
              </Link>
            </Button>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
