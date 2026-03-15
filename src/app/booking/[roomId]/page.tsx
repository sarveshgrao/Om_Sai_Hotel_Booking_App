
"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import { ROOMS, Room } from "@/lib/rooms-data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Check, ChevronRight, ArrowLeft, CreditCard, User, Mail, Phone, Calendar, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function BookingPage() {
  const { roomId } = useParams();
  const router = useRouter();
  const { toast } = useToast();
  const [step, setStep] = useState(1);
  const [room, setRoom] = useState<Room | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    checkIn: new Date().toISOString().split('T')[0],
    checkOut: new Date(Date.now() + 86400000).toISOString().split('T')[0],
    guests: "2",
  });

  useEffect(() => {
    const foundRoom = ROOMS.find(r => r.id === roomId);
    if (foundRoom) {
      setRoom(foundRoom);
    }
  }, [roomId]);

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleComplete = async () => {
    setIsLoading(true);
    // Simulate booking process
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsLoading(false);
    
    // In a real app, save to DB. Here we just redirect to success.
    router.push(`/booking/confirmation?room=${room?.name}&price=${room?.price}`);
  };

  if (!room) return null;

  const roomImg = PlaceHolderImages.find(img => img.id === room.imageKey);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-4 py-12 max-w-5xl">
        <div className="mb-12 flex items-center justify-between">
          <Button variant="ghost" onClick={() => router.back()} className="text-muted-foreground hover:text-primary">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Rooms
          </Button>
          
          <div className="flex items-center space-x-2 md:space-x-4">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center">
                <div className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold transition-colors ${
                  step >= s ? "bg-primary text-white" : "bg-muted text-muted-foreground"
                }`}>
                  {step > s ? <Check className="h-4 w-4" /> : s}
                </div>
                {s < 3 && <div className={`h-[2px] w-6 md:w-12 mx-2 ${step > s ? "bg-primary" : "bg-muted"}`} />}
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {step === 1 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-left-4 duration-500">
                <h2 className="text-3xl font-bold text-primary font-headline">Guest Information</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input id="name" className="pl-10 h-11" placeholder="John Doe" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input id="email" type="email" className="pl-10 h-11" placeholder="john@example.com" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input id="phone" className="pl-10 h-11" placeholder="+91 9876543210" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="guests">Number of Guests</Label>
                    <select id="guests" className="flex h-11 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary" value={formData.guests} onChange={(e) => setFormData({...formData, guests: e.target.value})}>
                      <option value="1">1 Person</option>
                      <option value="2">2 Persons</option>
                      <option value="3">3 Persons</option>
                      <option value="4">4 Persons</option>
                    </select>
                  </div>
                </div>
                <Button onClick={handleNext} className="w-full md:w-auto px-12 h-12 bg-primary">
                  Next: Payment <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-left-4 duration-500">
                <h2 className="text-3xl font-bold text-primary font-headline">Secure Payment</h2>
                <Card className="border-none shadow-sm bg-secondary/30">
                  <CardContent className="p-6 space-y-4">
                    <div className="flex items-center space-x-2 text-sm font-medium">
                      <CreditCard className="h-4 w-4 text-primary" />
                      <span>Credit / Debit Card</span>
                    </div>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label>Card Number</Label>
                        <Input placeholder="0000 0000 0000 0000" className="h-11" />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label>Expiry Date</Label>
                          <Input placeholder="MM/YY" className="h-11" />
                        </div>
                        <div className="space-y-2">
                          <Label>CVV</Label>
                          <Input placeholder="***" className="h-11" type="password" />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button variant="outline" onClick={handleBack} className="h-12 px-8">Back</Button>
                  <Button onClick={handleNext} className="h-12 px-12 bg-primary">Review Booking</Button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-left-4 duration-500">
                <h2 className="text-3xl font-bold text-primary font-headline">Review Your Stay</h2>
                <div className="grid gap-6">
                  <div className="flex justify-between p-4 border rounded-lg bg-white">
                    <div className="space-y-1">
                      <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Guest</p>
                      <p className="font-bold">{formData.name || "John Doe"}</p>
                      <p className="text-sm text-muted-foreground">{formData.email}</p>
                    </div>
                    <div className="text-right space-y-1">
                      <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Room</p>
                      <p className="font-bold">{room.name}</p>
                      <p className="text-sm text-muted-foreground">{formData.guests} Guests</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 border rounded-lg bg-white flex items-center space-x-3">
                      <Calendar className="h-5 w-5 text-primary" />
                      <div>
                        <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Check-in</p>
                        <p className="font-bold">{formData.checkIn}</p>
                      </div>
                    </div>
                    <div className="p-4 border rounded-lg bg-white flex items-center space-x-3">
                      <Calendar className="h-5 w-5 text-primary" />
                      <div>
                        <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Check-out</p>
                        <p className="font-bold">{formData.checkOut}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 rounded-lg bg-accent/5 border border-accent/20 space-y-2">
                  <p className="text-sm text-accent font-medium">Hotel Policy & Cancellation</p>
                  <p className="text-xs text-muted-foreground">Free cancellation up to 48 hours before check-in. Non-refundable within 48 hours. By clicking confirm, you agree to our terms of service.</p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <Button variant="outline" onClick={handleBack} disabled={isLoading} className="h-12 px-8">Back</Button>
                  <Button onClick={handleComplete} disabled={isLoading} className="flex-1 h-12 bg-accent hover:bg-accent/90 text-lg font-bold">
                    {isLoading ? <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Confirming...</> : `Confirm Reservation - ₹${room.price}`}
                  </Button>
                </div>
              </div>
            )}
          </div>

          <div className="space-y-6">
            <Card className="border-none shadow-md overflow-hidden bg-white">
              <div className="relative h-48">
                <Image src={roomImg?.imageUrl || ""} alt={room.name} fill className="object-cover" />
              </div>
              <CardHeader>
                <CardTitle className="text-lg">{room.name}</CardTitle>
                <CardDescription>{room.type} Room</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">₹{room.price} x 1 Night</span>
                    <span className="font-medium">₹{room.price}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Taxes & Fees</span>
                    <span className="font-medium">₹{(room.price * 0.18).toFixed(0)}</span>
                  </div>
                  <div className="border-t pt-2 flex justify-between font-bold text-lg text-primary">
                    <span>Total</span>
                    <span>₹{(room.price * 1.18).toFixed(0)}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <div className="bg-secondary/20 p-6 rounded-lg border border-primary/10">
              <h3 className="font-bold text-primary mb-2">Need Assistance?</h3>
              <p className="text-sm text-muted-foreground mb-4">Our concierge is available 24/7 to help with your Shirdi pilgrimage planning.</p>
              <Button variant="link" className="p-0 text-accent font-bold h-auto">+91 1234 567 890</Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
