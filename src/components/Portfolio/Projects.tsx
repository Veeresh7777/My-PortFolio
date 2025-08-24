import { Button } from "@/components/ui/button";

const Projects = () => {
  const projects = [
    {
      title: "IntelliSecure: Smart Access Management System",
      description: "A comprehensive role-based access control system with JWT authentication, session handling, and MongoDB analytics for enterprise security management.",
      technologies: ["ASP.NET", "C#", "SQL Server", "MongoDB", "JWT", "JavaScript"],
      features: [
        "Role-based access control",
        "JWT authentication system",
        "Session management",
        "MongoDB analytics dashboard",
        "Real-time security monitoring"
      ],
      status: "Enterprise Project"
    },
    {
      title: "Bike Rental Management System",
      description: "A full-stack web application for managing bike rentals with real-time booking, cost calculations, and user authentication features.",
      technologies: ["Node.js", "JavaScript", "MySQL", "REST API", "HTML", "CSS"],
      features: [
        "Real-time booking system",
        "RESTful API design",
        "Session authentication",
        "Rental cost calculations",
        "User management dashboard"
      ],
      status: "Web Application"
    }
  ];

  return (
    <section id="projects" className="py-20">
      <div className="section-container">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl lg:text-5xl font-bold text-gradient mb-6">
            Projects
          </h2>
          <div className="w-20 h-1 bg-[var(--gradient-primary)] mx-auto rounded-full"></div>
          <p className="text-[hsl(var(--text-secondary))] mt-6 max-w-2xl mx-auto">
            A showcase of my development work, featuring enterprise-level applications and full-stack solutions
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div 
              key={project.title}
              className={`card-portfolio hover:shadow-[var(--shadow-glow)] transition-all duration-300 animate-fade-in group`}
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {/* Project Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <span className="inline-block px-3 py-1 bg-[hsl(var(--highlight))] text-[hsl(var(--primary-foreground))] text-xs font-medium rounded-full mb-3">
                    {project.status}
                  </span>
                  <h3 className="text-xl font-bold text-[hsl(var(--text-primary))] group-hover:text-[hsl(var(--highlight))] transition-colors">
                    {project.title}
                  </h3>
                </div>
              </div>

              {/* Project Description */}
              <p className="text-[hsl(var(--text-secondary))] mb-6 leading-relaxed">
                {project.description}
              </p>

              {/* Features */}
              <div className="mb-6">
                <h4 className="text-[hsl(var(--text-primary))] font-semibold mb-3">Key Features:</h4>
                <ul className="space-y-2">
                  {project.features.map((feature) => (
                    <li key={feature} className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-[hsl(var(--highlight))] rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-[hsl(var(--text-secondary))] text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technologies */}
              <div className="mb-6">
                <div className="text-[hsl(var(--text-muted))] text-sm mb-2">Technologies:</div>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="px-3 py-1 bg-[hsl(var(--muted))] text-[hsl(var(--text-secondary))] text-xs rounded-full">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4 border-t border-[hsl(var(--border))]">
                <Button 
                  variant="outline" 
                  size="sm"
                  className="border-[hsl(var(--highlight))] text-[hsl(var(--highlight))] hover:bg-[hsl(var(--highlight))] hover:text-[hsl(var(--primary-foreground))]"
                >
                  View Details
                </Button>
                <Button 
                  variant="ghost" 
                  size="sm"
                  className="text-[hsl(var(--text-secondary))] hover:text-[hsl(var(--text-primary))]"
                >
                  GitHub
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* More Projects CTA */}
        <div className="text-center mt-16 animate-fade-in animate-delay-600">
          <p className="text-[hsl(var(--text-secondary))] mb-6">
            Interested in seeing more of my work?
          </p>
          <a 
            href="https://github.com/Veeresh7777" 
            target="_blank" 
            rel="noopener noreferrer"
          >
        <Button 
          variant="outline"
          className="border-[hsl(var(--highlight))] text-[hsl(var(--highlight))] hover:bg-[hsl(var(--highlight))] hover:text-[hsl(var(--primary-foreground))] px-8 py-3"
        >
         Visit My GitHub
        </Button>
</a>

        </div>
      </div>
    </section>
  );
};

export default Projects;