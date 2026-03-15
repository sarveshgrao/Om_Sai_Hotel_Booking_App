
"use client";

import Link from "next/link";
import { Hotel, User, MapPin, History, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center space-x-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-md">
            <Hotel className="h-6 w-6" />
          </div>
          <span className="text-xl font-bold text-primary tracking-tight font-headline">Om Sai Stays</span>
        </Link>
        
        <div className="hidden md:flex items-center space-x-8 text-sm font-medium">
          <Link href="/rooms" className="flex items-center hover:text-primary transition-colors">
            Rooms
          </Link>
          <Link href="/explore" className="flex items-center hover:text-primary transition-colors">
            <Sparkles className="mr-1 h-4 w-4" /> Explore Shirdi
          </Link>
          <Link href="/dashboard" className="flex items-center hover:text-primary transition-colors">
            <History className="mr-1 h-4 w-4" /> Bookings
          </Link>
        </div>

        <div className="flex items-center space-x-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/dashboard">
              <User className="h-5 w-5" />
            </Link>
          </Button>
          <Button className="hidden sm:inline-flex bg-accent hover:bg-accent/90" asChild>
            <Link href="/rooms">Book Now</Link>
          </Button>
        </div>
      </div>
    </nav>
  );
}
