import { useEffect, useRef, useState } from 'react';
import { Calendar, MapPin, ExternalLink, CheckCircle2 } from 'lucide-react';

const Experience = () => {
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

  const experiences = [
    {
      company: 'EA Technologies USA Inc.',
      location: 'Noida, India',
      role: 'Software Engineer',
      period: 'Sep 2022 - Present',
      description: 'Developing and maintaining enterprise web applications using modern tech stack.',
      achievements: [
        'Develop enterprise web applications using Angular, ASP.NET Core, SQL Server, and MongoDB',
        'Implement RESTful APIs and optimize application performance',
        'Ensure clean architecture, code quality, and maintainability',
        'Collaborate with cross-functional teams in Agile/Scrum environment',
        'Utilize Azure DevOps for CI/CD pipeline setup and version control',
      ],
      technologies: ['Angular', 'React.js', 'ASP.NET Core', 'SQL Server', 'MongoDB', 'Azure DevOps'],
    },
  ];

  const projects = [
    {
      name: 'Peroptyx',
      subtitle: 'Candidate Evaluator & Admin Portal',
      period: 'April 2024 - Present',
      description: 'Built and maintained portals using Angular and .NET Core with secure login, role-based access, and optimized REST APIs.',
      tech: ['Angular', '.NET Core', 'Angular Material'],
    },
    {
      name: 'OneGeniusSeo',
      subtitle: 'Track SEO & PPC Platform',
      period: 'Jan 2025 - Present',
      description: 'Designed responsive front-end using React.js 18+ with secure RESTful APIs and OAuth 2.0 implementation.',
      tech: ['React.js', 'TypeScript', '.NET Core', 'OAuth 2.0', 'GA4', 'GSC'],
    },
    {
      name: 'Property Beyond',
      subtitle: 'Place Space App Migration',
      period: 'Feb 2023 - April 2024',
      description: 'Migrated legacy .NET application to .NET Core 8, improving performance and maintainability.',
      tech: ['.NET Core 8', 'ASP.NET MVC', 'Visual Studio 2022'],
    },
    {
      name: 'RFMLCOM',
      subtitle: 'wawstmi.com UI Enhancement',
      period: 'Oct 2022 - Feb 2023',
      description: 'Enhanced UI using HTML5, Bootstrap, jQuery, and JavaScript with improved responsiveness.',
      tech: ['HTML5', 'Bootstrap', 'jQuery', 'JavaScript'],
    },
  ];

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-white overflow-hidden"
    >
      {/* Background Decoration */}
      <div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-orange-50 to-transparent opacity-50" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-16">
          <span
            className={`inline-flex items-center gap-2 text-sm font-medium text-orange-500 uppercase tracking-wider mb-4 transition-all duration-700 ease-expo-out ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <span className="w-8 h-0.5 bg-orange-500" />
            Career Journey
          </span>
          <h2
            className={`text-4xl lg:text-5xl font-semibold text-dark mb-4 transition-all duration-700 ease-expo-out ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '100ms' }}
          >
            Work Experience
          </h2>
        </div>

        {/* Main Experience Card */}
        <div
          className={`mb-16 transition-all duration-1000 ease-expo-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
          style={{ transitionDelay: '200ms' }}
        >
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="relative bg-white rounded-3xl shadow-card border border-border-color p-8 lg:p-10 hover:shadow-card-hover transition-all duration-500 ease-expo-out"
            >
              {/* Company Header */}
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-2xl lg:text-3xl font-semibold text-dark mb-2">
                    {exp.role}
                  </h3>
                  <div className="flex flex-wrap items-center gap-4 text-gray-custom">
                    <span className="flex items-center gap-1.5">
                      <ExternalLink size={16} className="text-orange-500" />
                      {exp.company}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin size={16} className="text-orange-500" />
                      {exp.location}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-orange-50 rounded-full">
                  <Calendar size={16} className="text-orange-500" />
                  <span className="text-sm font-medium text-orange-600">{exp.period}</span>
                </div>
              </div>

              {/* Achievements */}
              <div className="space-y-3 mb-6">
                {exp.achievements.map((achievement, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3"
                    style={{ animationDelay: `${400 + i * 100}ms` }}
                  >
                    <CheckCircle2 className="text-orange-500 mt-0.5 flex-shrink-0" size={18} />
                    <span className="text-gray-custom">{achievement}</span>
                  </div>
                ))}
              </div>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2">
                {exp.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 bg-gray-100 text-dark text-sm rounded-full hover:bg-orange-500 hover:text-white transition-all duration-300 ease-expo-out"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Projects Timeline */}
        <div>
          <h3
            className={`text-2xl font-semibold text-dark mb-8 transition-all duration-700 ease-expo-out ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '400ms' }}
          >
            Key Projects
          </h3>

          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project, index) => (
              <div
                key={project.name}
                className={`group bg-white rounded-2xl shadow-card border border-border-color p-6 hover:shadow-card-hover hover:-translate-y-2 transition-all duration-500 ease-expo-out ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                }`}
                style={{ transitionDelay: `${500 + index * 100}ms` }}
              >
                {/* Project Header */}
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h4 className="text-lg font-semibold text-dark group-hover:text-orange-500 transition-colors duration-300">
                      {project.name}
                    </h4>
                    <p className="text-sm text-gray-custom">{project.subtitle}</p>
                  </div>
                  <span className="text-xs text-gray-muted bg-gray-100 px-2 py-1 rounded">
                    {project.period}
                  </span>
                </div>

                {/* Description */}
                <p className="text-sm text-gray-custom mb-4 line-clamp-2">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 bg-orange-50 text-orange-600 text-xs rounded-md"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
