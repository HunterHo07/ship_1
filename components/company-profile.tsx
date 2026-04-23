"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { 
  Shield, Award, Users, Globe, Ship, Clock, 
  Star, BadgeCheck, Heart, Headphones 
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

function AnimatedCounter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      const duration = 2000;
      const steps = 60;
      const increment = value / steps;
      let current = 0;
      const timer = setInterval(() => {
        current += increment;
        if (current >= value) {
          setCount(value);
          clearInterval(timer);
        } else {
          setCount(Math.floor(current));
        }
      }, duration / steps);
      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}{suffix}
    </span>
  );
}

const stats = [
  { value: 20, suffix: "+", label: "Years of Excellence", icon: Clock },
  { value: 500000, suffix: "+", label: "Happy Travelers", icon: Users },
  { value: 150, suffix: "+", label: "Destinations", icon: Globe },
  { value: 98, suffix: "%", label: "Customer Satisfaction", icon: Heart },
];

const certifications = [
  { name: "ABTA Protected", icon: Shield },
  { name: "ATOL Bonded", icon: BadgeCheck },
  { name: "CLIA Member", icon: Ship },
  { name: "Best Agency 2024", icon: Award },
];

const features = [
  {
    icon: Shield,
    title: "100% Financial Protection",
    description: "Your money is fully protected with ABTA and ATOL bonding. Book with complete peace of mind.",
  },
  {
    icon: Headphones,
    title: "24/7 Expert Support",
    description: "Our dedicated cruise specialists are available around the clock to assist you before, during, and after your voyage.",
  },
  {
    icon: Award,
    title: "Award-Winning Service",
    description: "Voted Best Cruise Travel Agency for 5 consecutive years by Travel Weekly and Condé Nast.",
  },
  {
    icon: Star,
    title: "Exclusive Benefits",
    description: "Enjoy onboard credits, cabin upgrades, and VIP experiences not available anywhere else.",
  },
];

export function CompanyProfile() {
  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 text-primary mb-4">
            <Shield className="h-5 w-5" />
            <span className="text-sm font-medium uppercase tracking-wider">About OceanVoyage</span>
          </div>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            20 Years of Creating <br className="hidden md:block" />
            Unforgettable Voyages
          </h2>
          <p className="text-muted-foreground max-w-3xl mx-auto text-lg text-pretty">
            Since 2004, OceanVoyage has been the trusted choice for discerning travelers seeking 
            exceptional cruise experiences. Our commitment to excellence has earned us the loyalty 
            of over half a million customers worldwide.
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
        >
          {stats.map((stat, index) => (
            <Card key={index} className="text-center border-0 shadow-lg bg-card">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="h-6 w-6 text-primary" />
                </div>
                <p className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-2">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="text-muted-foreground text-sm">{stat.label}</p>
              </CardContent>
            </Card>
          ))}
        </motion.div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap items-center justify-center gap-6 md:gap-12 mb-16 py-8 border-y border-border"
        >
          {certifications.map((cert, index) => (
            <div key={index} className="flex items-center gap-3 text-muted-foreground">
              <cert.icon className="h-8 w-8 text-primary" />
              <span className="font-medium">{cert.name}</span>
            </div>
          ))}
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full border-0 shadow-lg bg-card hover:shadow-xl transition-shadow">
                <CardContent className="p-6 md:p-8 flex gap-5">
                  <div className="flex-shrink-0 w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center">
                    <feature.icon className="h-7 w-7 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Trust Quote */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <Card className="bg-primary text-primary-foreground border-0 overflow-hidden relative">
            <div className="absolute inset-0 opacity-10">
              <Ship className="absolute -right-20 -bottom-20 h-96 w-96" />
            </div>
            <CardContent className="p-8 md:p-12 relative">
              <blockquote className="font-serif text-xl md:text-2xl italic mb-6 max-w-3xl mx-auto text-pretty">
                &ldquo;OceanVoyage has been our trusted travel partner for over a decade. Their attention 
                to detail and personalized service makes every cruise feel like a once-in-a-lifetime 
                experience.&rdquo;
              </blockquote>
              <div className="flex items-center justify-center gap-4">
                <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center font-serif font-bold text-lg">
                  JM
                </div>
                <div className="text-left">
                  <p className="font-semibold">James Mitchell</p>
                  <p className="text-sm opacity-80">Loyal Customer Since 2012</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
