import { Hero } from "@/components/landing/hero";
import { Features } from "@/components/landing/features";
import { Demo } from "@/components/landing/demo";
import { FAQ } from "@/components/landing/faq";
import { CTA } from "@/components/landing/cta";

export default function LandingPage() {
  return (
    <main>
      <Hero />
      <Features />
      <Demo />
      <FAQ />
      <CTA />
    </main>
  );
}
