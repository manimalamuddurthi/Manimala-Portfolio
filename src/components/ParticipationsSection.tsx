import { Award, Trophy, Users, Calendar } from "lucide-react";

const ParticipationsSection = () => {
  const participations = [
    {
      title: "Smart India Hackathon",
      type: "Hackathon",
      role: "Participant",
      description: "Participated in India's biggest hackathon fostering innovation and technology solutions for real-world problems.",
      skills: ["Problem Solving", "Innovation", "Team Collaboration", "Technology Solutions"],
      icon: Trophy,
      color: "bg-gradient-to-br from-blue-500/10 to-blue-600/10 border-blue-500/20"
    },
    {
      title: "Myntra Hackathon",
      type: "Hackathon", 
      role: "Participant",
      description: "Competed in Myntra's hackathon focused on e-commerce innovation and fashion technology solutions.",
      skills: ["E-commerce Solutions", "Fashion Tech", "UI/UX Design", "Full Stack Development"],
      icon: Trophy,
      color: "bg-gradient-to-br from-purple-500/10 to-purple-600/10 border-purple-500/20"
    },
    {
      title: "Street Cause",
      type: "Social Initiative",
      role: "Coordinator", 
      description: "Led donation drives and campaigns for environmental conservation and animal welfare as a coordinator.",
      skills: ["Leadership", "Social Impact", "Campaign Management", "Community Engagement"],
      icon: Users,
      color: "bg-gradient-to-br from-green-500/10 to-green-600/10 border-green-500/20"
    },
    {
      title: "DevFest",
      type: "Conference",
      role: "Participant",
      description: "Attended DevFest to learn about the latest in Google technologies, developer tools, and industry trends.",
      skills: ["Google Technologies", "Developer Tools", "Industry Trends", "Networking"],
      icon: Award,
      color: "bg-gradient-to-br from-orange-500/10 to-orange-600/10 border-orange-500/20"
    }
  ];

  return (
    <section id="participations" className="section-padding">
      <div className="container-width">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-6">Participations & Certificates</h2>
            <div className="w-24 h-1 bg-gradient-primary mx-auto rounded-full mb-8"></div>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              My involvement in hackathons, social initiatives, conferences, and professional development activities.
            </p>
          </div>

          {/* Participations Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {participations.map((item, index) => {
              const IconComponent = item.icon;
              return (
                <div
                  key={index}
                  className={`${item.color} rounded-2xl p-6 border transition-all duration-300 hover:shadow-lg hover:-translate-y-1`}
                >
                  {/* Header */}
                  <div className="flex items-start gap-4 mb-4">
                    <div className="p-3 bg-primary/10 rounded-lg flex-shrink-0">
                      <IconComponent className="text-primary" size={24} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-semibold text-primary bg-primary/10 px-2 py-1 rounded-full">
                          {item.type}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-foreground mb-1">
                        {item.title}
                      </h3>
                      <p className="text-sm font-medium text-primary">
                        {item.role}
                      </p>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {item.description}
                  </p>

                  {/* Skills */}
                  <div>
                    <h4 className="text-sm font-semibold text-foreground mb-2">Key Skills & Technologies</h4>
                    <div className="flex flex-wrap gap-2">
                      {item.skills.map((skill, skillIndex) => (
                        <span
                          key={skillIndex}
                          className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded-md border border-border"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Additional Info Section */}
          <div className="bg-card rounded-2xl p-8 border border-border shadow-soft">
            <div className="text-center">
              <div className="inline-flex items-center gap-2 mb-4 text-primary">
                <Calendar size={20} />
                <span className="font-semibold">Continuous Learning</span>
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Growing Through Experience
              </h3>
              <p className="text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Each participation has contributed to my growth as an AI/ML engineer and social contributor. 
                From technical hackathons that challenged my problem-solving abilities to leadership roles in social causes, 
                these experiences have shaped my perspective on technology's potential for positive impact.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ParticipationsSection;