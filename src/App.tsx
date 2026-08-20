import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { BrandStatement } from './components/BrandStatement';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ProcessSection } from './components/ProcessSection';
import { ToolsSection } from './components/ToolsSection';
import { WhyWorkSection } from './components/WhyWorkSection';
import { CredibilitySection } from './components/CredibilitySection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { CaseStudyModal } from './components/CaseStudyModal';
import { StrategyAuditModal } from './components/StrategyAuditModal';
import { CustomCursor } from './components/CustomCursor';
import { ProjectItem } from './types';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [auditModalOpen, setAuditModalOpen] = useState(false);
  const [prefilledService, setPrefilledService] = useState('Complete Digital Strategy & Scale');

  // Track active section for navigation indicator
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'expertise', 'work', 'process', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleOpenAuditModal = (serviceName?: string) => {
    if (serviceName) {
      setPrefilledService(serviceName);
    }
    setAuditModalOpen(true);
  };

  const handleSelectServiceFromCard = (serviceTitle: string) => {
    setPrefilledService(serviceTitle);
    setAuditModalOpen(true);
  };

  const handleExploreWork = () => {
    const workSection = document.getElementById('work');
    if (workSection) {
      workSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleExploreJourney = () => {
    const processSection = document.getElementById('process');
    if (processSection) {
      processSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#070707] text-[#F8F8F5] selection:bg-[#F4FF5A] selection:text-[#071B5C] font-sans antialiased overflow-x-hidden">
      {/* Luxury Custom Interactive Cursor (Desktop) */}
      <CustomCursor />

      {/* Primary Sticky Header */}
      <Header
        onOpenAuditModal={() => handleOpenAuditModal()}
        activeSection={activeSection}
      />

      {/* Main Content Flow */}
      <main className="relative">
        {/* 1. Hero Section */}
        <Hero
          onOpenAuditModal={() => handleOpenAuditModal()}
          onExploreWork={handleExploreWork}
        />

        {/* 2. Brand Authority Statement */}
        <BrandStatement />

        {/* 3. About the Founder Section */}
        <AboutSection
          onExploreJourney={handleExploreJourney}
          onOpenAuditModal={() => handleOpenAuditModal()}
        />

        {/* 4. Core Expertise & Services Section */}
        <ServicesSection onSelectService={handleSelectServiceFromCard} />

        {/* 5. Credibility Pillars */}
        <CredibilitySection />

        {/* 6. Selected Work Portfolio & Case Studies */}
        <PortfolioSection onSelectProject={(project) => setSelectedProject(project)} />

        {/* 7. Methodology & Process Blueprint */}
        <ProcessSection />

        {/* 8. Stack & Tools Suite */}
        <ToolsSection />

        {/* 9. Why Work With Aditya Raj Vidyarthi */}
        <WhyWorkSection />

        {/* 10. Testimonials & Client Endorsements */}
        <TestimonialsSection />

        {/* 11. Final Contact & Strategic Consultation Section */}
        <ContactSection
          initialService={prefilledService}
          onExploreWork={handleExploreWork}
        />
      </main>

      {/* Luxury Footer */}
      <Footer onOpenAuditModal={() => handleOpenAuditModal()} />

      {/* Interactive Case Study Modal */}
      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onBookConsultation={() => handleOpenAuditModal(selectedProject?.title)}
      />

      {/* Strategic Consultation Audit Modal */}
      <StrategyAuditModal
        isOpen={auditModalOpen}
        onClose={() => setAuditModalOpen(false)}
        initialService={prefilledService}
      />
    </div>
  );
}
