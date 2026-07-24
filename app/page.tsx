import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import Testimonials from "@/components/testimonials";
import BookingForm from "@/components/booking-form";
import FAQ from "@/components/faq";
import CTABanner from "@/components/cta-banner";

export default function Home() {
  return (
    <main>
      <Navbar />

      <Hero />

      <Testimonials />

      <FAQ />

      <CTABanner />

      <BookingForm />
    </main>
  );
}