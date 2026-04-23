"use client";

import { motion } from "framer-motion";
import { ChevronDown, Ship, Plane, Shield, Award, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0a1628]">
      {/* Ocean Background with Gradient */}
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1548574505-5e239809ee19?q=80&w=2064&auto=format&fit=crop')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a1628]/70 via-[#0a1628]/50 to-[#0a1628]/90" />
      </div>

      {/* Animated Waves */}
      <div className="absolute bottom-0 left-0 right-0 h-32 overflow-hidden">
        <svg
          className="absolute bottom-0 w-[200%] h-full animate-wave"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M0,60 C150,90 350,30 600,60 C850,90 1050,30 1200,60 L1200,120 L0,120 Z"
            fill="rgba(59, 130, 246, 0.15)"
          />
        </svg>
        <svg
          className="absolute bottom-0 w-[200%] h-full animate-wave"
          style={{ animationDelay: "-5s" }}
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M0,80 C200,50 400,110 600,80 C800,50 1000,110 1200,80 L1200,120 L0,120 Z"
            fill="rgba(59, 130, 246, 0.1)"
          />
        </svg>
      </div>

      {/* Animated Cruise Ship */}
      <div className="absolute bottom-20 left-0 w-full pointer-events-none">
        <motion.div
          initial={{ x: "-100%" }}
          animate={{ x: "100vw" }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear",
          }}
          className="flex items-end"
        >
          <Ship className="h-16 w-16 md:h-24 md:w-24 text-white/30" />
        </motion.div>
      </div>

      {/* Animated Airplane */}
      <div className="absolute top-32 left-0 w-full pointer-events-none">
        <motion.div
          initial={{ x: "-100px", y: 0 }}
          animate={{ x: "100vw", y: [-20, 20, -20] }}
          transition={{
            x: { duration: 20, repeat: Infinity, ease: "linear" },
            y: { duration: 3, repeat: Infinity, ease: "easeInOut" },
          }}
          className="flex items-center"
        >
          <Plane className="h-8 w-8 md:h-12 md:w-12 text-white/20 -rotate-12" />
        </motion.div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Trust Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-8"
        >
          <Shield className="h-4 w-4 text-secondary" />
          <span className="text-white/90 text-sm">Trusted by 500,000+ Travelers for 20 Years</span>
          <div className="flex items-center gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-3 w-3 fill-secondary text-secondary" />
            ))}
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="font-serif text-4xl sm:text-5xl md:text-7xl font-bold text-white mb-6 text-balance leading-tight"
        >
          Discover the World&apos;s
          <br />
          <span className="text-secondary">Most Luxurious</span> Cruises
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10 text-pretty"
        >
          Embark on unforgettable voyages to exotic destinations. Premium cruise experiences 
          with world-class amenities, gourmet dining, and breathtaking ocean views.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <Button
            size="lg"
            className="bg-secondary hover:bg-secondary/90 text-secondary-foreground text-lg px-8 py-6 rounded-full shadow-lg shadow-secondary/30"
            asChild
          >
            <a href="#booking">
              <Ship className="mr-2 h-5 w-5" />
              Book Your Voyage
            </a>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="bg-white/10 hover:bg-white/20 text-white border-white/30 text-lg px-8 py-6 rounded-full backdrop-blur-sm"
            asChild
          >
            <a href="tel:+1800555CRUISE">
              <Plane className="mr-2 h-5 w-5" />
              Talk to an Expert
            </a>
          </Button>
        </motion.div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="flex flex-wrap items-center justify-center gap-8 md:gap-12"
        >
          {[
            { icon: Award, label: "Award Winning", sublabel: "Best Cruise Agency 2024" },
            { icon: Shield, label: "100% Protected", sublabel: "ABTA & ATOL Bonded" },
            { icon: Star, label: "4.9/5 Rating", sublabel: "10,000+ Reviews" },
          ].map((item, index) => (
            <div key={index} className="flex items-center gap-3">
              <div className="p-2 rounded-full bg-white/10 backdrop-blur-sm">
                <item.icon className="h-5 w-5 text-secondary" />
              </div>
              <div className="text-left">
                <p className="text-white font-medium text-sm">{item.label}</p>
                <p className="text-white/60 text-xs">{item.sublabel}</p>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Trusted Partners Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="mt-16 pt-12 border-t border-white/10"
        >
          <p className="text-white/70 text-sm font-medium mb-6">Trusted Partners & Affiliates</p>
          <div className="flex flex-wrap items-center justify-center gap-12 md:gap-16">
            {/* Apple Logo */}
            <div className="flex items-center justify-center p-4 rounded-lg bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-colors duration-300">
              <svg
                className="h-10 w-10 md:h-12 md:w-12 text-white/80 hover:text-white transition-colors"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.61-2.53 3.44l-.03-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
              </svg>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ delay: 1, y: { duration: 2, repeat: Infinity } }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <ChevronDown className="h-8 w-8 text-white/50" />
      </motion.div>
    </section>
  );
}
