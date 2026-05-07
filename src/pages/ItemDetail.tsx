import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Heart, MapPin, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ItemDetail() {
  const { id } = useParams();
  const [saved, setSaved] = useState(false);

  // Placeholder data — replace with Supabase fetch using id
  const listing = {
    id,
    title: "Bushes",
    price: 20,
    location: "Sunnyvale, CA",
    category: "Greenery",
    description: "I have a lot of extra bushes.",
    quantity: 15,
    deliveryOptions: "Pickup Or Delivery",
    seller: { name: "Seller", since: "Nick", initials: "SE" },
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80",
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 py-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {/* Image */}
          <div className="relative">
            <img
              src={listing.image}
              alt={listing.title}
              className="w-full rounded-xl object-cover aspect-square"
            />
            <button
              onClick={() => setSaved(!saved)}
              className="absolute left-3 top-3 rounded-md bg-white/90 px-2 py-1 text-xs font-medium shadow hover:bg-white"
            >
              {saved ? "❤️ Saved" : "Save"}
            </button>
          </div>

          {/* Details */}
          <div className="space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-2xl font-bold">{listing.title}</h1>
                <div className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-3.5 w-3.5" />
                  {listing.location}
                  <Badge variant="secondary" className="ml-1">{listing.category}</Badge>
                </div>
              </div>
              <span className="rounded-lg bg-primary px-4 py-1.5 text-lg font-bold text-white">
                ${listing.price.toFixed(2)}
              </span>
            </div>

            <div className="rounded-lg border p-4 space-y-3">
              <div>
                <p className="text-sm font-medium">Description</p>
                <p className="mt-1 text-sm text-muted-foreground">{listing.description}</p>
              </div>
              <Separator />
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="font-medium">Quantity Available</p>
                  <p className="text-muted-foreground">{listing.quantity} units</p>
                </div>
                <div>
                  <p className="font-medium">Delivery Options</p>
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <Truck className="h-3.5 w-3.5" />
                    {listing.deliveryOptions}
                  </div>
                </div>
              </div>
              <Separator />
              <div>
                <p className="text-sm font-medium">Seller Information</p>
                <div className="mt-2 flex items-center gap-2">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                      {listing.seller.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-medium">{listing.seller.name}</p>
                    <p className="text-xs text-muted-foreground">Member since {listing.seller.since}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-lg border p-4">
              <p className="text-sm font-semibold">Important Information</p>
              <ul className="mt-2 space-y-1 text-sm text-muted-foreground list-disc list-inside">
                <li>Meet in a public place for pickup transactions</li>
                <li>Inspect plants carefully before completing purchase</li>
                <li>Contact the seller with any questions before buying</li>
              </ul>
            </div>

            <div className="flex gap-3">
              <Button className="flex-1">Purchase</Button>
              <Button variant="outline" className="flex-1" asChild>
                <Link to="/messages">Contact Seller</Link>
              </Button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
