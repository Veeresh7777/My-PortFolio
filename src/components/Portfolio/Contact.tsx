import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import emailjs from "@emailjs/browser";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const { toast } = useToast();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Send email with EmailJS
    emailjs.send(
      "service_xc7yarc",        // ✅ Your Service ID
      "template_95gt5b6",       // ✅ Your Template ID
      {
        from_name: formData.name,
        from_email: formData.email,
        message: formData.message,
      },
      "oekomgH989PGibDQy"       // ✅ Your Public Key
    )
    .then(() => {
      toast({
        title: "Message Sent! 🎉",
        description: "Thank you for reaching out. I'll get back to you soon.",
      });
      setFormData({ name: "", email: "", message: "" }); // clear form
    })
    .catch((error) => {
      toast({
        title: "Failed to Send ❌",
        description: "Something went wrong. Please try again later.",
        variant: "destructive",
      });
      console.error("EmailJS Error:", error);
    });
  };

  const contactInfo = [
    {
      icon: "📧",
      label: "Email",
      value: "veeresh2002.manvi@gmail.com",
      href: "mailto:veeresh2002.manvi@gmail.com"
    },
    {
      icon: "📱",
      label: "Phone",
      value: "+91-9535041861",
      href: "tel:+919535041861"
    },
    {
      icon: "🔗",
      label: "LinkedIn",
      value: "linkedin.com/in/veeresh-shetty",
      href: "https://linkedin.com/in/veeresh-shetty"
    },
    {
      icon: "💻",
      label: "GitHub",
      value: "github.com/Veeresh7777",
      href: "https://github.com/Veeresh7777"
    }
  ];

  return (
    <section id="contact" className="py-20 bg-[hsl(var(--section-bg))]">
      <div className="section-container">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl lg:text-5xl font-bold text-gradient mb-6">
            Let's Connect
          </h2>
          <div className="w-20 h-1 bg-[var(--gradient-primary)] mx-auto rounded-full"></div>
          <p className="text-[hsl(var(--text-secondary))] mt-6 max-w-2xl mx-auto">
            I'm always open to discussing new opportunities, collaborations, or just having a chat about technology
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <div className="space-y-8 animate-fade-in animate-delay-200">
            <h3 className="text-2xl font-bold text-[hsl(var(--text-primary))] mb-6">
              Get In Touch
            </h3>
            <p className="text-[hsl(var(--text-secondary))] leading-relaxed mb-8">
              Whether you have a project in mind, want to discuss opportunities, or just want to say hello, 
              I'd love to hear from you. Let's create something amazing together!
            </p>
            <div className="space-y-4">
              {contactInfo.map((info) => (
                <a
                  key={info.label}
                  href={info.href}
                  target={info.href.startsWith("http") ? "_blank" : undefined}
                  rel={info.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="flex items-center space-x-4 p-4 rounded-lg hover:bg-[hsl(var(--muted))] transition-colors group"
                >
                  <span className="text-2xl">{info.icon}</span>
                  <div>
                    <div className="text-[hsl(var(--text-muted))] text-sm">{info.label}</div>
                    <div className="text-[hsl(var(--text-primary))] group-hover:text-[hsl(var(--highlight))] transition-colors">
                      {info.value}
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div className="animate-fade-in animate-delay-400">
            <div className="card-portfolio">
              <h3 className="text-2xl font-bold text-[hsl(var(--text-primary))] mb-6">
                Send a Message
              </h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm mb-2 text-[hsl(var(--text-secondary))]">
                    Name
                  </label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm mb-2 text-[hsl(var(--text-secondary))]">
                    Email
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                  />
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm mb-2 text-[hsl(var(--text-secondary))]">
                    Message
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={5}
                  />
                </div>
                
                <Button type="submit" className="btn-primary w-full py-3 font-semibold">
                  Send Message
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
