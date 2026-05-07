import { Link, useNavigate } from "react-router-dom";
import { Search, Globe, Bell, MessageCircle, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useState } from "react";

interface NavbarProps {
  user?: { initials: string; name: string } | null;
  unreadMessages?: number;
  unreadNotifications?: number;
}

export default function Navbar({ user, unreadMessages = 0, unreadNotifications = 0 }: NavbarProps) {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (search.trim()) navigate(`/listings?q=${encodeURIComponent(search)}`);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white">
      <div className="mx-auto flex h-14 max-w-7xl items-center gap-4 px-4">
        {/* Logo */}
        <Link to="/" className="shrink-0">
          <span className="font-serif text-xl font-bold italic text-primary">
            GardenGather
          </span>
        </Link>

        {/* Explore dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm" className="shrink-0 gap-1 text-sm font-medium">
              Explore <ChevronDown className="h-3.5 w-3.5" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start">
            <DropdownMenuItem asChild>
              <Link to="/listings">Browse All Listings</Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link to="/listings?category=greenery">Greenery</Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link to="/listings?category=flowers">Fresh Flowers</Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link to="/listings?category=trimmings">Trimmings</Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link to="/listings?category=succulents">Succulents</Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Search */}
        <form onSubmit={handleSearch} className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search for plants, flowers, trimmings"
              className="pl-9 text-sm"
            />
          </div>
        </form>

        {/* Location */}
        <Button variant="ghost" size="sm" className="shrink-0 gap-1 text-sm">
          <Globe className="h-4 w-4" />
          <ChevronDown className="h-3.5 w-3.5" />
        </Button>

        {user ? (
          /* Logged-in nav */
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="relative h-9 w-9">
              <Bell className="h-4 w-4" />
              {unreadNotifications > 0 && (
                <Badge className="absolute -right-1 -top-1 h-4 min-w-4 justify-center px-1 text-[10px]">
                  {unreadNotifications}
                </Badge>
              )}
            </Button>
            <Button variant="ghost" size="sm" className="relative gap-1.5 text-sm" asChild>
              <Link to="/messages">
                <MessageCircle className="h-4 w-4" />
                Messages
                {unreadMessages > 0 && (
                  <Badge className="h-4 min-w-4 justify-center px-1 text-[10px]">
                    {unreadMessages}
                  </Badge>
                )}
              </Link>
            </Button>
            <Avatar className="h-8 w-8 cursor-pointer">
              <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                {user.initials}
              </AvatarFallback>
            </Avatar>
            <Button variant="outline" size="sm" className="text-sm">
              Take Tour
            </Button>
          </div>
        ) : (
          /* Logged-out nav */
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" asChild>
              <Link to="/login">Sign In</Link>
            </Button>
            <Button size="sm" asChild>
              <Link to="/login?mode=signup">Sign Up</Link>
            </Button>
          </div>
        )}
      </div>
    </header>
  );
}
