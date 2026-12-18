import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection, SkillsSection } from './components/AboutAndSkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import {
  CertificationsSection,
  EducationSection,
  HackathonsSection,
} from './components/CredentialsSection';
import { ContactFooter } from './components/ContactFooter';

export default function App() {
  return (
    <div className="min-h-screen bg-[#060D1A] text-slate-100">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <EducationSection />
        <CertificationsSection />
        <HackathonsSection />
        <ContactFooter />
      </main>
    </div>
  );
}
