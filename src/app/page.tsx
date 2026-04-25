import Header from "@/components/Header";
import BannerCarousel from "@/components/BannerCarousel";
import PalBase from "@/components/PalBase";
import CaseStudies from "@/components/CaseStudies";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <BannerCarousel />
        <PalBase />
        <CaseStudies />
      </main>
      <Footer />
    </>
  );
}
