import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import Navbar from "@/components/Navbar";
import ProcessSection from "@/components/Process";
import ServicesSection from "@/components/Services";
import TechStackSection from "@/components/TechStack";
import React from "react";

function page() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <ServicesSection />
      <TechStackSection />
      <ProcessSection />
      <Footer />
    </>
  );
}

export default page;
