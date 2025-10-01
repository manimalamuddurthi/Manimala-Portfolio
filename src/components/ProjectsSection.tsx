import { ExternalLink, Github, Code, Users, Linkedin, Mail } from "lucide-react";
const ProjectsSection = () => {
  const project = {
    title: "Renzo – Turning Passion into Profession",
    description: "Social media platform for talent showcasing through videos.",
    technologies: ["HTML", "CSS", "JavaScript", "Python"],
    features: ["Video uploads", "Talent showcase", "Professional networking"],
    purpose: "Turn hobbies into opportunities",
    socialInitiative: {
      title: "Street Cause - Coordinator",
      description: "Led donation drives and campaigns for environmental conservation and animal welfare"
    }
  };
  return <section id="projects" className="section-padding">
      <div className="container-width">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-6 mx-[7px]">Projects</h2>
            <div className="w-24 h-1 bg-gradient-primary mx-auto rounded-full mb-8"></div>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Projects and initiatives
            </p>
          </div>

          {/* Main Project Card */}
          <div className="bg-card rounded-2xl shadow-soft border border-border overflow-hidden">
            {/* Header */}
            <div className="bg-gradient-primary p-6 text-primary-foreground">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-primary-foreground/10 rounded-lg">
                  <Code size={24} />
                </div>
                <h3 className="text-2xl font-bold">{project.title}</h3>
              </div>
              <p className="text-primary-foreground/90">
                {project.description}
              </p>
            </div>

            {/* Content */}
            <div className="p-6">
              <div className="grid md:grid-cols-2 gap-6">
                {/* Features */}
                <div className="bg-inherit">
                  <h4 className="font-semibold mb-3 text-inherit">Features</h4>
                  <div className="space-y-2 mb-4">
                    {project.features.map((feature, index) => <div key={index} className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </div>)}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    <strong>Purpose:</strong> {project.purpose}
                  </p>
                </div>
                
                {/* Technologies */}
                <div>
                  <h4 className="font-semibold text-foreground mb-3">Technologies</h4>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech, index) => <span key={index} className="px-3 py-1 bg-gradient-primary text-primary-foreground rounded-full text-xs font-medium">
                        {tech}
                      </span>)}
                  </div>
                  
                  {/* GitHub Link */}
                  <a 
                    href="https://github.com/manimalamuddurthi/Renzo.git" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-foreground text-background rounded-lg hover:bg-foreground/90 transition-colors text-sm font-medium"
                  >
                    <Github size={18} />
                    View on GitHub
                  </a>
                  
                  {/* Social Initiatives */}
                  
                </div>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="mt-8 text-center bg-gradient-subtle rounded-2xl p-6 border border-border">
            <h4 className="text-xl font-semibold gradient-text mb-4">Connect With Me</h4>
            <div className="flex flex-wrap items-center justify-center gap-6 text-muted-foreground">
              <a href="https://github.com/manimalamuddurthi" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-primary transition-colors cursor-pointer">
                <Github size={16} />
                <span className="text-sm">GitHub</span>
              </a>
              <a href="https://linkedin.com/in/manimala-muddurthi-99507a326" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-primary transition-colors cursor-pointer">
                <Linkedin size={16} />
                <span className="text-sm">LinkedIn</span>
              </a>
              <a href="https://www.hackerrank.com/profile/manimalamuddurt1" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-primary transition-colors cursor-pointer">
                <Code size={16} />
                <span className="text-sm">HackerRank</span>
              </a>
              <a href="mailto:manimalamuddurthi190906@gmail.com" className="flex items-center gap-2 hover:text-primary transition-colors cursor-pointer">
                <Mail size={16} />
                <span className="text-sm">Email</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>;
};
export default ProjectsSection;