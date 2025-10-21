import Image from "next/image";
import HeroSlider from "./components/HeroSlider/page";
import DesignLines from "./components/DesignLine/page";
import PromoSlider from "./components/PromoSlider/page";
import Manufacturing from "./components/Manufactioring/page";
import MotorSection from "./components/MotorSection/page";
import Wheel3DSection from "./components/Wheel3DSection/page";
import Navbar from "./components/Navbar/Navbar.server";
import Footer from "./components/Footer/page";

export default function Home() {
  return (
    <>
      <Navbar />
      <HeroSlider />
      <DesignLines />
      <PromoSlider />
      <Manufacturing />
      <MotorSection />
      <Wheel3DSection />
      <Footer />
    </>
  );
}
