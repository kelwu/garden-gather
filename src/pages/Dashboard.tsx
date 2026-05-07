import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Plus, TrendingUp, Package, MessageCircle, Star,
  MoreHorizontal, Eye, Pencil, Pause, Trash2, Play,
  ArrowRight, DollarSign, CheckCircle2, Clock, XCircle,
  Leaf,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Navbar from "@/components/Navbar";

const MOCK_USER = { name: "Kelly Wu", initials: "KW" };

const MOCK_STATS = [
  { label: "Total Earnings", value: "$340.00", icon: <DollarSign className="h-4 w-4" />, change: "+$40 this month", positive: true },
  { label: "Active Listings", value: "3", icon: <Package className="h-4 w-4" />, change: "1 paused", positive: null },
  { label: "Unread Messages", value: "5", icon: <MessageCircle className="h-4 w-4" />, change: "2 new today", positive: true },
  { label: "Avg. Rating", value: "4.8", icon: <Star className="h-4 w-4" />, change: "From 12 reviews", positive: true },
];

const MOCK_LISTINGS = [
  {
    id: "1", title: "Bushes", price: 20, category: "Greenery",
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&q=80",
    status: "active", views: 12, orders: 2, quantity: 15,
  },
  {
    id: "2", title: "Test 2", price: 40, category: "Flowers",
    image: "https://images.unsplash.com/photo-1490750967868-88df5691cc52?w=400&q=80",
    status: "active", views: 8, orders: 0, quantity: 5,
  },
  {
    id: "3", title: "Succulent Collection", price: 15, category: "Succulents",
    image: "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=400&q=80",
    status: "paused", views: 24, orders: 5, quantity: 30,
  },
];

const MOCK_ORDERS = [
  { id: "o1", item: "Bushes", buyer: "Petal & Co.", qty: 2, total: 40, status: "pending", time: "2 hours ago" },
  { id: "o2", item: "Test 2", buyer: "Bloom Studio", qty: 1, total: 40, status: "pending", time: "Yesterday" },
  { id: "o3", item: "Succulent Collection", buyer: "Green Thumb Florals", qty: 3, total: 45, status: "completed", time: "3 days ago" },
  { id: "o4", item: "Bushes", buyer: "City Blooms", qty: 1, total: 20, status: "completed", time: "1 week ago" },
  { id: "o5", item: "Succulent Collection", buyer: "Petal & Co.", qty: 2, total: 30, status: "cancelled", time: "2 weeks ago" },
];

const MOCK_MESSAGES = [
  { id: "1", name: "Petal & Co.", initials: "PC", listing: "Bushes", preview: "Hi! Are these still available?", time: "2h ago", unread: true },
  { id: "2", name: "Bloom Studio", initials: "BS", listing: "Test 2", preview: "Can I get 2 of these?", time: "Yesterday", unread: true },
  { id: "3", name: "Green Thumb Florals", initials: "GT", listing: "Succulent Collection", preview: "Thank you, they were perfect!", time: "3d ago", unread: false },
];

const STATUS_CONFIG = {
  active: { label: "Active", color: "bg-emerald-100 text-emerald-700" },
  paused: { label: "Paused", color: "bg-yellow-100 text-yellow-700" },
  pending: { label: "Pending", icon: <Clock className="h-3 w-3" />, color: "bg-yellow-100 text-yellow-700" },
  completed: { label: "Completed", icon: <CheckCircle2 className="h-3 w-3" />, color: "bg-emerald-100 text-emerald-700" },
  cancelled: { label: "Cancelled", icon: <XCircle className="h-3 w-3" />, color: "bg-red-100 text-red-600" },
};

