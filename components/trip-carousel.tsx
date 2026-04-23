"use client";

import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ChevronLeft, ChevronRight, MapPin, Calendar, Users, Star, Anchor } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const trips = [
  {
    id: 1,
    title: "Mediterranean Majesty",
    description: "Explore the ancient wonders of Greece, Italy, and Spain aboard our flagship vessel.",
    image: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?q=80&w=2020&auto=format&fit=crop",
    duration: "12 Days",
    destinations: "Barcelona, Rome, Athens, Santorini",
    price: 2999,
    originalPrice: 3499,
    rating: 4.9,
    reviews: 856,
    maxGuests: 2400,
    featured: true,
  },
  {
    id: 2,
    title: "Caribbean Paradise",
    description: "Discover pristine beaches and vibrant cultures across the Caribbean islands.",
    image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=2070&auto=format&fit=crop",
    duration: "7 Days",
    destinations: "Bahamas, Jamaica, Cozumel",
    price: 1499,
    originalPrice: 1899,
    rating: 4.8,
    reviews: 1243,
    maxGuests: 3000,
    featured: true,
  },
  {
    id: 3,
    title: "Alaska Expedition",
    description: "Witness glaciers, wildlife, and stunning fjords in the last frontier.",
    image: "https://images.unsplash.com/photo-1531176175280-33e26c17d22a?q=80&w=2070&auto=format&fit=crop",
    duration: "10 Days",
    destinations: "Juneau, Ketchikan, Glacier Bay",
    price: 2499,
    originalPrice: 2999,
    rating: 4.9,
    reviews: 678,
    maxGuests: 1800,
    featured: false,
  },
  {
    id: 4,
    title: "Norwegian Fjords",
    description: "Sail through dramatic fjords and experience the magic of the Northern Lights.",
    image: "https://images.unsplash.com/photo-1601918774946-25832a4be0d6?q=80&w=2069&auto=format&fit=crop",
    duration: "14 Days",
    destinations: "Bergen, Geiranger, Tromsø",
    price: 3299,
    originalPrice: 3999,
    rating: 5.0,
    reviews: 432,
    maxGuests: 1500,
    featured: true,
  },
  {
    id: 5,
    title: "Asian Discovery",
    description: "Experience the rich cultures and cuisines of Southeast Asia.",
    image: "https://images.unsplash.com/photo-1506665531195-3566af2b4dfa?q=80&w=2070&auto=format&fit=crop",
    duration: "16 Days",
    destinations: "Singapore, Vietnam, Thailand, Japan",
    price: 3799,
    originalPrice: 4499,
    rating: 4.8,
    reviews: 567,
    maxGuests: 2200,
    featured: false,
  },
  {
    id: 6,
    title: "Greek Islands",
    description: "Hop between iconic Cycladic islands with their white-washed beauty.",
    image: "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?q=80&w=2235&auto=format&fit=crop",
    duration: "8 Days",
    destinations: "Mykonos, Santorini, Rhodes, Crete",
    price: 1899,
    originalPrice: 2299,
    rating: 4.9,
    reviews: 945,
    maxGuests: 2000,
    featured: true,
  },
];

export function TripCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "start", slidesToScroll: 1 },
    [Autoplay({ delay: 5000, stopOnInteraction: true })]
  );
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <section id="cruises" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 text-primary mb-4">
            <Anchor className="h-5 w-5" />
            <span className="text-sm font-medium uppercase tracking-wider">Featured Voyages</span>
          </div>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Unforgettable Cruise Experiences
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-pretty">
            Handpicked destinations and luxury cruises designed to create memories that last a lifetime.
            All packages include flights, accommodations, and exclusive excursions.
          </p>
        </motion.div>

        {/* Carousel */}
        <div className="relative">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex gap-6">
              {trips.map((trip, index) => (
                <motion.div
                  key={trip.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex-[0_0_100%] md:flex-[0_0_calc(50%-12px)] lg:flex-[0_0_calc(33.333%-16px)] min-w-0"
                >
                  <Card className="overflow-hidden h-full group cursor-pointer border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                    <div className="relative h-56 overflow-hidden">
                      <img
                        src={trip.image}
                        alt={trip.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      {trip.featured && (
                        <div className="absolute top-4 left-4 bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-xs font-semibold">
                          Best Seller
                        </div>
                      )}
                      <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-foreground px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
                        <Star className="h-3 w-3 fill-secondary text-secondary" />
                        {trip.rating} ({trip.reviews})
                      </div>
                      <div className="absolute bottom-4 left-4 right-4">
                        <h3 className="text-white text-xl font-bold mb-1">{trip.title}</h3>
                        <div className="flex items-center gap-1 text-white/80 text-sm">
                          <MapPin className="h-3 w-3" />
                          {trip.destinations}
                        </div>
                      </div>
                    </div>
                    <CardContent className="p-5">
                      <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                        {trip.description}
                      </p>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          {trip.duration}
                        </div>
                        <div className="flex items-center gap-1">
                          <Users className="h-4 w-4" />
                          Up to {trip.maxGuests.toLocaleString()}
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-muted-foreground text-sm line-through">
                            ${trip.originalPrice.toLocaleString()}
                          </span>
                          <div className="flex items-baseline gap-1">
                            <span className="text-2xl font-bold text-primary">
                              ${trip.price.toLocaleString()}
                            </span>
                            <span className="text-muted-foreground text-sm">/person</span>
                          </div>
                        </div>
                        <Button size="sm" className="bg-primary hover:bg-primary/90">
                          View Details
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={scrollPrev}
            disabled={!canScrollPrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-card shadow-lg rounded-full p-3 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-muted transition-colors hidden md:block"
            aria-label="Previous slide"
          >
            <ChevronLeft className="h-6 w-6 text-foreground" />
          </button>
          <button
            onClick={scrollNext}
            disabled={!canScrollNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-card shadow-lg rounded-full p-3 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-muted transition-colors hidden md:block"
            aria-label="Next slide"
          >
            <ChevronRight className="h-6 w-6 text-foreground" />
          </button>
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Button variant="outline" size="lg" className="px-8">
            View All Cruises
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
