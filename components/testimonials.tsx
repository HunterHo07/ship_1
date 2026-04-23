"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
  {
    id: 1,
    name: "Sarah Thompson",
    location: "New York, USA",
    avatar: "ST",
    rating: 5,
    trip: "Mediterranean Cruise",
    text: "Absolutely incredible experience from start to finish. The OceanVoyage team went above and beyond to make our anniversary trip unforgettable. The cabin upgrade was a wonderful surprise!",
    date: "March 2024",
  },
  {
    id: 2,
    name: "Michael Chen",
    location: "London, UK",
    avatar: "MC",
    rating: 5,
    trip: "Norwegian Fjords",
    text: "Third time booking with OceanVoyage and they never disappoint. The Northern Lights excursion they arranged was the highlight of our trip. Truly magical!",
    date: "February 2024",
  },
  {
    id: 3,
    name: "Emma Rodriguez",
    location: "Toronto, Canada",
    avatar: "ER",
    rating: 5,
    trip: "Caribbean Paradise",
    text: "As a solo traveler, I was nervous about cruising alone. The team matched me with the perfect cruise and I met wonderful people. Already planning my next voyage!",
    date: "January 2024",
  },
  {
    id: 4,
    name: "David & Lisa Park",
    location: "Sydney, Australia",
    avatar: "DP",
    rating: 5,
    trip: "Alaska Expedition",
    text: "The wildlife spotting was phenomenal - whales, bears, eagles! OceanVoyage recommended the perfect time to visit and the ship was luxurious. 10/10 would recommend.",
    date: "December 2023",
  },
  {
    id: 5,
    name: "Robert Johnson",
    location: "Chicago, USA",
    avatar: "RJ",
    rating: 5,
    trip: "Greek Islands",
    text: "Celebrated our 25th wedding anniversary in style. The private dinner on deck at sunset was arranged perfectly by OceanVoyage. We&apos;re customers for life!",
    date: "November 2023",
  },
  {
    id: 6,
    name: "Anna Kowalski",
    location: "Berlin, Germany",
    avatar: "AK",
    rating: 5,
    trip: "Asian Discovery",
    text: "The 16-day Asia cruise exceeded all expectations. Every port was a new adventure and the onboard cuisine was exceptional. OceanVoyage made everything seamless.",
    date: "October 2023",
  },
];

export function Testimonials() {
  return (
    <section className="py-20 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 text-primary mb-4">
            <Quote className="h-5 w-5" />
            <span className="text-sm font-medium uppercase tracking-wider">Customer Stories</span>
          </div>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            What Our Travelers Say
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-pretty">
            Join over 500,000 happy customers who have experienced the OceanVoyage difference.
            Read their stories and get inspired for your next adventure.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-shadow bg-muted/30">
                <CardContent className="p-6">
                  {/* Rating */}
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-secondary text-secondary" />
                    ))}
                    <span className="ml-2 text-sm text-muted-foreground">{testimonial.trip}</span>
                  </div>

                  {/* Quote */}
                  <p className="text-foreground mb-6 leading-relaxed">
                    &ldquo;{testimonial.text}&rdquo;
                  </p>

                  {/* Author */}
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold">
                      {testimonial.avatar}
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                    </div>
                    <span className="ml-auto text-xs text-muted-foreground">{testimonial.date}</span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 flex flex-wrap items-center justify-center gap-8 text-muted-foreground"
        >
          <div className="flex items-center gap-2">
            <div className="flex -space-x-2">
              {["ST", "MC", "ER", "DP"].map((avatar, i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-semibold border-2 border-card"
                >
                  {avatar}
                </div>
              ))}
            </div>
            <span className="text-sm">Join 500,000+ happy travelers</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-secondary text-secondary" />
              ))}
            </div>
            <span className="text-sm">4.9/5 Average Rating</span>
          </div>
          <div className="text-sm">
            <span className="font-semibold text-foreground">10,000+</span> Verified Reviews
          </div>
        </motion.div>
      </div>
    </section>
  );
}
