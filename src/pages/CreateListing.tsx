import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import {
  Camera, MapPin, DollarSign, Package, Leaf, Plus, X,
  CheckCircle2, ArrowLeft, Upload, Truck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import Navbar from "@/components/Navbar";

const CATEGORIES = [
  { value: "Greenery", label: "Greenery", desc: "Foliage & houseplants" },
  { value: "Trimmings", label: "Trimmings", desc: "Fresh cuts & branches" },
  { value: "Fresh Flowers", label: "Fresh Flowers", desc: "Blooms & arrangements" },
  { value: "Succulents", label: "Succulents", desc: "Hardy desert plants" },
];

const DELIVERY_OPTIONS = [
  { value: "pickup", label: "Pickup Only", icon: <MapPin className="h-4 w-4" /> },
  { value: "delivery", label: "Delivery Only", icon: <Truck className="h-4 w-4" /> },
  { value: "both", label: "Pickup or Delivery", icon: <CheckCircle2 className="h-4 w-4" /> },
];

const PICKUP_DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const UNITS = ["units", "bundles", "pots", "stems", "dozen"];

export default function CreateListing() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [unit, setUnit] = useState("units");
  const [delivery, setDelivery] = useState("pickup");
  const [location, setLocation] = useState("");
  const [pickupDays, setPickupDays] = useState<string[]>([]);
  const [photos, setPhotos] = useState<string[]>([]);
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const toggleDay = (day: string) =>
    setPickupDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );

  const addTag = () => {
    const t = tagInput.trim();
    if (t && !tags.includes(t)) {
      setTags((prev) => [...prev, t]);
      setTagInput("");
    }
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    Array.from(e.target.files || []).forEach((file) => {
      setPhotos((prev) => [...prev, URL.createObjectURL(file)]);
    });
  };

  const previewPrice = price ? `$${parseFloat(price).toFixed(2)}` : "$0.00";

  return (
    <div className="min-h-screen bg-[#f5f7f0]">
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 py-8">
        {/* Header */}
        <div className="mb-6">
          <Link
            to="/listings"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" /> Back to listings
          </Link>
          <h1 className="mt-2 text-2xl font-bold">Create a New Listing</h1>
          <p className="text-sm text-muted-foreground">
            Share your garden surplus with local florists
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* ── Form (2 of 3 cols) ── */}
          <div className="space-y-6 lg:col-span-2">

            {/* Photos */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base">
                  <Camera className="h-4 w-4 text-primary" /> Photos
                </CardTitle>
              </CardHeader>
              <CardContent>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  ref={fileInputRef}
                  className="hidden"
                  onChange={handlePhotoUpload}
                />
                <div className="grid grid-cols-4 gap-3">
                  {photos.map((src, i) => (
                    <div
                      key={i}
                      className="relative aspect-square overflow-hidden rounded-lg border bg-muted"
                    >
                      <img src={src} alt="" className="h-full w-full object-cover" />
                      <button
                        onClick={() => setPhotos((p) => p.filter((_, j) => j !== i))}
                        className="absolute right-1 top-1 rounded-full bg-black/50 p-0.5 text-white hover:bg-black/70"
                      >
                        <X className="h-3 w-3" />
                      </button>
                      {i === 0 && (
                        <span className="absolute bottom-1 left-1 rounded bg-black/50 px-1.5 py-0.5 text-[9px] text-white">
                          Cover
                        </span>
                      )}
                    </div>
                  ))}
                  {photos.length < 8 && (
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="flex aspect-square flex-col items-center justify-center gap-1.5 rounded-lg border-2 border-dashed border-muted-foreground/30 bg-white text-muted-foreground transition-colors hover:border-primary/50 hover:bg-primary/5 hover:text-primary"
                    >
                      <Upload className="h-5 w-5" />
                      <span className="text-[10px] font-medium">Add Photo</span>
                    </button>
                  )}
                </div>
                <p className="mt-2 text-xs text-muted-foreground">
                  Upload up to 8 photos. First photo will be the cover.
                </p>
              </CardContent>
            </Card>

            {/* Details */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base">
                  <Leaf className="h-4 w-4 text-primary" /> Listing Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-1.5">
                  <Label htmlFor="title">Title</Label>
                  <Input
                    id="title"
                    placeholder="e.g. Fresh Lavender Bundles"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    placeholder="Describe your plants — freshness, care tips, what makes them special..."
                    className="min-h-24 resize-none"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Category</Label>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {CATEGORIES.map((cat) => (
                      <button
                        key={cat.value}
                        onClick={() => setCategory(cat.value)}
                        className={`rounded-lg border p-3 text-left transition-colors ${
                          category === cat.value
                            ? "border-primary bg-primary/10 text-primary"
                            : "border-border bg-white hover:border-primary/40 hover:bg-primary/5"
                        }`}
                      >
                        <p className="text-sm font-medium">{cat.label}</p>
                        <p className="text-[11px] text-muted-foreground">{cat.desc}</p>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Tags</Label>
                  <div className="flex gap-2">
                    <Input
                      placeholder="e.g. organic, seasonal"
                      value={tagInput}
                      onChange={(e) => setTagInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          addTag();
                        }
                      }}
                    />
                    <Button type="button" variant="outline" size="icon" onClick={addTag}>
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                  {tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {tags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="gap-1 pr-1">
                          {tag}
                          <button onClick={() => setTags((t) => t.filter((x) => x !== tag))}>
                            <X className="h-3 w-3" />
                          </button>
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Pricing */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base">
                  <DollarSign className="h-4 w-4 text-primary" /> Pricing & Quantity
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="price">Price per unit</Label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
                        $
                      </span>
                      <Input
                        id="price"
                        type="number"
                        min="0"
                        step="0.01"
                        placeholder="0.00"
                        className="pl-7"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="quantity">Quantity available</Label>
                    <Input
                      id="quantity"
                      type="number"
                      min="1"
                      placeholder="e.g. 20"
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Unit type</Label>
                  <div className="flex flex-wrap gap-2">
                    {UNITS.map((u) => (
                      <button
                        key={u}
                        onClick={() => setUnit(u)}
                        className={`rounded-full border px-3 py-1 text-sm capitalize transition-colors ${
                          unit === u
                            ? "border-primary bg-primary text-white"
                            : "border-border bg-white hover:border-primary/50"
                        }`}
                      >
                        {u}
                      </button>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Pickup & Delivery */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base">
                  <Package className="h-4 w-4 text-primary" /> Pickup & Delivery
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Fulfillment method</Label>
                  <div className="grid grid-cols-3 gap-2">
                    {DELIVERY_OPTIONS.map((opt) => (
                      <button
                        key={opt.value}
                        onClick={() => setDelivery(opt.value)}
                        className={`flex flex-col items-center gap-1.5 rounded-lg border p-3 transition-colors ${
                          delivery === opt.value
                            ? "border-primary bg-primary/10 text-primary"
                            : "border-border bg-white hover:border-primary/40"
                        }`}
                      >
                        {opt.icon}
                        <span className="text-center text-xs font-medium">{opt.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="location">Location</Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="location"
                      placeholder="City, State (e.g. Sunnyvale, CA)"
                      className="pl-9"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                    />
                  </div>
                </div>

                {(delivery === "pickup" || delivery === "both") && (
                  <div className="space-y-2">
                    <Label>Available pickup days</Label>
                    <div className="flex flex-wrap gap-2">
                      {PICKUP_DAYS.map((day) => (
                        <button
                          key={day}
                          onClick={() => toggleDay(day)}
                          className={`h-9 w-11 rounded-lg border text-sm font-medium transition-colors ${
                            pickupDays.includes(day)
                              ? "border-primary bg-primary text-white"
                              : "border-border bg-white hover:border-primary/50"
                          }`}
                        >
                          {day}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Actions */}
            <div className="flex gap-3 pb-8">
              <Button size="lg" className="flex-1">
                Publish Listing
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/listings">Cancel</Link>
              </Button>
            </div>
          </div>

          {/* ── Live Preview (1 of 3 cols) ── */}
          <div className="lg:col-span-1">
            <div className="sticky top-20">
              <p className="mb-3 text-sm font-medium text-muted-foreground">Live Preview</p>
              <Card className="overflow-hidden shadow-md">
                <div className="relative aspect-[4/3] bg-muted">
                  {photos[0] ? (
                    <img
                      src={photos[0]}
                      alt="Preview"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full flex-col items-center justify-center gap-2 text-muted-foreground/30">
                      <Camera className="h-10 w-10" />
                      <span className="text-xs">No photo yet</span>
                    </div>
                  )}
                  <span className="absolute left-2 top-2 rounded bg-primary px-2 py-0.5 text-xs font-semibold text-white">
                    {previewPrice}
                  </span>
                </div>
                <CardContent className="p-3">
                  <p className="text-sm font-semibold">
                    {title || <span className="text-muted-foreground/50">Your listing title</span>}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {location || "Location"}
                  </p>
                  <div className="mt-1.5 flex items-center justify-between">
                    <Badge variant="secondary" className={`text-[10px] ${!category && "opacity-40"}`}>
                      {category || "Category"}
                    </Badge>
                    <span className="text-[11px] text-muted-foreground">
                      {quantity ? `${quantity} ${unit}` : "Qty —"}
                    </span>
                  </div>
                  {tags.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1">
                      {tags.slice(0, 3).map((t) => (
                        <span
                          key={t}
                          className="rounded-full bg-muted px-2 py-0.5 text-[10px] text-muted-foreground"
                        >
                          #{t}
                        </span>
                      ))}
                    </div>
                  )}
                  <Separator className="my-2" />
                  <p className="line-clamp-3 text-[11px] text-muted-foreground">
                    {description || "Your description will appear here..."}
                  </p>
                </CardContent>
              </Card>
              <p className="mt-2 text-center text-[11px] text-muted-foreground">
                This is how florists will see your listing
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
