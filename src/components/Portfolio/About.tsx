const About = () => {
  return (
    <section id="about" className="py-20 bg-[hsl(var(--section-bg))]">
      <div className="section-container">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl lg:text-5xl font-bold text-gradient mb-6">
            About Me
          </h2>
          <div className="w-20 h-1 bg-[var(--gradient-primary)] mx-auto rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Bio */}
          <div className="space-y-6 animate-fade-in animate-delay-200">
            <div className="space-y-4 text-[hsl(var(--text-secondary))] leading-relaxed text-lg">
              <p>
                Software Engineer with <span className="text-[hsl(var(--highlight))] font-semibold">1+ year of experience</span> in 
                full-stack development using ASP.NET Web Forms, C#, and SQL Server, currently contributing to 
                enterprise healthcare systems at <span className="text-[hsl(var(--highlight))] font-semibold">Carelon Global Solutions</span>.
              </p>
              <p>
                Proven expertise in building scalable modules, handling production defects, and improving UI-backend integrations. 
                Passionate about clean code, system design, and debugging backend workflows.
              </p>
              <p>
                Open to roles in <span className="text-[hsl(var(--highlight))] font-semibold">.NET, Python, Java, and Full Stack Development</span>.
              </p>
            </div>
          </div>

          {/* Education & Stats */}
          <div className="space-y-8 animate-fade-in animate-delay-400">
            {/* Education */}
            <div className="card-portfolio">
              <h3 className="text-xl font-semibold text-[hsl(var(--text-primary))] mb-4">Education</h3>
              <div className="space-y-2">
                <div className="text-[hsl(var(--highlight))] font-semibold">
                  Bachelor of Engineering in Computer Science and Engineering
                </div>
                <div className="text-[hsl(var(--text-secondary))]">
                  Presidency University, Bangalore, Karnataka
                </div>
                <div className="text-[hsl(var(--text-muted))] text-sm">
                  2020 – 2024
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center card-portfolio">
                <div className="text-3xl font-bold text-gradient mb-2">1+</div>
                <div className="text-[hsl(var(--text-secondary))] text-sm">Years of Experience</div>
              </div>
              <div className="text-center card-portfolio">
                <div className="text-3xl font-bold text-gradient mb-2">10+</div>
                <div className="text-[hsl(var(--text-secondary))] text-sm">Technologies</div>
              </div>
              <div className="text-center card-portfolio">
                <div className="text-3xl font-bold text-gradient mb-2">5+</div>
                <div className="text-[hsl(var(--text-secondary))] text-sm">Projects Completed</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;