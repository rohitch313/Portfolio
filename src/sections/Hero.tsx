import { useEffect, useRef, useState } from 'react';
import { Github, Linkedin, Mail, ArrowRight, ChevronDown } from 'lucide-react';

const Hero = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const imageRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  // 3D tilt effect for image
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!imageRef.current) return;
    
    const rect = imageRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = (y - centerY) / 20;
    const rotateY = (centerX - x) / 20;
    
    imageRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(20px)`;
  };

  const handleMouseLeave = () => {
    if (!imageRef.current) return;
    imageRef.current.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
  };

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center overflow-hidden bg-white"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-72 h-72 bg-orange-100 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-peach-100 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-br from-orange-50 to-peach-50 rounded-full blur-3xl" />
      </div>

      {/* Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }}
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-8 pt-24 pb-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center min-h-[calc(100vh-12rem)]">
          {/* Left Content */}
          <div className="order-2 lg:order-1 flex flex-col justify-center">
            {/* Subtitle */}
            <div
              className={`inline-flex items-center gap-2 mb-6 transition-all duration-700 ease-expo-out ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '200ms' }}
            >
              <span className="w-8 h-0.5 bg-orange-500" />
              <span className="text-sm font-medium text-gray-custom uppercase tracking-wider">
                Full Stack Developer
              </span>
            </div>

            {/* Main Heading */}
            <h1
              className={`text-5xl sm:text-6xl lg:text-7xl font-semibold text-dark leading-[1.1] mb-6 transition-all duration-1000 ease-expo-out ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: '300ms' }}
            >
              Rohit
              <br />
              <span className="text-gradient">Kumar</span>
            </h1>

            {/* Description */}
            <p
              className={`text-lg text-gray-custom max-w-lg mb-8 leading-relaxed transition-all duration-700 ease-expo-out ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '500ms' }}
            >
              Dynamic Full Stack Developer with 3.5+ years of hands-on experience in 
              <span className="text-dark font-medium"> Angular</span>, 
              <span className="text-dark font-medium"> ASP.NET Core</span>, and 
              <span className="text-dark font-medium"> React.js</span>. 
              Crafting scalable, secure, and high-performance web applications.
            </p>

            {/* CTA Buttons */}
            <div
              className={`flex flex-wrap gap-4 mb-10 transition-all duration-700 ease-expo-out ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '600ms' }}
            >
              <button
                onClick={() => scrollToSection('#about')}
                className="group px-6 py-3.5 bg-dark text-white font-medium rounded-full hover:bg-orange-500 transition-all duration-300 ease-expo-out flex items-center gap-2 magnetic-btn"
              >
                About Me
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-300" />
              </button>
              <button
                onClick={() => scrollToSection('#projects')}
                className="px-6 py-3.5 border-2 border-dark text-dark font-medium rounded-full hover:bg-dark hover:text-white transition-all duration-300 ease-expo-out magnetic-btn"
              >
                View Projects
              </button>
            </div>

            {/* Social Links */}
            <div
              className={`flex items-center gap-4 transition-all duration-700 ease-expo-out ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '700ms' }}
            >
              <span className="text-sm text-gray-muted">Follow me:</span>
              <div className="flex gap-3">
                {[
                  { icon: Github, href: 'https://github.com/rohitch313', label: 'GitHub' },
                  { icon: Linkedin, href: 'https://linkedin.com/in/rohit-kumar-124991181', label: 'LinkedIn' },
                  { icon: Mail, href: 'mailto:rkumarch313@gmail.com', label: 'Email' },
                ].map((social, index) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 flex items-center justify-center rounded-full border border-border-color text-gray-custom hover:bg-orange-500 hover:text-white hover:border-orange-500 transition-all duration-300 ease-expo-out"
                    style={{
                      animationDelay: `${800 + index * 100}ms`,
                    }}
                    aria-label={social.label}
                  >
                    <social.icon size={18} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Content - Image */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
            <div
              className={`relative transition-all duration-1200 ease-expo-out ${
                isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'
              }`}
              style={{ transitionDelay: '400ms' }}
            >
              {/* Decorative Elements */}
              <div className="absolute -top-8 -left-8 w-32 h-32 border-2 border-orange-200 rounded-full animate-spin-slow" />
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-orange-500 rounded-full opacity-20 animate-float" />
              
              {/* Experience Badge */}
              <div className="absolute -left-4 top-1/4 z-20 bg-white rounded-2xl shadow-card p-4 animate-float-slow">
                <div className="text-3xl font-bold text-orange-500">3.5+</div>
                <div className="text-xs text-gray-custom">Years Exp.</div>
              </div>

              {/* Main Image Container */}
              <div
                ref={imageRef}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                className="relative w-72 h-96 sm:w-80 sm:h-[28rem] lg:w-96 lg:h-[32rem] rounded-3xl overflow-hidden shadow-card-hover transition-transform duration-300 ease-expo-out cursor-pointer"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <img
                  src="/hero-portrait.jpg"
                  alt="Rohit Kumar"
                  className="w-full h-full object-cover"
                />
                
                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-dark/20 to-transparent" />
              </div>

              {/* Tech Stack Floating Badge */}
              <div className="absolute -right-4 bottom-1/4 z-20 bg-dark text-white rounded-2xl shadow-card p-4 animate-float">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse" />
                  <span className="text-sm font-medium">Available for work</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-2">
        <span className="text-xs text-gray-muted uppercase tracking-wider">Scroll</span>
        <ChevronDown size={20} className="text-gray-muted animate-bounce" />
      </div>
    </section>
  );
};

export default Hero;
