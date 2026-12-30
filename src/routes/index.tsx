import { createFileRoute } from "@tanstack/react-router";

import About from "@/components/site/About";
import Areas from "@/components/site/Areas";
import Capabilities from "@/components/site/Capabilities";
import Contact from "@/components/site/Contact";
import ConsultationPopup from "@/components/site/ConsultationPopup";
import Counters from "@/components/site/Counters";
import Emergency from "@/components/site/Emergency";
import FAQ from "@/components/site/FAQ";
import ADAssist from "@/components/site/ADAssist";
import ServiceFinder from "@/components/site/ServiceFinder";
import Footer from "@/components/site/Footer";
import Gallery from "@/components/site/Gallery";
import Header from "@/components/site/Header";
import Hero from "@/components/site/Hero";
import Process from "@/components/site/Process";
import Partners from "@/components/site/Partners";
import Projects from "@/components/site/Projects";
import Recognition from "@/components/site/Recognition";
import Services from "@/components/site/Services";
import Testimonials from "@/components/site/Testimonials";
import TrustBadges from "@/components/site/TrustBadges";
import WhyUs from "@/components/site/WhyUs";
import RealWorkPortfolio, { homeShopImages, homeShopVideos } from "@/components/site/RealWorkPortfolio";

const TITLE = "AD Sons & Co. — Plumbing-Led MEP Solutions, Lahore";
const DESCRIPTION =
  "Plumbing-led mechanical, electrical and plumbing (MEP) solutions for commercial plazas, shopping malls, offices, marts and industrial facilities in Lahore. Projects include SQ 99 Mall, Zubaida Heights and Pearl One in Bahria Town.";
const SHORT_DESCRIPTION =
  "Plumbing-led MEP solutions for commercial plazas, shopping malls, offices and industrial facilities in Lahore.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { name: "author", content: "AD Sons & Co." },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: SHORT_DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: SHORT_DESCRIPTION },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-background">
      <Header />
      <main>
        <Hero />
        <Process />
        <Projects />
        <Recognition />
        <Capabilities />
        <TrustBadges />
        <Counters />
        <WhyUs />
        <section className="container-px mx-auto max-w-7xl pb-16">
          <RealWorkPortfolio
            eyebrow="Home & Shop Repairs"
            heading="Home and shop service examples."
            videos={homeShopVideos}
            images={homeShopImages}
          />
        </section>
        <Services />
        <ServiceFinder />
        <Emergency />
        <About />
        <Gallery />
        <Areas />
        <Testimonials />
        <FAQ />
        <Partners />
        <Contact />
      </main>
      <Footer />
      <ADAssist />
      <ConsultationPopup />
    </div>
  );
}
