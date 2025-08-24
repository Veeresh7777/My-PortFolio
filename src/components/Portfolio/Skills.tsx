const Skills = () => {
  const skillCategories = [
    {
      title: "Languages",
      skills: ["C", "C#", "Java", "Python", "JavaScript", "SQL"],
      icon: "💻"
    },
    {
      title: "Web Technologies",
      skills: ["HTML", "CSS", "ASP.NET Web Forms", "AJAX", "REST API"],
      icon: "🌐"
    },
    {
      title: "Frameworks & Tools",
      skills: ["Bitbucket", "Git", "Postman", "Jira", "Robot Framework"],
      icon: "🛠️"
    },
    {
      title: "Database",
      skills: ["SQL Server", "Stored Procedures", "Triggers", "Joins", "MongoDB"],
      icon: "🗄️"
    },
    {
      title: "Concepts",
      skills: ["Agile/Scrum", "SDLC", "UI-DB Flow", "Debugging", "Production Deployment"],
      icon: "⚡"
    },
    {
      title: "Other",
      skills: ["OOP", "Data Structures", "Algorithms", "Database Normalization"],
      icon: "🎯"
    }
  ];

  return (
    <section id="skills" className="py-20 bg-[hsl(var(--section-bg))]">
      <div className="section-container">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl lg:text-5xl font-bold text-gradient mb-6">
            Skills & Technologies
          </h2>
          <div className="w-20 h-1 bg-[var(--gradient-primary)] mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <div 
              key={category.title} 
              className={`card-portfolio hover:shadow-[var(--shadow-glow)] transition-all duration-300 animate-fade-in`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center mb-4">
                <span className="text-2xl mr-3" role="img" aria-label={category.title}>
                  {category.icon}
                </span>
                <h3 className="text-xl font-bold text-[hsl(var(--text-primary))]">
                  {category.title}
                </h3>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span 
                    key={skill}
                    className="px-3 py-1 bg-[hsl(var(--muted))] text-[hsl(var(--text-secondary))] text-sm rounded-full hover:bg-[hsl(var(--highlight))] hover:text-[hsl(var(--primary-foreground))] transition-colors duration-200 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Additional Skills Highlight */}
        <div className="mt-16 text-center animate-fade-in animate-delay-600">
          <div className="inline-flex items-center space-x-4 bg-[hsl(var(--card))] rounded-full px-8 py-4 shadow-[var(--shadow-card)]">
            <div className="text-[hsl(var(--text-secondary))] text-sm">
              Currently exploring:
            </div>
            <div className="flex space-x-3">
              {["React", "Node.js", "Docker", "AWS"].map((tech) => (
                <span key={tech} className="text-[hsl(var(--highlight))] font-semibold text-sm">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;