const Experience = () => {
  return (
    <section id="experience" className="py-20">
      <div className="section-container">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl lg:text-5xl font-bold text-gradient mb-6">
            Experience
          </h2>
          <div className="w-20 h-1 bg-[var(--gradient-primary)] mx-auto rounded-full"></div>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Timeline */}
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-[hsl(var(--border))]"></div>
            
            {/* Experience Item */}
            <div className="relative pl-20 pb-12 animate-fade-in animate-delay-200">
              {/* Timeline dot */}
              <div className="absolute left-6 top-8 w-4 h-4 bg-[hsl(var(--highlight))] rounded-full border-4 border-[hsl(var(--background))] shadow-[var(--shadow-glow)]"></div>
              
              {/* Content */}
              <div className="card-portfolio">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-[hsl(var(--text-primary))] mb-1">
                      Software Engineer (Full Stack – .NET, SQL)
                    </h3>
                    <div className="text-[hsl(var(--highlight))] font-semibold">
                      Carelon Global Solutions
                    </div>
                  </div>
                  <div className="mt-2 lg:mt-0 text-right">
                    <div className="text-[hsl(var(--text-secondary))] font-medium">
                      Sept 2024 – Present
                    </div>
                    <div className="text-[hsl(var(--text-muted))] text-sm">
                      Bangalore, India
                    </div>
                  </div>
                </div>
                
                <div className="space-y-3 text-[hsl(var(--text-secondary))]">
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-[hsl(var(--highlight))] rounded-full mt-2 flex-shrink-0"></div>
                    <p>Developed tab-based UI modules and backend workflows for enterprise healthcare systems</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-[hsl(var(--highlight))] rounded-full mt-2 flex-shrink-0"></div>
                    <p>Built comprehensive Action Log system for auditing user-driven updates and system changes</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-[hsl(var(--highlight))] rounded-full mt-2 flex-shrink-0"></div>
                    <p>Resolved critical production defects and optimized SQL performance for better system efficiency</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-[hsl(var(--highlight))] rounded-full mt-2 flex-shrink-0"></div>
                    <p>Collaborated in Agile sprints with QA, Database, and Onshore teams in cross-functional environment</p>
                  </div>
                </div>
                
                {/* Technologies used */}
                <div className="mt-6 pt-4 border-t border-[hsl(var(--border))]">
                  <div className="text-[hsl(var(--text-muted))] text-sm mb-2">Technologies Used:</div>
                  <div className="flex flex-wrap gap-2">
                    {["ASP.NET Web Forms", "C#", "SQL Server", "JavaScript", "AJAX", "Git", "Agile/Scrum"].map((tech) => (
                      <span key={tech} className="px-3 py-1 bg-[hsl(var(--muted))] text-[hsl(var(--text-secondary))] text-xs rounded-full">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;