import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Destinations } from "@/components/destinations";
import { TripCarousel } from "@/components/trip-carousel";
import { BookingSection } from "@/components/booking-section";
import { CompanyProfile } from "@/components/company-profile";
import { Testimonials } from "@/components/testimonials";
import { CTASection } from "@/components/cta-section";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Destinations />
      <TripCarousel />
      <BookingSection />
      <CompanyProfile />
      <Testimonials />
      <CTASection />
      <Footer />
    </main>
  );
}
