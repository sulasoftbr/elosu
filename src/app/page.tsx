import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { Stats } from "@/components/stats";
import { Match } from "@/components/match";
import { HowItWorks } from "@/components/how-it-works";
import { Companies } from "@/components/companies";
import { Expectations } from "@/components/expectations";
import { Cta } from "@/components/cta";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex flex-1 flex-col">
        <Hero />
        <Stats />
        <Match />
        <HowItWorks />
        <Companies />
        <Expectations />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
