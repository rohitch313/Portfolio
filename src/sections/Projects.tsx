import { useEffect, useRef, useState } from 'react';
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react';

const Projects = () => {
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
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const projects = [
    {
      name: 'Peroptyx',
      subtitle: 'Candidate Evaluator & Admin Portal',
      description: 'A comprehensive portal for candidate evaluation with secure authentication, role-based access control, and advanced filtering capabilities. Built with modern Angular and .NET Core architecture.',
      image: '/project-peroptyx.jpg',
      technologies: ['Angular', '.NET Core', 'Angular Material', 'SQL Server'],
      features: ['Secure Login', 'Role-based Access', 'Pagination & Filtering', 'REST API Optimization'],
      github: '#',
      live: '#',
      color: 'from-blue-500 to-blue-700',
    },
    {
      name: 'OneGeniusSeo',
      subtitle: 'SEO & PPC Tracking Platform',
      description: 'Advanced SEO analytics platform integrating multiple data sources including Google Analytics 4, Search Console, and social media platforms for comprehensive marketing insights.',
      image: '/project-onegenius.jpg',
      technologies: ['React.js 18+', 'TypeScript', '.NET Core', 'OAuth 2.0'],
      features: ['GA4 Integration', 'Google Search Console', 'Facebook & LinkedIn APIs', 'Real-time Analytics'],
      github: '#',
      live: '#',
      color: 'from-green-500 to-green-700',
    },
    {
      name: 'Property Beyond',
      subtitle: 'Real Estate Management System',
      description: 'Successfully migrated a legacy .NET application to .NET Core 8, significantly improving performance and maintainability while maintaining data integrity.',
      image: '/project-property.jpg',
      technologies: ['.NET Core 8', 'ASP.NET MVC', 'SQL Server', 'Visual Studio 2022'],
      features: ['Legacy Migration', 'Performance Optimization', 'Cohesive Architecture', 'Data Integrity'],
      github: '#',
      live: '#',
      color: 'from-orange-500 to-orange-700',
    },
    {
      name: 'RFMLCOM',
      subtitle: 'Business Consulting Website',
      description: 'Enhanced UI/UX for a business consulting website with responsive design, improved navigation, and seamless backend integration based on user feedback.',
      image: '/project-rfmlcom.jpg',
      technologies: ['HTML5', 'Bootstrap', 'jQuery', 'JavaScript'],
      features: ['Responsive Design', 'UX Improvements', 'Smooth Animations', 'Backend Integration'],
      github: '#',
      live: '#',
      color: 'from-purple-500 to-purple-700',
    },
  ];

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-gray-50 overflow-hidden"
    >
      {/* Background Decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-orange-200/30 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-blue-200/30 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span
            className={`inline-flex items-center gap-2 text-sm font-medium text-orange-500 uppercase tracking-wider mb-4 transition-all duration-700 ease-expo-out ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <span className="w-8 h-0.5 bg-orange-500" />
            Portfolio
            <span className="w-8 h-0.5 bg-orange-500" />
          </span>
          <h2
            className={`text-4xl lg:text-5xl font-semibold text-dark mb-4 transition-all duration-700 ease-expo-out ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '100ms' }}
          >
            Featured Projects
          </h2>
          <p
            className={`text-gray-custom max-w-2xl mx-auto transition-all duration-700 ease-expo-out ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '200ms' }}
          >
            A selection of my recent work showcasing full-stack development expertise
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.name}
              className={`group relative bg-white rounded-3xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-500 ease-expo-out ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${300 + index * 150}ms` }}
            >
              {/* Image Container */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.name}
                  className="w-full h-full object-cover transition-transform duration-700 ease-expo-out group-hover:scale-110"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-dark/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
                
                {/* Project Links */}
                <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 ease-expo-out">
                  <a
                    href={project.github}
                    className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white hover:text-dark transition-all duration-300"
                    aria-label="View Code"
                  >
                    <Github size={18} />
                  </a>
                  <a
                    href={project.live}
                    className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-orange-500 hover:text-white transition-all duration-300"
                    aria-label="View Live"
                  >
                    <ExternalLink size={18} />
                  </a>
                </div>

                {/* Project Title Overlay */}
                <div className="absolute bottom-4 left-4 right-4">
                  <span className={`inline-block px-3 py-1 text-xs font-medium text-white rounded-full bg-gradient-to-r ${project.color} mb-2`}>
                    {project.technologies[0]}
                  </span>
                  <h3 className="text-2xl font-semibold text-white">{project.name}</h3>
                  <p className="text-sm text-white/80">{project.subtitle}</p>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <p className="text-gray-custom text-sm mb-4 line-clamp-2">
                  {project.description}
                </p>

                {/* Features */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.features.map((feature) => (
                    <span
                      key={feature}
                      className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-md"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 border border-border-color text-dark text-xs rounded-full hover:bg-orange-500 hover:text-white hover:border-orange-500 transition-all duration-300 ease-expo-out"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Hover Arrow */}
              <div className="absolute bottom-6 right-6 w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300 ease-expo-out">
                <ArrowUpRight size={18} />
              </div>
            </div>
          ))}
        </div>

        {/* View More CTA */}
        <div
          className={`text-center mt-12 transition-all duration-700 ease-expo-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
          style={{ transitionDelay: '900ms' }}
        >
          <a
            href="https://github.com/rohitch313"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-dark text-white font-medium rounded-full hover:bg-orange-500 transition-all duration-300 ease-expo-out magnetic-btn"
          >
            <Github size={18} />
            View More on GitHub
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
