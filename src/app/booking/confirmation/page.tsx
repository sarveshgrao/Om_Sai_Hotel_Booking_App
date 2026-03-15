
"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Printer, Download, MapPin, Calendar, CreditCard, Hotel, Sparkles } from "lucide-react";

export default function ConfirmationPage() {
  const searchParams = useSearchParams();
  const roomName = searchParams.get('room') || "Deluxe Room";
  const roomPrice = searchParams.get('price') || "3500";
  const bookingId = `OSB-${Math.floor(Math.random() * 900000) + 100000}`;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-4 py-16 flex flex-col items-center">
        <div className="max-w-3xl w-full space-y-8 animate-in zoom-in-95 duration-700">
          <div className="text-center space-y-4">
            <div className="mx-auto h-20 w-20 bg-primary/10 rounded-full flex items-center justify-center">
              <CheckCircle className="h-12 w-12 text-primary" />
            </div>
            <h1 className="text-4xl font-bold text-primary font-headline">Booking Confirmed!</h1>
            <p className="text-muted-foreground">Thank you for choosing Om Sai Stays. Your divine retreat awaits.</p>
          </div>

          <Card className="shadow-lg border-none print:shadow-none print:border">
            <CardHeader className="bg-primary text-white flex flex-row items-center justify-between p-6">
              <div className="space-y-1">
                <CardTitle className="text-2xl font-headline">Om Sai Stays - Receipt</CardTitle>
                <p className="text-white/80 text-sm">Booking ID: {bookingId}</p>
              </div>
              <div className="text-right">
                <p className="text-sm opacity-80">Date</p>
                <p className="font-bold">{new Date().toLocaleDateString()}</p>
              </div>
            </CardHeader>
            <CardContent className="p-8 space-y-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pb-8 border-b">
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground font-bold uppercase">Check-in</p>
                  <p className="font-bold">Next Week</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground font-bold uppercase">Check-out</p>
                  <p className="font-bold">Following Day</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground font-bold uppercase">Room</p>
                  <p className="font-bold">{roomName}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground font-bold uppercase">Guests</p>
                  <p className="font-bold">2 Adults</p>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-bold text-primary">Billing Details</h3>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>1 Night Stay</span>
                    <span>₹{roomPrice}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Service Tax (18%)</span>
                    <span>₹{(parseInt(roomPrice) * 0.18).toFixed(0)}</span>
                  </div>
                  <div className="pt-2 border-t flex justify-between font-bold text-xl">
                    <span>Amount Paid</span>
                    <span>₹{(parseInt(roomPrice) * 1.18).toFixed(0)}</span>
                  </div>
                  <div className="flex items-center text-xs text-muted-foreground mt-2">
                    <CreditCard className="h-3 w-3 mr-1" /> Payment completed via Card ending in 4242
                  </div>
                </div>
              </div>

              <div className="p-4 bg-secondary/20 rounded-lg flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-primary mt-0.5" />
                <div className="text-sm">
                  <p className="font-bold text-primary">How to reach us?</p>
                  <p className="text-muted-foreground">Gate No. 2, Near Sai Mandir, Shirdi, Maharashtra 423109.</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex flex-col sm:flex-row gap-4 no-print">
            <Button className="flex-1 h-12 bg-primary" onClick={handlePrint}>
              <Printer className="mr-2 h-4 w-4" /> Print Receipt
            </Button>
            <Button variant="outline" className="flex-1 h-12" asChild>
              <Link href="/dashboard">
                Go to Dashboard
              </Link>
            </Button>
            <Button className="flex-1 h-12 bg-accent hover:bg-accent/90" asChild>
              <Link href="/explore">
                <Sparkles className="mr-2 h-4 w-4" /> Explore Shirdi
              </Link>
            </Button>
          </div>
          
          <div className="text-center no-print">
            <p className="text-sm text-muted-foreground">A confirmation email has been sent to your registered address.</p>
          </div>
        </div>
      </main>
      
      <style jsx global>{`
        @media print {
          .no-print { display: none !important; }
          body { background: white; }
          .container { max-width: 100% !important; margin: 0 !important; padding: 0 !important; }
        }
      `}</style>
    </div>
  );
}
