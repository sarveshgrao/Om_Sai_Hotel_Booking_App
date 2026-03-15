
"use client";

import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { ROOMS } from "@/lib/rooms-data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Wifi, Coffee, Tv, Wind, CheckCircle2 } from "lucide-react";

export default function RoomsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="space-y-2">
            <h1 className="text-4xl font-bold text-primary font-headline">Available Rooms</h1>
            <p className="text-muted-foreground">Discover your perfect stay in the heart of Shirdi.</p>
          </div>
          
          <div className="flex gap-2 flex-wrap">
            <Button variant="outline" className="rounded-full">All Types</Button>
            <Button variant="ghost" className="rounded-full">Deluxe</Button>
            <Button variant="ghost" className="rounded-full">Suite</Button>
            <Button variant="ghost" className="rounded-full">Family</Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ROOMS.map((room) => {
            const imgData = PlaceHolderImages.find(img => img.id === room.imageKey);
            return (
              <Card key={room.id} className="group overflow-hidden border-none shadow-md hover:shadow-xl transition-all duration-300">
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={imgData?.imageUrl || ""}
                    alt={room.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-white/90 text-primary font-bold px-3 py-1 border-none shadow-sm">
                      ₹{room.price}/night
                    </Badge>
                  </div>
                </div>
                
                <CardHeader className="space-y-1">
                  <div className="flex justify-between items-center">
                    <Badge variant="secondary" className="bg-secondary text-primary border-none">
                      {room.type}
                    </Badge>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Users className="h-4 w-4 mr-1" /> Up to {room.capacity} guests
                    </div>
                  </div>
                  <CardTitle className="text-xl font-bold group-hover:text-primary transition-colors">
                    {room.name}
                  </CardTitle>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground text-sm line-clamp-2">
                    {room.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
                    {room.amenities.slice(0, 4).map((amenity, idx) => (
                      <span key={idx} className="flex items-center">
                        <CheckCircle2 className="h-3 w-3 mr-1 text-primary" />
                        {amenity}
                      </span>
                    ))}
                    {room.amenities.length > 4 && (
                      <span className="text-primary font-medium">+{room.amenities.length - 4} more</span>
                    )}
                  </div>
                </CardContent>
                
                <CardFooter className="pt-0 pb-6">
                  <Button className="w-full bg-primary hover:bg-primary/90 text-white font-bold h-11" asChild>
                    <Link href={`/booking/${room.id}`}>Select & Book</Link>
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </main>
    </div>
  );
}
