import Header from "../components/Header";
import Footer from "../components/Footer";
import ScrollTop from "../components/ScrollTop";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Testimonial from "../components/Testimonial";
import Hero from '../components/home/Hero';

export default function Home() {
  // useEffect is used to to run code after React renders the UI
  useEffect(() => {
    AOS.init({
      duration: 600,
      easing: "ease-in-out",
      once: true,
      mirror: false,
    });
  }, []);
  // If you remove [] 👉 This means: Runs on every render ❌ Bad performance ❌

  return (
    <>
      <Header />

      <main className="main">
        {/* Hero Section */}
        <Hero />
        {/* /Hero Section */}
        
      </main>

      <Footer />
      <ScrollTop />
    </>
  );
}
