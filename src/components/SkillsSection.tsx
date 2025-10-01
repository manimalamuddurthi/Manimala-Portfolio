import { Code, Database, Globe, Terminal, Cpu, Brain } from "lucide-react";
const SkillsSection = () => {
  const skillCategories = [{
    category: "Programming & Development",
    icon: <Code className="text-primary" size={24} />,
    skills: ["Python Programming", "Data Structures & Algorithms", "C Programming (Fundamentals)", "Java Programming (Fundamentals)"]
  }, {
    category: "Database & Web Technologies",
    icon: <Database className="text-primary" size={24} />,
    skills: ["SQL Database Management", "HTML5 & CSS3", "Web Development Basics", "Version Control (Git)"]
  }, {
    category: "AI/ML Specialization",
    icon: <Brain className="text-primary" size={24} />,
    skills: ["Machine Learning Algorithms", "Deep Learning Fundamentals", "Neural Networks", "Data Science & Analytics"]
  }, {
    category: "Development Tools",
    icon: <Terminal className="text-primary" size={24} />,
    skills: ["VS Code Development Environment", "Python Libraries (NumPy, Pandas)", "Machine Learning Frameworks", "Research & Documentation"]
  }];
  return <section id="skills" className="section-padding bg-white">
      <div className="container-width">
        <div className="max-w-5xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="professional-heading">
              Technical Expertise
            </h2>
            <div className="w-20 h-1 bg-primary mx-auto mb-6"></div>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Technical skills in AI/ML and software development
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {skillCategories.map((category, categoryIndex) => <div key={categoryIndex} className="bg-card rounded-lg border border-border shadow-soft p-8 hover:shadow-medium transition-shadow">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    {category.icon}
                  </div>
                  <h3 className="professional-subheading mb-0">
                    {category.category}
                  </h3>
                </div>

                <div className="space-y-3">
                  {category.skills.map((skill, skillIndex) => <div key={skillIndex} className="flex items-center gap-3 p-3 rounded-md hover:bg-secondary/50 transition-colors">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span className="font-medium text-foreground">
                        {skill}
                      </span>
                    </div>)}
                </div>
              </div>)}
          </div>

          {/* Professional Development */}
          
        </div>
      </div>
    </section>;
};
export default SkillsSection;