import { useEffect, useRef, useState } from 'react';
import { Download, Code2, Briefcase, Award, FileText } from 'lucide-react';
import { toast } from 'sonner';

const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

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


  const skills = [
    'Angular', 'React.js', 'TypeScript', 'ASP.NET Core',
    'SQL Server', 'MongoDB', 'Azure DevOps', 'Git'
  ];

  const stats = [
    { icon: Briefcase, value: '3.5+', label: 'Years Experience' },
    { icon: Code2, value: '10+', label: 'Projects Completed' },
    { icon: Award, value: '5+', label: 'Technologies' },
  ];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-white overflow-hidden"
    >
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-orange-50 to-transparent opacity-50" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div
          className={`mb-16 transition-all duration-700 ease-expo-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
        >
          <span className="inline-flex items-center gap-2 text-sm font-medium text-orange-500 uppercase tracking-wider mb-4">
            <span className="w-8 h-0.5 bg-orange-500" />
            About Me
          </span>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left - Image */}
          <div
            className={`relative transition-all duration-1000 ease-expo-out ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
              }`}
            style={{ transitionDelay: '200ms' }}
          >
            <div className="relative">
              {/* Main Image */}
              <div className="relative w-full max-w-md mx-auto aspect-[3/4] rounded-3xl overflow-hidden shadow-card-hover hover-lift">
                <img
                  src="/hero-portrait.jpg"
                  alt="Rohit Kumar Working"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/30 to-transparent" />
              </div>

              {/* Floating Stats Card */}
              <div
                className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-card p-6 animate-float-slow"
                style={{ transitionDelay: '400ms' }}
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                    <Code2 className="text-orange-500" size={24} />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-dark">50+</div>
                    <div className="text-sm text-gray-custom">Code Commits</div>
                  </div>
                </div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute -top-4 -left-4 w-24 h-24 border-2 border-orange-200 rounded-2xl -z-10" />
              <div className="absolute -bottom-4 left-1/4 w-16 h-16 bg-peach-200 rounded-full opacity-50 -z-10 animate-float" />
            </div>
          </div>

          {/* Right - Content */}
          <div>
            <h2
              className={`text-4xl lg:text-5xl font-semibold text-dark mb-6 transition-all duration-700 ease-expo-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
              style={{ transitionDelay: '300ms' }}
            >
              Who am I?
            </h2>

            <div
              className={`space-y-4 mb-8 transition-all duration-700 ease-expo-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
              style={{ transitionDelay: '400ms' }}
            >
              <p className="text-gray-custom leading-relaxed">
                I'm a passionate <span className="text-dark font-medium">Full Stack Developer</span> with expertise in building modern web applications. With 3.5+ years of experience, I specialize in Angular, React.js, ASP.NET Core, and database technologies.
              </p>
              <p className="text-gray-custom leading-relaxed">
                I love solving complex problems and creating seamless user experiences. My focus is on clean architecture, code quality, and collaborative problem-solving across the full software development lifecycle.
              </p>
              <p className="text-gray-custom leading-relaxed">
                Currently working at <span className="text-dark font-medium">EA Technologies USA Inc.</span>, I develop and maintain enterprise web applications while mentoring development teams within Agile/Scrum environments.
              </p>
            </div>

            {/* Skills Tags */}
            <div
              className={`mb-8 transition-all duration-700 ease-expo-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
              style={{ transitionDelay: '500ms' }}
            >
              <h3 className="text-sm font-medium text-gray-muted uppercase tracking-wider mb-4">
                Tech Stack
              </h3>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill, index) => (
                  <span
                    key={skill}
                    className="px-4 py-2 bg-gray-100 text-dark text-sm font-medium rounded-full hover:bg-orange-500 hover:text-white transition-all duration-300 ease-expo-out cursor-default"
                    style={{
                      animationDelay: `${600 + index * 80}ms`,
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div
              className={`grid grid-cols-3 gap-4 mb-8 transition-all duration-700 ease-expo-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
              style={{ transitionDelay: '600ms' }}
            >
              {stats.map((stat, index) => (
                <div
                  key={stat.label}
                  className="text-center p-4 bg-gray-50 rounded-2xl hover:bg-orange-50 transition-colors duration-300"
                  style={{ animationDelay: `${700 + index * 100}ms` }}
                >
                  <stat.icon className="mx-auto mb-2 text-orange-500" size={24} />
                  <div className="text-2xl font-bold text-dark">{stat.value}</div>
                  <div className="text-xs text-gray-custom">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <div
              className={`transition-all duration-700 ease-expo-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
              style={{ transitionDelay: '700ms' }}
            >
              <button
                onClick={handleDownloadCV}
                className="group inline-flex items-center gap-2 px-6 py-3.5 bg-dark text-white font-medium rounded-full hover:bg-orange-500 transition-all duration-300 ease-expo-out magnetic-btn"
              >
                <FileText size={18} />
                Download CV
                <Download size={18} className="group-hover:translate-y-1 transition-transform duration-300" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
