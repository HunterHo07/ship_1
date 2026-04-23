"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { 
  Ship, Plane, Calendar, Users, MapPin, Search, 
  ArrowRight, CheckCircle2, Clock
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const destinations = [
  "Mediterranean",
  "Caribbean",
  "Alaska",
  "Norwegian Fjords",
  "Greek Islands",
  "Asian Pacific",
  "South Pacific",
  "Antarctica",
];

const cruiseLines = [
  "All Cruise Lines",
  "Royal Caribbean",
  "Norwegian Cruise Line",
  "Carnival Cruise",
  "Princess Cruises",
  "MSC Cruises",
  "Celebrity Cruises",
];

export function BookingSection() {
  const [tripType, setTripType] = useState<"cruise" | "cruise-flight">("cruise-flight");

  return (
    <section id="booking" className="py-20 bg-card relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 text-primary mb-4">
              <Ship className="h-5 w-5" />
              <span className="text-sm font-medium uppercase tracking-wider">Start Your Journey</span>
            </div>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground mb-6 text-balance">
              Book Your Dream Cruise Today
            </h2>
            <p className="text-muted-foreground text-lg mb-8 text-pretty">
              Choose from our curated selection of premium cruise packages. All bookings include 
              comprehensive travel insurance, 24/7 support, and our best price guarantee.
            </p>

            <div className="space-y-4">
              {[
                { icon: CheckCircle2, text: "Best Price Guarantee - We match any competitor price" },
                { icon: Clock, text: "Flexible booking with free cancellation up to 30 days" },
                { icon: Ship, text: "All-inclusive packages with flights & transfers" },
                { icon: Users, text: "Dedicated cruise expert assigned to your booking" },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="flex-shrink-0 w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                    <item.icon className="h-4 w-4 text-primary" />
                  </div>
                  <span className="text-foreground">{item.text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right side - Booking Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Card className="shadow-2xl border-0 bg-card">
              <CardContent className="p-6 md:p-8">
                {/* Trip Type Toggle */}
                <div className="flex gap-2 mb-6 p-1 bg-muted rounded-lg">
                  <button
                    onClick={() => setTripType("cruise")}
                    className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-md text-sm font-medium transition-all ${
                      tripType === "cruise"
                        ? "bg-card text-foreground shadow-sm"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <Ship className="h-4 w-4" />
                    Cruise Only
                  </button>
                  <button
                    onClick={() => setTripType("cruise-flight")}
                    className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-md text-sm font-medium transition-all ${
                      tripType === "cruise-flight"
                        ? "bg-card text-foreground shadow-sm"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <div className="flex items-center gap-1">
                      <Ship className="h-4 w-4" />
                      <span>+</span>
                      <Plane className="h-4 w-4" />
                    </div>
                    Cruise + Flight
                  </button>
                </div>

                <form className="space-y-5">
                  {/* Destination */}
                  <div className="space-y-2">
                    <Label htmlFor="destination" className="text-foreground font-medium">
                      Where do you want to go?
                    </Label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                      <Select>
                        <SelectTrigger className="pl-10 h-12 bg-background">
                          <SelectValue placeholder="Select destination" />
                        </SelectTrigger>
                        <SelectContent>
                          {destinations.map((dest) => (
                            <SelectItem key={dest} value={dest.toLowerCase().replace(" ", "-")}>
                              {dest}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Departure & Return Dates */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="departure" className="text-foreground font-medium">
                        Departure Date
                      </Label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <Input
                          type="date"
                          id="departure"
                          className="pl-10 h-12 bg-background"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="return" className="text-foreground font-medium">
                        Return Date
                      </Label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <Input
                          type="date"
                          id="return"
                          className="pl-10 h-12 bg-background"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Guests & Cruise Line */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="guests" className="text-foreground font-medium">
                        Guests
                      </Label>
                      <div className="relative">
                        <Users className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <Select>
                          <SelectTrigger className="pl-10 h-12 bg-background">
                            <SelectValue placeholder="2 Adults" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="1">1 Adult</SelectItem>
                            <SelectItem value="2">2 Adults</SelectItem>
                            <SelectItem value="3">3 Adults</SelectItem>
                            <SelectItem value="4">4 Adults</SelectItem>
                            <SelectItem value="family">2 Adults + 2 Kids</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="cruiseline" className="text-foreground font-medium">
                        Cruise Line
                      </Label>
                      <Select>
                        <SelectTrigger className="h-12 bg-background">
                          <SelectValue placeholder="All Cruise Lines" />
                        </SelectTrigger>
                        <SelectContent>
                          {cruiseLines.map((line) => (
                            <SelectItem key={line} value={line.toLowerCase().replace(/ /g, "-")}>
                              {line}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Departure Airport (only for cruise + flight) */}
                  {tripType === "cruise-flight" && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="space-y-2"
                    >
                      <Label htmlFor="airport" className="text-foreground font-medium">
                        Departure Airport
                      </Label>
                      <div className="relative">
                        <Plane className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <Input
                          type="text"
                          id="airport"
                          placeholder="e.g., London Heathrow (LHR)"
                          className="pl-10 h-12 bg-background"
                        />
                      </div>
                    </motion.div>
                  )}

                  {/* Search Button */}
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full h-14 text-lg bg-primary hover:bg-primary/90 gap-2"
                  >
                    <Search className="h-5 w-5" />
                    Search Cruises
                    <ArrowRight className="h-5 w-5" />
                  </Button>
                </form>

                <p className="text-center text-sm text-muted-foreground mt-4">
                  Need help? Call us at{" "}
                  <a href="tel:+1800555CRUISE" className="text-primary font-medium hover:underline">
                    1-800-555-CRUISE
                  </a>
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
