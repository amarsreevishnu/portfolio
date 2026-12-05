import { MotionConfig } from 'framer-motion';
import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import MouseSpotlight from './components/MouseSpotlight';
import StudioBackdrop from './components/StudioBackdrop';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HeroSection from './sections/HeroSection';
import AboutSection from './sections/AboutSection';
import SkillsSection from './sections/SkillsSection';
import ExperienceSection from './sections/ExperienceSection';
import EducationSection from './sections/EducationSection';
import ProjectsSection from './sections/ProjectsSection';
import ContactSection from './sections/ContactSection';

function SectionDivider() {
  return (
    <div aria-hidden="true" className="mx-auto max-w-6xl xl:max-w-7xl 2xl:max-w-[82rem] px-4 sm:px-6">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent" />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#090c10] text-zinc-100 antialiased">
        {/* Skip link for keyboard accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:rounded-xl focus:bg-emerald-500 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-zinc-950"
        >
          Skip to main content
        </a>

        <Preloader />
        <CustomCursor />
        <MouseSpotlight />
        <StudioBackdrop />

        <Navbar />

        <main id="main-content" className="relative z-20">
          <HeroSection />
          <SectionDivider />
          <AboutSection />
          <SectionDivider />
          <SkillsSection />
          <SectionDivider />
          <ExperienceSection />
          <SectionDivider />
          <EducationSection />
          <SectionDivider />
          <ProjectsSection />
          <SectionDivider />
          <ContactSection />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
