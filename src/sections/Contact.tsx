import { useEffect, useRef, useState } from 'react';
import { Mail, Phone, MapPin, Send, Github, Linkedin, Download, ArrowUpRight, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';
import emailjs from '@emailjs/browser';

const Contact = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Get EmailJS credentials from environment variables
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim();
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim();
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim();

    console.log("EmailJS Config Check:", {
      Service: serviceId ? "Present" : "Missing",
      Template: templateId ? "Present" : "Missing",
      Key: publicKey ? "Present" : "Missing",
    });

    try {
      if (!serviceId || !templateId || !publicKey) {
        toast.error("Configuration Error", {
          description: "Missing EmailJS credentials in .env file.",
        });
        setIsSubmitting(false);
        return;
      }

      // Send email using EmailJS (Standard v4 method)
      // Note: Passing public key as 4th argument removes need for init()
      const result = await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: formData.name,
          from_email: formData.email,
          to_name: "Rohit Kumar",

          // Redundant keys to match common template defaults
          name: formData.name,
          email: formData.email,

          // Embed sender details in the message itself as a fallback
          message: `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`,

          reply_to: formData.email,
        },
        publicKey
      );

      console.log("EmailJS Success:", result.status, result.text);

      toast.success("Message Sent!", {
        description: "Your message has been sent successfully!",
      });

      setFormData({ name: '', email: '', message: '' });
    } catch (error: any) {
      console.error("EmailJS Error:", error);

      const status = error?.status || "Unknown";
      const msg = error?.text || "Request Failed";

      if (status === 400) {
        toast.error("Invalid Configuration (400)", {
          description: "Please check your Service ID, Template ID, and Public Key in the .env file.",
        });
      } else if (status === 412) {
        toast.error("Permission Denied (412)", {
          description: "Your Gmail service lacks permission. Re-connect it in EmailJS and check 'Send email on your behalf'.",
        });
      } else {
        toast.error(`Sending Failed (${status})`, {
          description: `Error: ${msg}`,
        });
      }
    }

    setIsSubmitting(false);
  };

  const handleDownloadCV = () => {
    const link = document.createElement('a');
    link.href = '/LatestRohitResume.pdf';
    link.download = 'Rohit_Kumar_CV.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    toast.success("Downloading CV...", {
      description: "If the download doesn't start, please check if the file exists.",
    });
  };

  const contactInfo = [
    { icon: Mail, label: 'Email', value: 'rkumarch313@gmail.com', href: 'mailto:rkumarch313@gmail.com' },
    { icon: Phone, label: 'Phone', value: '+91 70184 88029', href: 'tel:+917018488029' },
    { icon: MapPin, label: 'Location', value: 'Noida, India', href: '#' },
  ];

  const socialLinks = [
    { icon: Github, label: 'GitHub', href: 'https://github.com/rohitch313', username: 'rohitch313' },
    { icon: Linkedin, label: 'LinkedIn', href: 'https://linkedin.com/in/rohit-kumar-124991181', username: 'rohit-kumar-124991181' },
  ];

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-white overflow-hidden"
    >
      {/* Background Decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange-100/50 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-peach-100/50 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span
            className={`inline-flex items-center gap-2 text-sm font-medium text-orange-500 uppercase tracking-wider mb-4 transition-all duration-700 ease-expo-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
          >
            <span className="w-8 h-0.5 bg-orange-500" />
            Contact
            <span className="w-8 h-0.5 bg-orange-500" />
          </span>
          <h2
            className={`text-4xl lg:text-5xl font-semibold text-dark mb-4 transition-all duration-700 ease-expo-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            style={{ transitionDelay: '100ms' }}
          >
            Get In Touch
          </h2>
          <p
            className={`text-gray-custom max-w-2xl mx-auto transition-all duration-700 ease-expo-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            style={{ transitionDelay: '200ms' }}
          >
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Left - Contact Info */}
          <div className="lg:col-span-2">
            <div
              className={`transition-all duration-700 ease-expo-out ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
                }`}
              style={{ transitionDelay: '300ms' }}
            >
              <h3 className="text-2xl font-semibold text-dark mb-6">
                Let's Work Together
              </h3>
              <p className="text-gray-custom mb-8">
                Have a project in mind or want to collaborate? Feel free to reach out. I'm currently available for freelance projects and full-time opportunities.
              </p>

              {/* Contact Details */}
              <div className="space-y-4 mb-8">
                {contactInfo.map((item, index) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="group flex items-center gap-4 p-4 bg-gray-50 rounded-2xl hover:bg-orange-50 transition-all duration-300 ease-expo-out"
                    style={{ animationDelay: `${400 + index * 100}ms` }}
                  >
                    <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm group-hover:bg-orange-500 group-hover:text-white transition-all duration-300">
                      <item.icon size={20} className="text-orange-500 group-hover:text-white transition-colors duration-300" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-muted uppercase tracking-wider">{item.label}</p>
                      <p className="text-dark font-medium group-hover:text-orange-500 transition-colors duration-300">
                        {item.value}
                      </p>
                    </div>
                  </a>
                ))}
              </div>

              {/* Social Links */}
              <div>
                <p className="text-sm text-gray-muted mb-4">Follow me on:</p>
                <div className="flex gap-3">
                  {socialLinks.map((social, index) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-2 px-4 py-2.5 bg-dark text-white rounded-full hover:bg-orange-500 transition-all duration-300 ease-expo-out"
                      style={{ animationDelay: `${700 + index * 100}ms` }}
                    >
                      <social.icon size={18} />
                      <span className="text-sm font-medium">{social.label}</span>
                    </a>
                  ))}
                </div>
              </div>

              {/* Download CV Button */}
              <div className="mt-8">
                <button
                  onClick={handleDownloadCV}
                  className="group w-full flex items-center justify-center gap-3 px-6 py-4 bg-gradient-to-r from-orange-500 to-orange-600 text-white font-medium rounded-2xl hover:from-orange-600 hover:to-orange-700 transition-all duration-300 ease-expo-out shadow-lg hover:shadow-xl hover:-translate-y-1"
                >
                  <FileText size={20} />
                  <span>Download My CV</span>
                  <Download size={18} className="group-hover:translate-y-1 transition-transform duration-300" />
                </button>
              </div>
            </div>
          </div>

          {/* Right - Contact Form */}
          <div className="lg:col-span-3">
            <div
              className={`bg-white rounded-3xl shadow-card border border-border-color p-8 lg:p-10 transition-all duration-1000 ease-expo-out ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
                }`}
              style={{ transitionDelay: '400ms' }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center">
                  <Send size={20} className="text-orange-500" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-dark">
                    Send a Message
                  </h3>
                  <p className="text-sm text-gray-muted">I'll receive this directly in my email</p>
                </div>
              </div>

              <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-dark mb-2">
                      Your Name *
                    </label>
                    <Input
                      type="text"
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      className="w-full px-4 py-3 bg-gray-50 border-0 rounded-xl focus:ring-2 focus:ring-orange-500 focus:bg-white transition-all duration-300"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-dark mb-2">
                      Your Email *
                    </label>
                    <Input
                      type="email"
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      className="w-full px-4 py-3 bg-gray-50 border-0 rounded-xl focus:ring-2 focus:ring-orange-500 focus:bg-white transition-all duration-300"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-dark mb-2">
                    Your Message *
                  </label>
                  <Textarea
                    placeholder="Tell me about your project..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    rows={5}
                    className="w-full px-4 py-3 bg-gray-50 border-0 rounded-xl focus:ring-2 focus:ring-orange-500 focus:bg-white transition-all duration-300 resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full px-8 py-4 bg-dark text-white font-medium rounded-xl hover:bg-orange-500 transition-all duration-300 ease-expo-out flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed h-auto"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send size={18} />
                    </>
                  )}
                </Button>


              </form>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div
          className={`mt-16 transition-all duration-700 ease-expo-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          style={{ transitionDelay: '600ms' }}
        >
          <div className="relative bg-dark rounded-3xl p-8 lg:p-12 overflow-hidden">
            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-r from-orange-500/20 to-peach-500/20" />
            <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/20 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-peach-500/20 rounded-full blur-3xl" />

            <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
              <div className="text-center lg:text-left">
                <h3 className="text-2xl lg:text-3xl font-semibold text-white mb-2">
                  Ready to start a project?
                </h3>
                <p className="text-gray-400">
                  Let's collaborate and bring your ideas to life.
                </p>
              </div>
              <div className="flex flex-wrap justify-center gap-4">
                <button
                  onClick={handleDownloadCV}
                  className="group px-6 py-3.5 bg-white text-dark font-medium rounded-full hover:bg-orange-500 hover:text-white transition-all duration-300 ease-expo-out flex items-center gap-2"
                >
                  <Download size={18} />
                  Download CV
                </button>
                <a
                  href="mailto:rkumarch313@gmail.com"
                  className="group px-6 py-3.5 bg-orange-500 text-white font-medium rounded-full hover:bg-white hover:text-dark transition-all duration-300 ease-expo-out flex items-center gap-2"
                >
                  Contact Me
                  <ArrowUpRight size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
