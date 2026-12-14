import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MobileCtaBar } from "@/components/MobileCtaBar";
import { Counselor } from "@/components/sections/Counselor";
import { Empathy } from "@/components/sections/Empathy";
import { Faq } from "@/components/sections/Faq";
import { Flow } from "@/components/sections/Flow";
import { Hero } from "@/components/sections/Hero";
import { Pricing } from "@/components/sections/Pricing";
import { Reasons } from "@/components/sections/Reasons";
import { Reservation } from "@/components/sections/Reservation";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Empathy />
        <Reasons />
        <Flow />
        <Counselor />
        <Pricing />
        <Faq />
        <Reservation />
      </main>
      <Footer />
      <MobileCtaBar />
    </>
  );
}
