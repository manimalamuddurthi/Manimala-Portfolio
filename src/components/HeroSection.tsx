import { ArrowDown, Download, Github, Linkedin, Mail, MapPin, Phone, Code, ChevronDown } from "lucide-react";
import manimalaPhoto from "@/assets/manimala-photo-latest.jpg";
const HeroSection = () => {
  const scrollToAbout = () => {
    const aboutSection = document.getElementById("about");
    if (aboutSection) {
      aboutSection.scrollIntoView({
        behavior: "smooth"
      });
    }
  };
  return <section id="home" className="min-h-screen flex items-center justify-center relative bg-white">
      {/* Professional Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
        backgroundImage: `radial-gradient(circle at 25% 25%, hsl(210 100% 25%) 1px, transparent 1px)`,
        backgroundSize: '40px 40px'
      }}></div>
      </div>

      <div className="container-width section-padding relative z-10">
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Content */}
            <div className="text-left">
              <div className="mb-8">
                <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight text-inherit lg:text-6xl">
                  <span className="text-primary">Muddurthi</span> <span className="text-primary">Manimala</span>
                </h1>
                <p className="text-xl md:text-2xl font-medium text-muted-foreground mb-6">
                  Artificial Intelligence and Machine Learning Engineer
                </p>
                <p className="text-lg text-muted-foreground max-w-lg leading-relaxed px-0">B.Tech AI/ML student focused on innovative technology solutions.</p>
              </div>

              {/* Professional Info Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                <div className="bg-secondary rounded-lg p-4 text-center border border-border">
                  <MapPin className="mx-auto mb-2 text-primary" size={20} />
                  <p className="text-sm font-medium text-muted-foreground">Andhra Pradesh</p>
                </div>
                <div className="bg-secondary rounded-lg p-4 text-center border border-border">
                  <Mail className="mx-auto mb-2 text-primary" size={20} />
                  <p className="text-sm font-medium text-muted-foreground">Open to Opportunities</p>
                </div>
                <div className="bg-secondary rounded-lg p-4 text-center border border-border">
                  <Phone className="mx-auto mb-2 text-primary" size={20} />
                  <p className="text-sm font-medium text-muted-foreground">+91 9110574423</p>
                </div>
              </div>

              {/* Professional Actions */}
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <button onClick={scrollToAbout} className="btn-primary group">
                  View Portfolio
                  <ChevronDown className="ml-2 group-hover:translate-y-1 transition-transform" size={18} />
                </button>
                <a href="mailto:manimalamuddurthi190906@gmail.com" className="btn-outline group">
                  <Mail className="mr-2" size={18} />
                  Get In Touch
                </a>
              </div>

              {/* Professional Social Links */}
              <div className="flex gap-6">
                <a href="https://linkedin.com/in/manimala-muddurthi-99507a326" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors" aria-label="LinkedIn Profile">
                  <Linkedin size={24} />
                </a>
                <a href="https://github.com/manimalamuddurthi" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors" aria-label="GitHub Profile">
                  <Github size={24} />
                </a>
                <a href="https://www.hackerrank.com/profile/manimalamuddurt1" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors" aria-label="HackerRank Profile">
                  <Code size={24} />
                </a>
              </div>
            </div>

            {/* Professional Photo */}
            <div className="hidden lg:flex justify-center">
              <div className="relative">
                <img 
                  src={manimalaPhoto} 
                  alt="Muddurthi Manimala - AI/ML Student and Developer"
                  className="w-80 h-80 object-cover rounded-full shadow-2xl border-4 border-primary/20"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent rounded-full"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="flex justify-center mt-16">
          <div className="animate-bounce text-muted-foreground">
            <ChevronDown size={28} />
          </div>
        </div>
      </div>
    </section>;
};
export default HeroSection;