"use client";

import { motion } from "framer-motion";
import { MapPin, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const destinations = [
  {
    id: 1,
    name: "Mediterranean",
    count: "45+ Cruises",
    image: "https://images.unsplash.com/photo-1533104816931-20fa691ff6ca?q=80&w=2074&auto=format&fit=crop",
    color: "from-blue-600/80",
  },
  {
    id: 2,
    name: "Caribbean",
    count: "60+ Cruises",
    image: "https://images.unsplash.com/photo-1548574505-5e239809ee19?q=80&w=2064&auto=format&fit=crop",
    color: "from-teal-600/80",
  },
  {
    id: 3,
    name: "Alaska",
    count: "25+ Cruises",
    image: "https://images.unsplash.com/photo-1507499739999-097706ad8914?q=80&w=2073&auto=format&fit=crop",
    color: "from-slate-600/80",
  },
  {
    id: 4,
    name: "Norwegian Fjords",
    count: "20+ Cruises",
    image: "https://images.unsplash.com/photo-1520769945061-0a448c463865?q=80&w=2070&auto=format&fit=crop",
    color: "from-indigo-600/80",
  },
  {
    id: 5,
    name: "Asia Pacific",
    count: "35+ Cruises",
    image: "https://images.unsplash.com/photo-1480796927426-f609979314bd?q=80&w=2070&auto=format&fit=crop",
    color: "from-red-600/80",
  },
  {
    id: 6,
    name: "Antarctica",
    count: "10+ Expeditions",
    image: "https://images.unsplash.com/photo-1551415923-a2297c7fda79?q=80&w=2032&auto=format&fit=crop",
    color: "from-cyan-600/80",
  },
];

export function Destinations() {
  return (
    <section id="destinations" className="py-20 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 text-primary mb-4">
            <MapPin className="h-5 w-5" />
            <span className="text-sm font-medium uppercase tracking-wider">Explore the World</span>
          </div>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Popular Cruise Destinations
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-pretty">
            From tropical paradises to icy wonderlands, discover over 150 destinations 
            across 7 continents. Where will your next adventure take you?
          </p>
        </motion.div>

        {/* Destinations Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {destinations.map((destination, index) => (
            <motion.a
              key={destination.id}
              href={`#${destination.name.toLowerCase().replace(" ", "-")}`}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className={`relative overflow-hidden rounded-2xl aspect-[4/3] md:aspect-[3/2] group cursor-pointer ${
                index === 0 || index === 5 ? "md:col-span-2" : ""
              }`}
            >
              <img
                src={destination.image}
                alt={destination.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className={`absolute inset-0 bg-gradient-to-t ${destination.color} to-transparent`} />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />
              <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6">
                <h3 className="font-serif text-xl md:text-2xl font-bold text-white mb-1">
                  {destination.name}
                </h3>
                <p className="text-white/80 text-sm">{destination.count}</p>
              </div>
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                  <ArrowRight className="h-5 w-5 text-white" />
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <Button variant="outline" size="lg" className="gap-2">
            View All Destinations
            <ArrowRight className="h-4 w-4" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
