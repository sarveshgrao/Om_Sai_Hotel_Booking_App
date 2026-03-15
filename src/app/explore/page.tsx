
"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Sparkles, MapPin, Utensils, Church, Calendar, Loader2 } from "lucide-react";
import { personalizeShirdiRecommendations, PersonalizedShirdiRecommendationsOutput } from "@/ai/flows/personalized-shirdi-recommendations";

const INTERESTS = [
  "Spiritual", "History", "Foodie", "Shopping", "Peaceful", "Photography"
];

export default function ExplorePage() {
  const [selectedInterests, setSelectedInterests] = useState<string[]>(["Spiritual"]);
  const [dates, setDates] = useState({
    start: new Date().toISOString().split('T')[0],
    end: new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0]
  });
  const [loading, setLoading] = useState(false);
  const [recommendations, setRecommendations] = useState<PersonalizedShirdiRecommendationsOutput | null>(null);

  const toggleInterest = (interest: string) => {
    setSelectedInterests(prev => 
      prev.includes(interest) ? prev.filter(i => i !== interest) : [...prev, interest]
    );
  };

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const result = await personalizeShirdiRecommendations({
        startDate: dates.start,
        endDate: dates.end,
        interests: selectedInterests
      });
      setRecommendations(result);
    } catch (error) {
      console.error("AI Error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-4 py-12 max-w-6xl">
        <div className="text-center space-y-4 mb-12">
          <Badge className="bg-primary text-white mb-2">AI-Powered Travel Assistant</Badge>
          <h1 className="text-4xl md:text-5xl font-bold text-primary font-headline">Personalized Shirdi Guide</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">Tell us your interests and visit dates, and our AI will craft the perfect spiritual itinerary for your stay at Om Sai Stays.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <Card className="lg:col-span-1 h-fit shadow-sm border-none bg-white">
            <CardHeader>
              <CardTitle>Your Preferences</CardTitle>
              <CardDescription>Customize your Shirdi experience</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                <Label>Visit Dates</Label>
                <div className="grid grid-cols-1 gap-2">
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <Input type="date" value={dates.start} onChange={e => setDates({...dates, start: e.target.value})} className="h-9" />
                  </div>
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <Input type="date" value={dates.end} onChange={e => setDates({...dates, end: e.target.value})} className="h-9" />
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <Label>I am interested in...</Label>
                <div className="grid grid-cols-2 gap-3">
                  {INTERESTS.map(interest => (
                    <div key={interest} className="flex items-center space-x-2">
                      <Checkbox 
                        id={interest} 
                        checked={selectedInterests.includes(interest)} 
                        onCheckedChange={() => toggleInterest(interest)}
                      />
                      <label htmlFor={interest} className="text-sm cursor-pointer select-none">
                        {interest}
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              <Button 
                onClick={handleGenerate} 
                disabled={loading} 
                className="w-full bg-accent hover:bg-accent/90 h-11 font-bold"
              >
                {loading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Tailoring...</> : <><Sparkles className="mr-2 h-4 w-4" /> Generate Guide</>}
              </Button>
            </CardContent>
          </Card>

          <div className="lg:col-span-2 space-y-8">
            {!recommendations && !loading && (
              <div className="flex flex-col items-center justify-center h-full py-12 text-center text-muted-foreground space-y-4 border-2 border-dashed rounded-xl bg-secondary/10">
                <Sparkles className="h-16 w-16 opacity-20" />
                <div>
                  <h3 className="text-lg font-bold text-primary">Your Guide is Waiting</h3>
                  <p className="max-w-xs">Fill in your preferences and click "Generate Guide" to get AI recommendations.</p>
                </div>
              </div>
            )}

            {loading && (
              <div className="space-y-8 animate-pulse">
                {[1, 2, 3].map(i => (
                  <div key={i} className="space-y-4">
                    <div className="h-8 w-48 bg-muted rounded"></div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="h-32 bg-muted rounded-lg"></div>
                      <div className="h-32 bg-muted rounded-lg"></div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {recommendations && (
              <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <section className="space-y-6">
                  <div className="flex items-center space-x-3">
                    <Church className="h-6 w-6 text-primary" />
                    <h2 className="text-2xl font-bold text-primary font-headline">Temples & Spiritual Sites</h2>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {recommendations.temples.map((item, i) => (
                      <Card key={i} className="border-none shadow-sm bg-white overflow-hidden group">
                        <CardHeader className="p-4 bg-secondary/20">
                          <CardTitle className="text-lg group-hover:text-primary transition-colors">{item.name}</CardTitle>
                        </CardHeader>
                        <CardContent className="p-4">
                          <p className="text-sm text-muted-foreground">{item.description}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </section>

                <section className="space-y-6">
                  <div className="flex items-center space-x-3">
                    <Utensils className="h-6 w-6 text-primary" />
                    <h2 className="text-2xl font-bold text-primary font-headline">Local Eateries</h2>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {recommendations.eateries.map((item, i) => (
                      <Card key={i} className="border-none shadow-sm bg-white overflow-hidden group">
                        <CardHeader className="p-4 bg-secondary/20 flex flex-row items-center justify-between space-y-0">
                          <CardTitle className="text-lg group-hover:text-primary transition-colors">{item.name}</CardTitle>
                          {item.cuisine && <Badge variant="outline" className="text-xs">{item.cuisine}</Badge>}
                        </CardHeader>
                        <CardContent className="p-4">
                          <p className="text-sm text-muted-foreground">{item.description}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </section>

                <section className="space-y-6">
                  <div className="flex items-center space-x-3">
                    <MapPin className="h-6 w-6 text-primary" />
                    <h2 className="text-2xl font-bold text-primary font-headline">Local Attractions</h2>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {recommendations.attractions.map((item, i) => (
                      <Card key={i} className="border-none shadow-sm bg-white overflow-hidden group">
                        <CardHeader className="p-4 bg-secondary/20">
                          <CardTitle className="text-lg group-hover:text-primary transition-colors">{item.name}</CardTitle>
                        </CardHeader>
                        <CardContent className="p-4">
                          <p className="text-sm text-muted-foreground">{item.description}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </section>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

// Helper Badge component since it's used here
function Badge({ children, className, variant = "default" }: { children: React.ReactNode, className?: string, variant?: "default" | "outline" }) {
  const variants = {
    default: "bg-primary text-primary-foreground",
    outline: "border border-input bg-background hover:bg-accent"
  };
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
}
