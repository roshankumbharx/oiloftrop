import React, { useState, useEffect } from 'react';
import ProjectCard from './Components/Projects';
import { 
  Github, 
  Linkedin, 
  Mail, 
  Phone, 
  Code, 
  Database, 
  Brain, 
  Server, 
  ExternalLink, 
  Menu, 
  X, 
  ChevronRight,
  Terminal,
  Cpu,
  Globe
} from 'lucide-react';


const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const personalInfo = {
    name: "Roshan Kumbhar",
    title: "AI & Machine Learning Engineer",
    email: "roshankumbhar9987@gmail.com",
    phone: "(+91) 9987343526",
    location: "Mumbai, India",
    linkedin: "https://linkedin.com/in/roshan-kumbhar",
    github: "https://github.com/roshankumbharx",
    leetcode: "https://leetcode.com/u/roshan_kumbhar",
    about: "I am an AI & ML student with a passion for building intelligent systems. My expertise spans from developing comprehensive ML pipelines and AI-driven applications to full-stack web development. I love solving complex data problems and have a strong foundation in Machine Learning, Deep Learning, NLP, Data Analytics and Backend Development."
  };

  const skills = {
    languages: [
      "Python",
      "C",
      "JavaScript",
      "SQL",
      "Dart (Flutter)",
      "HTML/CSS",
    ],
    frameworks: ["ReactJS", "Tailwind CSS", "FastAPI", "Langchain", "Pydantic","Tkinter"],
    ml_data: [
      "NumPy",
      "Pandas",
      "Matplotlib",
      "Seaborn",
      "Scikit-Learn",
      "TensorFlow/Keras",
      "RAG",
    ],
    tools: ["SqlAlchemy",
      "Git & GitHub",
      "AWS (EC2)",
      "Docker",
      "Firebase",
      "GitHub Actions",
      "CI/CD",
      "PostgreSQL"
    ],
  };

  const experience = [
    {
      company: "Sparks to Ideas",
      role: "AIML Intern",
      period: "Feb 2025 - Mar 2025",
      description: [
        "Engineered 15+ ML models including classification, regression, and clustering, achieving 90%+ accuracy through optimization.",
        "Conducted extensive EDA on large datasets using NumPy and Pandas, improving model performance by 25%."
      ]
    },
    {
      company: "IBM Skills Build",
      role: "Intern Data Analytics",
      period: "June 2024 - Aug 2024",
      description: [
        "Analyzed Global Hunger Index data for 100+ countries to explore correlations between hunger and development.",
        "Performed EDA to identify critical regions like Somalia and highlighted food security challenges."
      ]
    }
  ];

  const projects = [
    {
      title: "AI Virtual Interview Platform",
      tech: ["Python", "ReactJS", "Gemini API"],
      description: "An AI-driven platform improving candidate evaluation accuracy by 85%. Features real-time proctoring (eye-tracking, tab-switch detection) and automated feedback generation.",
      icon: <Brain className="w-6 h-6" />,
      githubLink: "https://github.com/roshankumbharx/AI-Interview", 
      liveLink: "https://drive.google.com/file/d/1BiJtaXOvXohaejB5tjgwnsP3uARGmr2I/view?usp=sharing" 
    },
    {
      title: "Wine Quality Prediction System",
      tech: ["ElasticNet", "Docker", "AWS", "Flask"],
      description: "End-to-end prediction system with 90%+ accuracy. Deployed on AWS EC2 using Docker and CI/CD pipelines, reducing deployment time by 70%.",
      icon: <Server className="w-6 h-6" />,
      githubLink: "https://github.com/roshankumbharx/E2E", 
      liveLink: "" 
    },
    {
      title: "Movie Recommender System",
      tech: ["Python", "Streamlit", "Scikit-learn"],
      description: "Content-based recommender for 5,000+ movies using cosine similarity. Optimized model size by 50% via matrix optimization for faster deployment.",
      icon: <Code className="w-6 h-6" />,
      githubLink: "https://github.com/roshankumbharx/movie-recommender", 
      liveLink: "https://movie-recommender-systemx.streamlit.app/" 
    },
   
    {
      title: "AttendSure (Smart Attendance)",
      tech: ["Flutter", "Firebase", "Dart", "QR Codes"],
      description: "Automated attendance via a secure Flutter + Firebase app featuring OTP & QR-based check-in, reducing manual effort by 90% and enabling real-time record management.",
      icon: <Database className="w-6 h-6" />,
      githubLink: "https://github.com/roshankumbharx/AttendSure", 
      liveLink: ""
    },
 
     {
      title: "Phishing Email Detection Extension",
      tech: ["SVM", "Python", "Chrome Extension"],
      description: "Chrome extension achieving 90%+ accuracy in phishing classification using an SVM classifier on email text features. Alerts users of potential threats in real-time.",
      icon: <Cpu className="w-6 h-6" />,
      githubLink: "https://github.com/roshankumbharx/Phishing_extension", 
      liveLink: "" 
    },
  ];

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(id);
      setIsMenuOpen(false);
    }
  };

  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-emerald-500 selection:text-white">
      <nav
        className={`fixed w-full z-50 transition-all duration-300 ${
          scrolled
            ? "bg-slate-950/90 backdrop-blur-md border-b border-slate-800 py-4"
            : "bg-transparent py-6"
        }`}
      >
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div
            className="text-2xl font-bold text-emerald-400 tracking-tighter cursor-pointer"
            onClick={() => scrollToSection("home")}
          >
            Roshan Kumbhar<span className="text-slate-100"></span>
          </div>

          <div className="hidden md:flex space-x-8 text-sm font-medium">
            {["Home", "About", "Experience", "Projects", "Contact"].map(
              (item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className={`hover:text-emerald-400 transition-colors ${
                    activeSection === item.toLowerCase()
                      ? "text-emerald-400"
                      : "text-slate-400"
                  }`}
                >
                  {item}
                </button>
              )
            )}
          </div>

          <button
            className="md:hidden text-slate-300"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-slate-900 border-b border-slate-800 py-4 px-6 flex flex-col space-y-4 shadow-xl">
            {["Home", "About", "Experience", "Projects", "Contact"].map(
              (item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="text-left text-slate-300 hover:text-emerald-400 py-2"
                >
                  {item}
                </button>
              )
            )}
          </div>
        )}
      </nav>

      <section
        id="home"
        className="min-h-screen flex items-center pt-20 relative overflow-hidden"
      >
        <div className="absolute top-20 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl -z-10 animate-pulse"></div>
        <div className="absolute bottom-20 left-0 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl -z-10"></div>

        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-sm border border-emerald-500/20">
              <Terminal size={14} />
              <span>AI & ML Enthusiast</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold leading-tight text-white">
              Hi, I'm <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-500">
                {personalInfo.name}
              </span>
            </h1>
            <p className="text-slate-400 text-lg md:text-xl max-w-lg leading-relaxed">
              Transforming data into intelligence. I build scalable ML models
              and full-stack applications to solve real-world problems.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <button
                onClick={() => scrollToSection("projects")}
                className="px-8 py-3 bg-transparent border border-slate-700 hover:border-emerald-500 text-slate-300 hover:text-emerald-400 rounded-lg transition-all"
              >
                View Work
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="px-8 py-3 bg-transparent border border-slate-700 hover:border-emerald-500 text-slate-300 hover:text-emerald-400 rounded-lg transition-all"
              >
                Contact Me
              </button>
            </div>

            <div className="flex items-center gap-6 pt-8 text-slate-500">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition-colors"
              >
                <Github size={24} />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="hover:text-blue-400 transition-colors"
              >
                <Linkedin size={24} />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="hover:text-emerald-400 transition-colors"
              >
                <Mail size={24} />
              </a>
              <a
                href={personalInfo.leetcode}
                target="_blank"
                rel="noreferrer"
                className="hover:text-yellow-500 transition-colors flex items-center gap-1 font-bold"
              >
                <Code size={24} />
              </a>
            </div>
          </div>

          <div className="hidden md:block relative">
            <div className="relative z-10 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl rotate-3 hover:-rotate-3 transition-transform duration-500">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
              </div>
              <div className="space-y-2 font-mono text-sm">
                <div className="text-pink-400">
                  class <span className="text-yellow-300">Engineer</span>:
                </div>
                <div className="pl-4 text-slate-300">
                  def <span className="text-blue-400">__init__</span>(self):
                </div>
                <div className="pl-8 text-slate-400">
                  self.name ={" "}
                  <span className="text-green-400">"{personalInfo.name}"</span>
                </div>
                <div className="pl-8 text-slate-400">
                  self.skills = [<span className="text-green-400">"AI"</span>,{" "}
                  <span className="text-green-400">"ML"</span>,{" "}
                  <span className="text-green-400">"Data Science"</span>,
                  <span className="text-green-400">"Python"</span>,
                  <span className="text-green-400">"Backend"</span>,
                  <span className="text-green-400">"DSA"</span>]
                </div>
                <div className="pl-8 text-slate-400">
                  self.passion ={" "}
                  <span className="text-green-400">"Innovation"</span>
                </div>
                <br />
                <div className="pl-4 text-slate-300">
                  def <span className="text-blue-400">solve_problem</span>(self,
                  data):
                </div>
                <div className="pl-8 text-slate-400">
                  return <span className="text-purple-400">Model</span>
                  .predict(data)
                </div>
              </div>
            </div>
            <div className="absolute inset-0 bg-emerald-500/20 blur-3xl -z-10 rounded-full"></div>
          </div>
        </div>
      </section>

      <section id="about" className="py-24 bg-slate-900/50">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-16">
            <div className="md:w-1/2">
              <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
                <span className="text-emerald-400">01.</span> About Me
              </h2>
              <p className="text-slate-400 leading-relaxed mb-6">
                {personalInfo.about}
              </p>
              <p className="text-slate-400 leading-relaxed mb-8">
                Currently pursuing my B.E. in CSE (AI & ML) at Lokmanya Tilak
                College of Engineering. I actively participate in hackathons
                (Winner of Innovathon 2.0) and have solved over 360+ problems on platforms like
                Leetcode and GFG, sharpening my algorithmic thinking.
              </p>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-slate-900 border border-slate-800 rounded-lg">
                  <h3 className="text-emerald-400 font-bold text-2xl mb-1">
                    15+
                  </h3>
                  <p className="text-slate-500 text-sm">ML Models Engineered</p>
                </div>
                <div className="p-4 bg-slate-900 border border-slate-800 rounded-lg">
                  <h3 className="text-blue-400 font-bold text-2xl mb-1">
                    360+
                  </h3>
                  <p className="text-slate-500 text-sm">DSA Problems Solved</p>
                </div>
              </div>
            </div>

            <div className="md:w-1/2">
              <h2 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
                <span className="text-emerald-400">02.</span> Technical Arsenal
              </h2>

              <div className="space-y-6">
                <div>
                  <h3 className="text-slate-200 font-semibold mb-3 flex items-center gap-2">
                    <Code size={18} className="text-emerald-400" /> Languages
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {skills.languages.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 bg-slate-800 text-slate-300 text-sm rounded-full border border-slate-700 hover:border-emerald-500/50 transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-slate-200 font-semibold mb-3 flex items-center gap-2">
                    <Brain size={18} className="text-purple-400" /> ML & Data
                    Science
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {skills.ml_data.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 bg-slate-800 text-slate-300 text-sm rounded-full border border-slate-700 hover:border-purple-500/50 transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-slate-200 font-semibold mb-3 flex items-center gap-2">
                    <Globe size={18} className="text-blue-400" /> Frameworks &
                    Tools
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {skills.frameworks.concat(skills.tools).map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 bg-slate-800 text-slate-300 text-sm rounded-full border border-slate-700 hover:border-blue-500/50 transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="experience" className="py-24 relative">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="text-3xl font-bold text-white mb-12 flex items-center gap-3">
            <span className="text-emerald-400">03.</span> Experience
          </h2>

          <div className="space-y-12 border-l-2 border-slate-800 ml-3 md:ml-0 pl-8 md:pl-0">
            {experience.map((exp, index) => (
              <div key={index} className="relative md:ml-12 group">
                <div className="absolute -left-[41px] md:-left-[57px] top-0 w-5 h-5 rounded-full border-4 border-slate-950 bg-emerald-500 group-hover:scale-125 transition-transform"></div>

                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between mb-2">
                  <h3 className="text-xl font-bold text-white group-hover:text-emerald-400 transition-colors">
                    {exp.role}{" "}
                    <span className="text-emerald-400">@ {exp.company}</span>
                  </h3>
                  <span className="font-mono text-sm text-slate-500">
                    {exp.period}
                  </span>
                </div>

                <ul className="space-y-2">
                  {exp.description.map((point, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-slate-400"
                    >
                      <ChevronRight
                        size={16}
                        className="mt-1 text-emerald-500 flex-shrink-0"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="py-24 bg-slate-900/50">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-white mb-12 flex items-center gap-3">
            <span className="text-emerald-400">04.</span> Featured Projects
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <ProjectCard key={index} project={project} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-slate-300 hover:text-emerald-400 transition-colors font-medium"
            >
              View Full Project Archive <ChevronRight size={16} />
            </a>
          </div>
        </div>
      </section>

      <section id="contact" className="py-24 text-center">
        <div className="container mx-auto px-6 max-w-2xl">
          <p className="text-emerald-400 font-mono mb-4">05. What's Next?</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Get In Touch
          </h2>
          <p className="text-slate-400 text-lg mb-10">
            I'm currently looking for new opportunities in AI/ML and Software
            Engineering. Whether you have a question or just want to say hi, my
            inbox is always open!
          </p>

          <a
            href={`mailto:${personalInfo.email}`}
            className="inline-flex items-center gap-2 px-8 py-4 bg-transparent border border-emerald-500 text-emerald-400 rounded-lg hover:bg-emerald-500/10 transition-all font-bold tracking-wide"
          >
            <Mail size={18} />
            Say Hello
          </a>

          <div className="mt-16 pt-8 border-t border-slate-800 flex justify-center gap-8">
            <div className="flex flex-col items-center gap-2">
              <Phone size={20} className="text-slate-500" />
              <span className="text-slate-400 text-sm">
                {personalInfo.phone}
              </span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Mail size={20} className="text-slate-500" />
              <span className="text-slate-400 text-sm">
                {personalInfo.email}
              </span>
            </div>
          </div>
        </div>
      </section>

      <footer className="py-6 bg-slate-950 text-center text-slate-600 text-sm">
        <p>Designed & Built by {personalInfo.name}</p>
        <div className="flex justify-center gap-4 mt-2">
          <a href={personalInfo.linkedin} className="hover:text-emerald-400">
            <Linkedin size={16} />
          </a>
          <a href={personalInfo.github} className="hover:text-emerald-400">
            <Github size={16} />
          </a>
        </div>
      </footer>
    </div>
  );
};

export default App;