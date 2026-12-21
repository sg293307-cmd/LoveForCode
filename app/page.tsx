import { About } from "@/components/About";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { IdCardSection } from "@/components/IdCardSection";
import { Prizes } from "@/components/Prizes";
import { Sponsors } from "@/components/Sponsors";
import { TeamStatus } from "@/components/TeamStatus";
import { Themes } from "@/components/Themes";
import { Timeline } from "@/components/Timeline";
import { Tracks } from "@/components/Tracks";

export default function HomePage() {
  return (
    <>
      <main id="main">
        <Hero />
        <Tracks />
        <Themes />
        <Prizes />
        <Timeline />
        <IdCardSection />
        <TeamStatus />
        <About />
        <Sponsors />
      </main>
      <Footer />
    </>
  );
}
