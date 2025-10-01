import { Target, BookOpen, Code, Lightbulb } from "lucide-react";
const AboutSection = () => {
  return <section id="about" className="section-padding bg-secondary/50">
      <div className="container-width">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="professional-heading">
              About Me
            </h2>
            <div className="w-20 h-1 bg-primary mx-auto mb-6"></div>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              AI/ML student passionate about technology and social impact
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <p className="text-lg text-muted-foreground leading-relaxed">
                B.Tech AI/ML student focused on developing innovative solutions that create social impact. 
                I combine technical expertise with social consciousness to build meaningful applications.
              </p>

              <div className="flex flex-wrap gap-4 mt-8">
                <span className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium">AI/ML Specialist</span>
                <span className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium">Problem Solver</span>
                <span className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium">Social Impact</span>
              </div>
            </div>

            
          </div>
        </div>
      </div>
    </section>;
};
export default AboutSection;