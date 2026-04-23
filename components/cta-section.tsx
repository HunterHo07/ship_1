"use client";

import { motion } from "framer-motion";
import { Ship, Phone, MessageCircle, Clock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CTASection() {
  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1599640842225-85d111c60e6b?q=80&w=2074&auto=format&fit=crop')`,
          }}
        />
        <div className="absolute inset-0 bg-primary/90" />
      </div>

      {/* Animated Ship */}
      <div className="absolute bottom-0 right-0 opacity-10 pointer-events-none">
        <Ship className="h-64 w-64 md:h-96 md:w-96" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-primary-foreground"
          >
            <h2 className="font-serif text-3xl md:text-5xl font-bold mb-6 text-balance">
              Ready to Set Sail on Your Dream Voyage?
            </h2>
            <p className="text-primary-foreground/80 text-lg mb-8 text-pretty">
              Our cruise experts are standing by to help you plan the perfect getaway. 
              Whether you&apos;re celebrating a special occasion or seeking adventure, 
              we&apos;ll find the ideal cruise for you.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="bg-secondary hover:bg-secondary/90 text-secondary-foreground gap-2 rounded-full px-8"
                asChild
              >
                <a href="#booking">
                  <Ship className="h-5 w-5" />
                  Book Now
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="bg-transparent border-2 border-primary-foreground/30 hover:bg-primary-foreground/10 text-primary-foreground gap-2 rounded-full px-8"
                asChild
              >
                <a href="tel:+1800555CRUISE">
                  <Phone className="h-5 w-5" />
                  Talk to Us
                </a>
              </Button>
            </div>
          </motion.div>

          {/* Right Content - Contact Options */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid gap-4"
          >
            {[
              {
                icon: Phone,
                title: "Call Our Cruise Experts",
                description: "Speak directly with our travel specialists",
                action: "1-800-555-CRUISE",
                href: "tel:+1800555CRUISE",
              },
              {
                icon: MessageCircle,
                title: "Live Chat Support",
                description: "Get instant answers to your questions",
                action: "Start Chat",
                href: "#chat",
              },
              {
                icon: Clock,
                title: "Schedule a Callback",
                description: "We&apos;ll call you at your convenience",
                action: "Request Callback",
                href: "#callback",
              },
            ].map((item, index) => (
              <motion.a
                key={index}
                href={item.href}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center gap-4 p-5 bg-white/10 backdrop-blur-sm rounded-xl border border-white/10 hover:bg-white/20 transition-colors group"
              >
                <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <item.icon className="h-6 w-6 text-primary-foreground" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-primary-foreground">{item.title}</h3>
                  <p className="text-sm text-primary-foreground/70">{item.description}</p>
                </div>
                <span className="text-sm font-medium text-secondary group-hover:underline">
                  {item.action}
                </span>
              </motion.a>
            ))}
          </motion.div>
        </div>

        {/* Trust Line */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 pt-8 border-t border-white/10 text-center text-primary-foreground/60 text-sm"
        >
          <p>
            Trusted by 500,000+ travelers worldwide. 20 years of excellence. 
            ABTA & ATOL protected.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
