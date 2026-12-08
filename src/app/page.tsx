import dynamic from "next/dynamic";
import { HeroSection } from "@/components/sections/HeroSection";
import { SectionDecode } from "@/components/effects/SectionDecode";

// Hybrid Web2.5 (PRD 1.2): hero renders immediately; heavier interactive
// sections are loaded lazily on the client.
// Urutan section mengikuti arahan reviewer: Projects (kantor) dan Playground
// (mandiri) tepat setelah marquee agar cepat terlihat recruiter, lalu About
// (riwayat kerja + tech stack), Services, dan Guestbook.
const ProjectsSection = dynamic(() => import("@/components/sections/ProjectsSection"));
const ExperienceSection = dynamic(
  () => import("@/components/sections/ExperienceSection"),
);
const ServicesSection = dynamic(() => import("@/components/sections/ServicesSection"));
const GuestbookSection = dynamic(() => import("@/components/sections/GuestbookSection"));

export default function Home() {
  return (
    <>
      <SectionDecode />
      <HeroSection />
      <ProjectsSection />
      <ProjectsSection
        group="personal"
        sectionId="playground"
        title="Playground"
        blurb="Side projects I build to explore and learn."
      />
      <ExperienceSection />
      <ServicesSection />
      <GuestbookSection />
    </>
  );
}