function ListingRow({ listing }: { listing: typeof MOCK_LISTINGS[0] }) {
  const [status, setStatus] = useState(listing.status);
  const cfg = STATUS_CONFIG[status as keyof typeof STATUS_CONFIG];

  return (
    <div className="flex items-center gap-4 py-3">
      <img
        src={listing.image}
        alt={listing.title}
        className="h-14 w-14 shrink-0 rounded-lg object-cover"
      />
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <p className="truncate text-sm font-medium">{listing.title}</p>
          <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium ${cfg.color}`}>
            {cfg.label}
          </span>
        </div>
        <p className="text-xs text-muted-foreground">{listing.category} · ${listing.price.toFixed(2)} / unit · {listing.quantity} available</p>
        <div className="mt-1 flex items-center gap-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1"><Eye className="h-3 w-3" /> {listing.views} views</span>
          <span className="flex items-center gap-1"><Package className="h-3 w-3" /> {listing.orders} orders</span>
        </div>
      </div>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem asChild>
            <Link to={`/listings/${listing.id}`} className="flex items-center gap-2">
              <Eye className="h-3.5 w-3.5" /> View listing
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem className="gap-2">
            <Pencil className="h-3.5 w-3.5" /> Edit
          </DropdownMenuItem>
          <DropdownMenuItem
            className="gap-2"
            onClick={() => setStatus(status === "active" ? "paused" : "active")}
          >
            {status === "active"
              ? <><Pause className="h-3.5 w-3.5" /> Pause listing</>
              : <><Play className="h-3.5 w-3.5" /> Resume listing</>}
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem className="gap-2 text-destructive focus:text-destructive">
            <Trash2 className="h-3.5 w-3.5" /> Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}

function OrderRow({ order }: { order: typeof MOCK_ORDERS[0] }) {
  const cfg = STATUS_CONFIG[order.status as keyof typeof STATUS_CONFIG];
  return (
    <div className="flex items-center gap-3 py-3">
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium truncate">{order.item}</p>
        <p className="text-xs text-muted-foreground">{order.buyer} · {order.qty} unit{order.qty > 1 ? "s" : ""} · {order.time}</p>
      </div>
      <p className="text-sm font-semibold shrink-0">${order.total.toFixed(2)}</p>
      <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium shrink-0 ${cfg.color}`}>
        {"icon" in cfg && cfg.icon} {cfg.label}
      </span>
      {order.status === "pending" && (
        <div className="flex shrink-0 gap-1">
          <Button size="sm" className="h-7 px-2 text-xs">Accept</Button>
          <Button size="sm" variant="outline" className="h-7 px-2 text-xs">Decline</Button>
        </div>
      )}
    </div>
  );
}

