"use client";

import { useEffect, useState } from "react";
import Header from "@/components/sections/Header";
import Hero from "@/components/sections/Hero";
import FeaturedCourses from "@/components/sections/FeaturedCourses";
import AboutSeller from "@/components/sections/AboutSeller";
import Subscription from "@/components/sections/Subscription";
import Footer from "@/components/sections/Footer";
import AuthModal from "@/components/auth/AuthModal";

export default function Home() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <>
      <AuthModal />
      <div className="relative overflow-x-hidden">
        <Header />
        <main>
          <div id="hero">
            <Hero />
          </div>
          <div id="courses">
            <FeaturedCourses />
          </div>
          <div id="about">
            <AboutSeller />
          </div>
          <div id="contact">
            <Subscription />
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
}