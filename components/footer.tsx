"use client";

import { motion } from "framer-motion";
import { 
  Anchor, Phone, Mail, MapPin, 
  Facebook, Twitter, Instagram, Youtube, Linkedin,
  Shield, BadgeCheck, Award
} from "lucide-react";
import Link from "next/link";

const footerLinks = {
  destinations: [
    "Mediterranean Cruises",
    "Caribbean Cruises",
    "Alaska Cruises",
    "Norwegian Fjords",
    "Greek Islands",
    "Asia Pacific",
  ],
  cruiseLines: [
    "Royal Caribbean",
    "Norwegian Cruise Line",
    "Carnival Cruise",
    "Princess Cruises",
    "MSC Cruises",
    "Celebrity Cruises",
  ],
  company: [
    "About Us",
    "Why Choose Us",
    "Careers",
    "Press & Media",
    "Blog",
    "Contact Us",
  ],
  support: [
    "Help Center",
    "FAQs",
    "Booking Terms",
    "Privacy Policy",
    "Travel Insurance",
    "Accessibility",
  ],
};

const socialLinks = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Youtube, href: "#", label: "YouTube" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
];

export function Footer() {
  return (
    <footer id="contact" className="bg-[#0a1628] text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {/* Brand Column */}
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <Anchor className="h-8 w-8 text-secondary" />
              <div>
                <span className="font-serif text-xl font-bold">OceanVoyage</span>
                <p className="text-xs text-white/60 uppercase tracking-wider">Since 2004</p>
              </div>
            </Link>
            <p className="text-white/70 text-sm mb-6 max-w-xs">
              Your trusted cruise travel partner for over 20 years. Experience luxury voyages 
              to the world&apos;s most beautiful destinations.
            </p>

            {/* Contact Info */}
            <div className="space-y-3 text-sm">
              <a href="tel:+1800555CRUISE" className="flex items-center gap-3 text-white/70 hover:text-secondary transition-colors">
                <Phone className="h-4 w-4" />
                1-800-555-CRUISE
              </a>
              <a href="mailto:info@oceanvoyage.com" className="flex items-center gap-3 text-white/70 hover:text-secondary transition-colors">
                <Mail className="h-4 w-4" />
                info@oceanvoyage.com
              </a>
              <div className="flex items-start gap-3 text-white/70">
                <MapPin className="h-4 w-4 flex-shrink-0 mt-0.5" />
                <span>123 Harbor Drive, Miami Beach, FL 33139</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4 mt-6">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-secondary hover:text-secondary-foreground transition-colors"
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          <div>
            <h4 className="font-semibold mb-4 text-white">Destinations</h4>
            <ul className="space-y-3 text-sm">
              {footerLinks.destinations.map((link) => (
                <li key={link}>
                  <a href="#" className="text-white/70 hover:text-secondary transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-white">Cruise Lines</h4>
            <ul className="space-y-3 text-sm">
              {footerLinks.cruiseLines.map((link) => (
                <li key={link}>
                  <a href="#" className="text-white/70 hover:text-secondary transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-white">Company</h4>
            <ul className="space-y-3 text-sm">
              {footerLinks.company.map((link) => (
                <li key={link}>
                  <a href="#" className="text-white/70 hover:text-secondary transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-white">Support</h4>
            <ul className="space-y-3 text-sm">
              {footerLinks.support.map((link) => (
                <li key={link}>
                  <a href="#" className="text-white/70 hover:text-secondary transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Certifications */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="flex flex-wrap items-center justify-center gap-8 text-white/60">
            <div className="flex items-center gap-2">
              <Shield className="h-6 w-6" />
              <span className="text-sm">ABTA Protected</span>
            </div>
            <div className="flex items-center gap-2">
              <BadgeCheck className="h-6 w-6" />
              <span className="text-sm">ATOL Bonded</span>
            </div>
            <div className="flex items-center gap-2">
              <Anchor className="h-6 w-6" />
              <span className="text-sm">CLIA Member</span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="h-6 w-6" />
              <span className="text-sm">Best Agency 2024</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-white/60">
            <p>&copy; {new Date().getFullYear()} OceanVoyage Cruises. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Cookie Settings</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
