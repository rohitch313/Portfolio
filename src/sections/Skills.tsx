import { useEffect, useRef, useState } from 'react';
import { 
  Code2, Server, Database, GitBranch, Cloud, 
  Layers, Box, Cpu, Workflow, TestTube
} from 'lucide-react';

const Skills = () => {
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
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const skillCategories = [
    {
      title: 'Frontend',
      icon: Code2,
      color: 'from-orange-400 to-orange-600',
      skills: [
        { name: 'Angular', level: 95 },
        { name: 'React.js', level: 85 },
        { name: 'TypeScript', level: 90 },
        { name: 'JavaScript', level: 95 },
        { name: 'HTML5/CSS3', level: 95 },
        { name: 'Bootstrap', level: 90 },
      ],
    },
    {
      title: 'Backend',
      icon: Server,
      color: 'from-blue-500 to-blue-700',
      skills: [
        { name: 'ASP.NET Core', level: 90 },
        { name: 'MVC/Web API', level: 85 },
        { name: 'Entity Framework', level: 80 },
        { name: 'Microservices', level: 70 },
        { name: 'REST APIs', level: 95 },
        { name: 'C#', level: 90 },
      ],
    },
    {
      title: 'Database',
      icon: Database,
      color: 'from-green-500 to-green-700',
      skills: [
        { name: 'SQL Server', level: 85 },
        { name: 'MongoDB', level: 75 },
        { name: 'MySQL', level: 70 },
        { name: 'Redis', level: 60 },
      ],
    },
    {
      title: 'DevOps & Tools',
      icon: GitBranch,
      color: 'from-purple-500 to-purple-700',
      skills: [
        { name: 'Git/GitHub', level: 90 },
        { name: 'Azure DevOps', level: 75 },
        { name: 'CI/CD Pipelines', level: 70 },
        { name: 'Postman/Swagger', level: 85 },
        { name: 'Docker', level: 65 },
      ],
    },
  ];

  const additionalSkills = [
    { icon: Cloud, name: 'Azure', label: 'Cloud' },
    { icon: Layers, name: 'Agile/Scrum', label: 'Methodology' },
    { icon: Box, name: 'Unit Testing', label: 'Testing' },
    { icon: Cpu, name: 'GitHub Copilot', label: 'AI Tools' },
    { icon: Workflow, name: 'Cursor.ai', label: 'AI Tools' },
    { icon: TestTube, name: 'Gamma.ai', label: 'AI Tools' },
  ];

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-dark overflow-hidden"
    >
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
      </div>

      {/* Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span
            className={`inline-flex items-center gap-2 text-sm font-medium text-orange-500 uppercase tracking-wider mb-4 transition-all duration-700 ease-expo-out ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <span className="w-8 h-0.5 bg-orange-500" />
            My Expertise
            <span className="w-8 h-0.5 bg-orange-500" />
          </span>
          <h2
            className={`text-4xl lg:text-5xl font-semibold text-white mb-4 transition-all duration-700 ease-expo-out ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '100ms' }}
          >
            Skills & Technologies
          </h2>
          <p
            className={`text-gray-400 max-w-2xl mx-auto transition-all duration-700 ease-expo-out ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '200ms' }}
          >
            A comprehensive toolkit built over 3.5+ years of professional development experience
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8 mb-16">
          {skillCategories.map((category, catIndex) => (
            <div
              key={category.title}
              className={`group bg-dark-surface rounded-3xl p-6 lg:p-8 border border-white/5 hover:border-orange-500/30 transition-all duration-500 ease-expo-out hover-lift ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${300 + catIndex * 100}ms` }}
            >
              {/* Category Header */}
              <div className="flex items-center gap-4 mb-6">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center`}>
                  <category.icon className="text-white" size={24} />
                </div>
                <h3 className="text-xl font-semibold text-white">{category.title}</h3>
              </div>

              {/* Skills List */}
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div
                    key={skill.name}
                    className="group/skill"
                    style={{ animationDelay: `${400 + catIndex * 100 + skillIndex * 50}ms` }}
                  >
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm text-gray-300 group-hover/skill:text-white transition-colors duration-200">
                        {skill.name}
                      </span>
                      <span className="text-xs text-gray-500">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                      <div
                        className={`h-full bg-gradient-to-r ${category.color} rounded-full transition-all duration-1000 ease-expo-out`}
                        style={{
                          width: isVisible ? `${skill.level}%` : '0%',
                          transitionDelay: `${500 + catIndex * 100 + skillIndex * 50}ms`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Additional Skills */}
        <div
          className={`transition-all duration-700 ease-expo-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
          style={{ transitionDelay: '700ms' }}
        >
          <h3 className="text-center text-lg font-medium text-white mb-8">
            Additional Tools & Methodologies
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {additionalSkills.map((skill, index) => (
              <div
                key={skill.name}
                className="group flex items-center gap-3 px-5 py-3 bg-dark-surface rounded-full border border-white/5 hover:border-orange-500/50 hover:bg-orange-500/10 transition-all duration-300 ease-expo-out cursor-default"
                style={{ animationDelay: `${800 + index * 50}ms` }}
              >
                <skill.icon className="text-orange-500 group-hover:scale-110 transition-transform duration-300" size={18} />
                <span className="text-sm text-gray-300 group-hover:text-white transition-colors duration-200">
                  {skill.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
