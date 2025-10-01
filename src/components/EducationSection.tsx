import { GraduationCap, Calendar, MapPin, Trophy } from "lucide-react";
const EducationSection = () => {
  return <section id="education" className="section-padding">
      <div className="container-width">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-6">
              Education
            </h2>
            <div className="w-24 h-1 bg-gradient-primary mx-auto rounded-full mb-8"></div>
          </div>

          {/* Education Card */}
          <div className="bg-card rounded-2xl p-8 shadow-strong border border-border card-hover">
            <div className="flex flex-col lg:flex-row items-start gap-8">
              {/* Icon and Visual */}
              <div className="flex-shrink-0">
                <div className="w-20 h-20 bg-gradient-primary rounded-2xl flex items-center justify-center shadow-glow">
                  <GraduationCap className="text-primary-foreground" size={36} />
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-foreground mb-2">
                    Bachelor of Technology
                  </h3>
                  <p className="text-lg font-semibold text-primary mb-3">
                    Artificial Intelligence and Machine Learning
                  </p>
                  <h4 className="text-xl font-semibold text-foreground mb-4">
                    Lendi Institute of Engineering and Technology
                  </h4>
                </div>

                {/* Details Grid */}
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <Calendar className="text-primary" size={20} />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Duration</p>
                      <p className="font-medium text-foreground">Sept 2023 - May 2027</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-accent/10 rounded-lg">
                      <MapPin className="text-accent" size={20} />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Location</p>
                      <p className="font-medium text-foreground">Vizianagaram, India</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <Trophy className="text-primary" size={20} />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Current CGPA</p>
                      <p className="font-bold text-primary text-lg">8.83</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-accent/10 rounded-lg">
                      <GraduationCap className="text-accent" size={20} />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Academic Year</p>
                      <p className="font-medium text-foreground">3nd Year (Current)</p>
                    </div>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-foreground">Academic Progress</span>
                    <span className="text-sm text-muted-foreground">50% Complete</span>
                  </div>
                  <div className="w-full bg-secondary rounded-full h-2">
                    <div className="bg-gradient-primary h-2 rounded-full transition-all duration-1000" style={{
                    width: '50%'
                  }}></div>
                  </div>
                </div>

                {/* Key Highlights */}
                <div className="bg-gradient-subtle rounded-xl p-6 border border-border">
                  <h5 className="font-semibold text-foreground mb-3">Highlights</h5>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2"></div>
                      <span className="text-muted-foreground">AI/ML specialization</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2"></div>
                      <span className="text-muted-foreground">8.83 CGPA</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2"></div>
                      <span className="text-muted-foreground">Active in technical projects</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>;
};
export default EducationSection;