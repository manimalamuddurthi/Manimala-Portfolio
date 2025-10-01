import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import EducationSection from "@/components/EducationSection";
import SkillsSection from "@/components/SkillsSection";
import ProjectsSection from "@/components/ProjectsSection";
import ParticipationsSection from "@/components/ParticipationsSection";
const Index = () => {
  return <div className="min-h-screen">
      <Navigation />
      <main>
        <HeroSection />
        <AboutSection />
        <EducationSection />
        <SkillsSection />
        <ProjectsSection />
        <ParticipationsSection />
      </main>
      
      {/* Footer */}
      <footer className="bg-foreground text-background py-8">
        <div className="container-width section-padding">
          <div className="max-w-6xl mx-auto text-center">
            <p className="text-background/80 mb-4">© 2025 Muddurthi Manimala. All rights reserved.</p>
            <p className="text-background/60 text-sm">
              Built with passion for AI/ML and social impact
            </p>
          </div>
        </div>
      </footer>
    </div>;
};
export default Index;