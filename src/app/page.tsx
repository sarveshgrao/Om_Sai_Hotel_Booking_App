
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar as CalendarIcon, Users, MapPin, Star, Sparkles, Hotel } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function Home() {
  const heroImg = PlaceHolderImages.find(img => img.id === 'hero-shirdi');
  
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[80vh] w-full overflow-hidden">
        <Image
          src={heroImg?.imageUrl || ""}
          alt="Shirdi"
          fill
          className="object-cover brightness-50"
          priority
          data-ai-hint="shirdi temple"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="container px-4 text-center text-white space-y-6">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight font-headline animate-in fade-in slide-in-from-bottom-4 duration-1000">
              Spiritual Solace <br />at Om Sai Stays
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-200">
              Experience warm Indian hospitality and peaceful rest just steps away from the Shirdi Sai Baba Temple.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-500">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-lg h-14 px-8" asChild>
                <Link href="/rooms">Check Availability</Link>
              </Button>
              <Button size="lg" variant="outline" className="bg-white/10 backdrop-blur-md border-white/20 text-white hover:bg-white/20 text-lg h-14 px-8" asChild>
                <Link href="/explore">Plan Your Visit</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Search */}
      <section className="container mx-auto px-4 -mt-16 relative z-10">
        <Card className="shadow-xl border-none bg-white/95 backdrop-blur-lg">
          <CardContent className="p-6 md:p-8">
            <form className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="space-y-2">
                <Label htmlFor="checkin" className="flex items-center text-muted-foreground">
                  <CalendarIcon className="mr-2 h-4 w-4" /> Check-in
                </Label>
                <Input type="date" id="checkin" className="h-12 border-muted" defaultValue={new Date().toISOString().split('T')[0]} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="checkout" className="flex items-center text-muted-foreground">
                  <CalendarIcon className="mr-2 h-4 w-4" /> Check-out
                </Label>
                <Input type="date" id="checkout" className="h-12 border-muted" defaultValue={new Date(Date.now() + 86400000).toISOString().split('T')[0]} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="guests" className="flex items-center text-muted-foreground">
                  <Users className="mr-2 h-4 w-4" /> Guests
                </Label>
                <select id="guests" className="flex h-12 w-full rounded-md border border-muted bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary">
                  <option>1 Adult</option>
                  <option selected>2 Adults</option>
                  <option>2 Adults, 1 Child</option>
                  <option>3 Adults</option>
                </select>
              </div>
              <div className="flex items-end">
                <Button className="w-full h-12 text-lg font-bold bg-primary hover:bg-primary/90" type="submit">
                  Search Rooms
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </section>

      {/* Features */}
      <section className="py-24 container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold text-primary font-headline">Why Stay With Us?</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">We provide a serene environment tailored for pilgrims and travelers seeking peace and comfort in Shirdi.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: <MapPin className="h-8 w-8 text-accent" />, title: "Prime Location", desc: "Just 500 meters from the Shirdi Sai Baba Mandir Main Gate." },
            { icon: <Star className="h-8 w-8 text-accent" />, title: "Pilgrim Friendly", desc: "Assistance with Darshan timings and special requirements for senior citizens." },
            { icon: <Sparkles className="h-8 w-8 text-accent" />, title: "Modern Amenities", desc: "Clean rooms, hot water 24/7, high-speed WiFi, and 24h room service." }
          ].map((feature, i) => (
            <Card key={i} className="border-none shadow-sm hover:shadow-md transition-shadow bg-card/50">
              <CardContent className="p-8 text-center space-y-4">
                <div className="mx-auto w-16 h-16 rounded-full bg-secondary flex items-center justify-center">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-primary">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Testimonial / Quote */}
      <section className="bg-secondary py-20 overflow-hidden relative">
        <div className="container mx-auto px-4 text-center max-w-4xl space-y-8 relative z-10">
          <blockquote className="text-2xl md:text-3xl italic text-primary font-medium">
            "I have a simple way of staying. Just believe in me and let things happen as they are. Om Sai Stays reflects this peace perfectly."
          </blockquote>
          <p className="text-muted-foreground">— Frequent Traveler to Shirdi</p>
        </div>
        <div className="absolute top-0 right-0 opacity-10 pointer-events-none">
          <Hotel className="h-64 w-64" />
        </div>
      </section>

      <footer className="mt-auto border-t py-12 bg-white">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Hotel className="h-6 w-6 text-primary" />
              <span className="text-xl font-bold text-primary">Om Sai Stays</span>
            </div>
            <p className="text-sm text-muted-foreground">Premium stay for a divine journey in Shirdi, Maharashtra, India.</p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/rooms" className="hover:text-primary">Our Rooms</Link></li>
              <li><Link href="/explore" className="hover:text-primary">Shirdi Guide</Link></li>
              <li><Link href="/dashboard" className="hover:text-primary">My Bookings</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Support</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="#" className="hover:text-primary">Contact Us</Link></li>
              <li><Link href="#" className="hover:text-primary">FAQs</Link></li>
              <li><Link href="#" className="hover:text-primary">Privacy Policy</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Newsletter</h4>
            <div className="flex gap-2">
              <Input placeholder="Email" className="h-10" />
              <Button className="h-10 bg-accent">Join</Button>
            </div>
          </div>
        </div>
        <div className="container mx-auto px-4 text-center mt-12 pt-8 border-t text-sm text-muted-foreground">
          © 2024 Om Sai Stays Hotel. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
