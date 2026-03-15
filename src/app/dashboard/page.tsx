
"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { History, Calendar, Settings, LogOut, ChevronRight, MapPin, XCircle, Edit } from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
  const bookings = [
    { id: "OSB-123456", room: "Executive Deluxe Room", date: "Dec 15 - 17, 2024", status: "Upcoming", price: "7,000" },
    { id: "OSB-987654", room: "Standard Serenity Room", date: "Oct 20 - 21, 2024", status: "Completed", price: "2,200" },
    { id: "OSB-456123", room: "Om Sai Royal Suite", date: "Aug 10 - 13, 2024", status: "Cancelled", price: "16,500" }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <Card className="border-none shadow-sm overflow-hidden bg-white">
              <div className="h-24 bg-primary relative">
                <div className="absolute -bottom-10 left-6 h-20 w-20 rounded-full border-4 border-white bg-accent flex items-center justify-center text-white font-bold text-2xl">
                  JD
                </div>
              </div>
              <CardHeader className="pt-12">
                <CardTitle>John Doe</CardTitle>
                <CardDescription>john.doe@example.com</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <div className="flex flex-col">
                  <Button variant="ghost" className="justify-start rounded-none px-6 py-6 h-auto text-primary border-l-4 border-primary bg-primary/5">
                    <History className="mr-3 h-5 w-5" /> My Bookings
                  </Button>
                  <Button variant="ghost" className="justify-start rounded-none px-6 py-6 h-auto hover:bg-primary/5 transition-colors">
                    <Settings className="mr-3 h-5 w-5" /> Account Settings
                  </Button>
                  <Button variant="ghost" className="justify-start rounded-none px-6 py-6 h-auto text-destructive hover:bg-destructive/5 transition-colors">
                    <LogOut className="mr-3 h-5 w-5" /> Sign Out
                  </Button>
                </div>
              </CardContent>
            </Card>

            <div className="p-6 rounded-lg bg-accent/10 border border-accent/20">
              <h4 className="font-bold text-accent mb-2">Member Rewards</h4>
              <p className="text-sm text-muted-foreground mb-4">You're 2 stays away from a free room upgrade!</p>
              <div className="w-full bg-accent/20 h-2 rounded-full overflow-hidden">
                <div className="bg-accent h-full w-2/3"></div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-8">
            <div className="flex justify-between items-end">
              <div className="space-y-1">
                <h1 className="text-3xl font-bold text-primary font-headline">Booking Dashboard</h1>
                <p className="text-muted-foreground">Manage your upcoming and past spiritual journeys.</p>
              </div>
              <Button className="bg-primary" asChild>
                <Link href="/rooms">Book New Stay</Link>
              </Button>
            </div>

            <Tabs defaultValue="all" className="w-full">
              <TabsList className="bg-secondary/50 p-1 mb-6">
                <TabsTrigger value="all" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">All Bookings</TabsTrigger>
                <TabsTrigger value="upcoming" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">Upcoming</TabsTrigger>
                <TabsTrigger value="completed" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">Completed</TabsTrigger>
              </TabsList>

              <TabsContent value="all" className="space-y-4">
                {bookings.map((booking) => (
                  <Card key={booking.id} className="border-none shadow-sm hover:shadow-md transition-shadow bg-white overflow-hidden">
                    <CardContent className="p-0">
                      <div className="flex flex-col md:flex-row">
                        <div className={`w-2 md:w-3 ${
                          booking.status === "Upcoming" ? "bg-accent" : 
                          booking.status === "Completed" ? "bg-green-500" : "bg-muted"
                        }`} />
                        
                        <div className="flex-1 p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <Badge variant={booking.status === "Upcoming" ? "default" : "outline"} className={
                                booking.status === "Upcoming" ? "bg-accent text-white" : ""
                              }>
                                {booking.status}
                              </Badge>
                              <span className="text-xs text-muted-foreground font-mono">{booking.id}</span>
                            </div>
                            <h3 className="text-xl font-bold text-primary">{booking.room}</h3>
                            <div className="flex items-center text-sm text-muted-foreground">
                              <Calendar className="mr-2 h-4 w-4" /> {booking.date}
                            </div>
                          </div>

                          <div className="flex flex-col md:items-end gap-2">
                            <span className="text-2xl font-bold text-primary">₹{booking.price}</span>
                            <div className="flex gap-2">
                              {booking.status === "Upcoming" && (
                                <>
                                  <Button variant="outline" size="sm" className="h-9">
                                    <Edit className="mr-2 h-4 w-4" /> Modify
                                  </Button>
                                  <Button variant="ghost" size="sm" className="h-9 text-destructive hover:bg-destructive/10">
                                    <XCircle className="mr-2 h-4 w-4" /> Cancel
                                  </Button>
                                </>
                              )}
                              <Button variant="secondary" size="sm" className="h-9" asChild>
                                <Link href={`/booking/confirmation?room=${booking.room}`}>View Receipt</Link>
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>
              
              <TabsContent value="upcoming">
                <p className="text-muted-foreground p-12 text-center">Filtering upcoming bookings...</p>
              </TabsContent>
            </Tabs>

            <Card className="border-none shadow-sm bg-primary/5">
              <CardContent className="p-8 flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="space-y-2 text-center md:text-left">
                  <h3 className="text-xl font-bold text-primary">Make the most of your stay</h3>
                  <p className="text-muted-foreground">Get personalized recommendations for Shirdi based on your upcoming trip.</p>
                </div>
                <Button className="bg-accent hover:bg-accent/90" asChild>
                  <Link href="/explore">
                    Start Exploring <ChevronRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