export default function Dashboard() {
  const firstName = MOCK_USER.name.split(" ")[0];
  const pendingCount = MOCK_ORDERS.filter((o) => o.status === "pending").length;

  return (
    <div className="min-h-screen bg-[#f5f7f0]">
      <Navbar user={MOCK_USER} unreadMessages={5} unreadNotifications={2} />

      <main className="mx-auto max-w-7xl px-4 py-8">
        {/* Header */}
        <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <Avatar className="h-12 w-12">
              <AvatarFallback className="bg-primary text-primary-foreground">
                {MOCK_USER.initials}
              </AvatarFallback>
            </Avatar>
            <div>
              <h1 className="text-2xl font-bold">Good morning, {firstName} 👋</h1>
              <p className="text-sm text-muted-foreground">Here's what's happening with your garden today.</p>
            </div>
          </div>
          <Button asChild className="gap-2">
            <Link to="/create-listing">
              <Plus className="h-4 w-4" /> New Listing
            </Link>
          </Button>
        </div>

        {/* Stats */}
        <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {MOCK_STATS.map((s) => (
            <Card key={s.label}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-medium text-muted-foreground">{s.label}</p>
                  <span className="text-muted-foreground">{s.icon}</span>
                </div>
                <p className="mt-2 text-2xl font-bold">{s.value}</p>
                <p className={`mt-0.5 text-xs ${s.positive === true ? "text-emerald-600" : s.positive === false ? "text-red-500" : "text-muted-foreground"}`}>
                  {s.change}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main content */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Listings + Orders tabs */}
          <div className="lg:col-span-2">
            <Tabs defaultValue="listings">
              <TabsList className="mb-4 bg-white">
                <TabsTrigger value="listings" className="gap-1.5">
                  <Leaf className="h-3.5 w-3.5" /> My Listings
                </TabsTrigger>
                <TabsTrigger value="orders" className="gap-1.5">
                  <Package className="h-3.5 w-3.5" />
                  Orders
                  {pendingCount > 0 && (
                    <span className="ml-1 rounded-full bg-primary px-1.5 py-0.5 text-[10px] font-semibold text-white">
                      {pendingCount}
                    </span>
                  )}
                </TabsTrigger>
              </TabsList>

              <TabsContent value="listings">
                <Card>
                  <CardHeader className="flex-row items-center justify-between pb-2 pt-4">
                    <CardTitle className="text-sm font-semibold">
                      {MOCK_LISTINGS.length} Listings
                    </CardTitle>
                    <Button asChild variant="ghost" size="sm" className="h-7 gap-1 text-xs">
                      <Link to="/create-listing">
                        <Plus className="h-3.5 w-3.5" /> Add listing
                      </Link>
                    </Button>
                  </CardHeader>
                  <CardContent className="px-4 pb-4">
                    <div className="divide-y">
                      {MOCK_LISTINGS.map((l) => (
                        <ListingRow key={l.id} listing={l} />
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Listing performance */}
                <Card className="mt-4">
                  <CardHeader className="pb-2 pt-4">
                    <CardTitle className="flex items-center gap-2 text-sm font-semibold">
                      <TrendingUp className="h-4 w-4 text-primary" /> Listing Performance
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3 pb-4">
                    {MOCK_LISTINGS.map((l) => (
                      <div key={l.id} className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-medium">{l.title}</span>
                          <span className="text-muted-foreground">{l.views} views</span>
                        </div>
                        <Progress value={(l.views / 30) * 100} className="h-1.5" />
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="orders">
                <Card>
                  <CardHeader className="pb-2 pt-4">
                    <CardTitle className="text-sm font-semibold">Recent Orders</CardTitle>
                  </CardHeader>
                  <CardContent className="px-4 pb-4">
                    <div className="divide-y">
                      {MOCK_ORDERS.map((o) => (
                        <OrderRow key={o.id} order={o} />
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-4 lg:col-span-1">
            {/* Recent messages */}
            <Card>
              <CardHeader className="flex-row items-center justify-between pb-2 pt-4">
                <CardTitle className="text-sm font-semibold">Recent Messages</CardTitle>
                <Button asChild variant="ghost" size="sm" className="h-7 gap-1 text-xs">
                  <Link to="/messages">
                    View all <ArrowRight className="h-3 w-3" />
                  </Link>
                </Button>
              </CardHeader>
              <CardContent className="px-4 pb-4">
                <div className="space-y-3">
                  {MOCK_MESSAGES.map((msg) => (
                    <Link
                      key={msg.id}
                      to={`/messages/${msg.id}`}
                      className="flex items-start gap-3 rounded-lg p-2 hover:bg-muted/50 transition-colors"
                    >
                      <div className="relative shrink-0">
                        <Avatar className="h-8 w-8">
                          <AvatarFallback className="bg-primary/10 text-primary text-xs">
                            {msg.initials}
                          </AvatarFallback>
                        </Avatar>
                        {msg.unread && (
                          <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-primary" />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-1">
                          <p className={`truncate text-xs ${msg.unread ? "font-semibold" : "font-medium"}`}>
                            {msg.name}
                          </p>
                          <p className="shrink-0 text-[10px] text-muted-foreground">{msg.time}</p>
                        </div>
                        <p className="text-[11px] text-muted-foreground">{msg.listing}</p>
                        <p className="truncate text-[11px] text-muted-foreground">{msg.preview}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Earnings summary */}
            <Card>
              <CardHeader className="pb-2 pt-4">
                <CardTitle className="text-sm font-semibold">Earnings This Month</CardTitle>
              </CardHeader>
              <CardContent className="pb-4">
                <p className="text-3xl font-bold text-primary">$40.00</p>
                <p className="mt-0.5 text-xs text-muted-foreground">2 completed orders</p>
                <Separator className="my-3" />
                <div className="space-y-2 text-xs">
                  {[
                    { label: "Bushes", amount: "$20.00" },
                    { label: "Succulent Collection", amount: "$20.00" },
                  ].map((row) => (
                    <div key={row.label} className="flex justify-between text-muted-foreground">
                      <span>{row.label}</span>
                      <span className="font-medium text-foreground">{row.amount}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick actions */}
            <Card>
              <CardHeader className="pb-2 pt-4">
                <CardTitle className="text-sm font-semibold">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-2 gap-2 pb-4">
                {[
                  { label: "New Listing", icon: <Plus className="h-4 w-4" />, to: "/create-listing", variant: "default" as const },
                  { label: "View Profile", icon: <Star className="h-4 w-4" />, to: "/profile", variant: "outline" as const },
                  { label: "Messages", icon: <MessageCircle className="h-4 w-4" />, to: "/messages", variant: "outline" as const },
                  { label: "Browse", icon: <Eye className="h-4 w-4" />, to: "/listings", variant: "outline" as const },
                ].map((action) => (
                  <Button
                    key={action.label}
                    asChild
                    variant={action.variant}
                    size="sm"
                    className="h-10 flex-col gap-1 text-xs"
                  >
                    <Link to={action.to}>
                      {action.icon}
                      {action.label}
                    </Link>
                  </Button>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
