import { Button } from "@/components/ui/button";

const profileImage = "https://i.postimg.cc/02VKp1Wy/IMG-3774-JPEG.jpg";

const Hero = () => {
  const scrollToProjects = () => {
    const element = document.getElementById("projects");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const downloadResume = () => {
    const link = document.createElement("a");
    link.href = "/Veeresh_Resume.pdf"; // file in public folder
    link.download = "Veeresh_Shetty_Resume.pdf"; // name for the downloaded file
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[var(--gradient-hero)]"></div>
      <div className="absolute top-20 left-10 w-72 h-72 bg-[hsl(var(--highlight))] rounded-full opacity-10 blur-3xl animate-float"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-[hsl(var(--secondary))] rounded-full opacity-10 blur-3xl animate-float" style={{ animationDelay: "1s" }}></div>
      
      <div className="section-container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-8 animate-fade-in">
            <div className="space-y-4">
              <div className="text-[hsl(var(--text-secondary))] text-lg font-medium">
                Hello, I'm
              </div>
              <h1 className="text-5xl lg:text-7xl font-bold text-gradient leading-tight">
                Veeresh Shetty
              </h1>
              <h2 className="text-2xl lg:text-3xl font-semibold text-[hsl(var(--text-primary))] leading-relaxed">
                Software Engineer | Full-Stack Developer | Problem Solver
              </h2>
              <p className="text-lg text-[hsl(var(--text-secondary))] leading-relaxed max-w-xl">
                Passionate about clean code, system design, and debugging backend workflows. 
                Currently building enterprise healthcare systems at Carelon Global Solutions.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button 
                onClick={scrollToProjects}
                className="btn-primary px-8 py-3 text-lg font-semibold rounded-lg"
              >
                View My Work
              </Button>
              <Button 
                onClick={downloadResume}
                variant="outline"
                className="border-[hsl(var(--text-secondary))] text-[hsl(var(--text-secondary))] hover:bg-[hsl(var(--text-secondary))] hover:text-[hsl(var(--primary-foreground))] px-8 py-3 text-lg font-semibold rounded-lg"
              >
                My Resume
              </Button>
            </div>
          </div>

          {/* Profile Image */}
          <div className="flex justify-center lg:justify-end animate-fade-in animate-delay-200">
            <div className="relative">
              <div className="absolute inset-0 bg-[var(--gradient-primary)] rounded-full blur-2xl opacity-20 scale-110"></div>
              <div className="relative w-80 h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-4 border-[hsl(var(--highlight))] shadow-[var(--shadow-glow)]">
                <img 
                  src={profileImage} 
                  alt="Veeresh Shetty - Software Engineer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
