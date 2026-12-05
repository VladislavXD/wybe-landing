"use client";

import React, { useCallback, useState } from "react";
import Navbar from "@/components/Navbar";
import LiveTicker from "@/components/LiveTicker";
import HeroSection from "@/components/HeroSection";
import Manifesto from "@/components/Manifesto";
import ModulesScene from "@/components/ModulesScene";
import ScrollStory from "@/components/ScrollStory";
import FoodMenuDemo from "@/components/FoodMenuDemo";
import ReviewsDemo from "@/components/ReviewsDemo";
import LiveDemoSimulator from "@/components/LiveDemoSimulator";
import VenueTypesShowcase from "@/components/VenueTypesShowcase";
import RevenueCalculator from "@/components/RevenueCalculator";
import QrGeneratorPreview from "@/components/QrGeneratorPreview";
import ServiceStack from "@/components/ServiceStack";
import PilotOffer from "@/components/PilotOffer";
import FAQSection from "@/components/FAQSection";
import ContactModal from "@/components/ContactModal";
import Footer from "@/components/Footer";
import { PageMotion } from "@/components/wybe/PageMotion";
import { ScrollProgress } from "@/components/wybe/ScrollProgress";

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const open = useCallback(() => setIsModalOpen(true), []);
  const close = useCallback(() => setIsModalOpen(false), []);

  return (
    <>
      <PageMotion />
      <ScrollProgress />
      <Navbar onOpenModal={open} />
      <main className="relative min-h-screen overflow-x-clip bg-wy-bg text-wy-cream">
        <HeroSection onOpenModal={open} />
        <LiveTicker />
        <Manifesto />
        <ModulesScene />
        <ScrollStory />
        <LiveDemoSimulator />
        <FoodMenuDemo />
        <ReviewsDemo />
        <ServiceStack />
        <VenueTypesShowcase />
        <RevenueCalculator />
        <QrGeneratorPreview />
        <PilotOffer onOpenModal={open} />
        <FAQSection />
      </main>
      <Footer />
      <ContactModal isOpen={isModalOpen} onClose={close} />
    </>
  );
}
