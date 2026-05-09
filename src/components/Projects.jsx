import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import {
  SiPython,
  SiReact,
  SiMongodb,
  SiNodedotjs,
  SiJavascript,
} from "react-icons/si";
import { HiSparkles } from "react-icons/hi";

const techIconMap = {
  Python: <SiPython className="text-yellow-400" />,
  React: <SiReact className="text-cyan-400" />,
  Java: (
    <span className="text-orange-400 font-mono text-xs font-bold">
      ☕
    </span>
  ),
  MongoDB: <SiMongodb className="text-emerald-400" />,
  "Node.js": <SiNodedotjs className="text-green-400" />,
  JavaScript: <SiJavascript className="text-yellow-300" />,
  Ollama: (
    <span className="text-violet-300 font-mono text-xs">
      LLM
    </span>
  ),
  LLM: (
    <span className="text-violet-300 font-mono text-xs">
      AI
    </span>
  ),
  SQL: (
    <span className="text-blue-300 font-mono text-xs">
      SQL
    </span>
  ),
};

const projects = [
  {
    number: "01",
    title: "AI Chatbot with Ollama",
    desc:
      "A locally-running LLM-powered chatbot with persistent conversation memory. Built with Python and Ollama, featuring streaming responses, session management, and a clean terminal/web UI.",
    tech: ["Python", "Ollama", "LLM"],
    github:
      "https://github.com/guravani-prasanna/chatbot-with-ollama",
    live:
      "https://github.com/guravani-prasanna/chatbot-with-ollama",
    accent: "from-violet-600/20 to-purple-900/20",
    border: "border-violet-500/20",
    glow: "shadow-violet-500/10",
    tag: "AI / ML",
  },
  {
    number: "02",
    title: "Chrome Extension",
    desc:
      "A productivity-focused browser extension built with a modern React frontend and a Java backend service.",
    tech: ["React", "Java", "JavaScript"],
    github:
      "https://github.com/guravani-prasanna/chrome-extension",
    live:
      "https://github.com/guravani-prasanna/chrome-extension",
    accent: "from-cyan-600/20 to-sky-900/20",
    border: "border-cyan-500/20",
    glow: "shadow-cyan-500/10",
    tag: "Browser Extension",
  },
  {
    number: "03",
    title: "Drag & Drop Kanban Board",
    desc:
      "An interactive project management board with smooth drag-and-drop functionality and persistent state management.",
    tech: ["React", "SQL", "JavaScript"],
    github:
      "https://github.com/guravani-prasanna/my-kanban-board",
    live:
      "https://github.com/guravani-prasanna/my-kanban-board",
    accent: "from-emerald-600/20 to-teal-900/20",
    border: "border-emerald-500/20",
    glow: "shadow-emerald-500/10",
    tag: "Productivity",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 50,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const Projects = () => {
  const ref = useRef(null);

  const inView = useInView(ref, {
    once: true,
    margin: "-80px",
  });

  return (
    <section
      id="projects"
      className="py-32 px-6 relative"
      ref={ref}
    >
      {/* BACKGROUND BLOBS */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-violet-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="absolute bottom-0 left-0 w-80 h-80 bg-cyan-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-20 text-center"
        >
          <p className="section-label mb-3">
            02 / Projects
          </p>

          <h2 className="text-4xl md:text-5xl font-extrabold">
            Featured{" "}
            <span className="gradient-text">
              Work
            </span>
          </h2>

          <p className="text-white/40 mt-4 max-w-lg mx-auto">
            A selection of projects I've built —
            spanning AI, full-stack web, and browser
            tooling.
          </p>
        </motion.div>

        {/* PROJECT LIST */}
        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={containerVariants}
          className="space-y-8"
        >
          {projects.map((project) => (
            <motion.div
              key={project.number}
              variants={cardVariants}
              className={`project-card glass border ${project.border} hover:shadow-2xl ${project.glow} relative overflow-hidden`}
            >
              <div className="p-8 md:p-10">
                <div className="flex flex-col md:flex-row md:items-start gap-8">
                  {/* LEFT SIDE */}
                  <div className="shrink-0 flex md:flex-col items-center md:items-start gap-4 md:gap-2">
                    <span
                      className={`font-mono text-5xl font-black bg-gradient-to-b ${project.accent.replace(
                        "/20",
                        "/60"
                      )} text-transparent bg-clip-text leading-none`}
                    >
                      {project.number}
                    </span>

                    <span
                      className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-mono border ${project.border} text-white/50`}
                    >
                      <HiSparkles className="text-xs" />
                      {project.tag}
                    </span>
                  </div>

                  {/* DIVIDER */}
                  <div className="hidden md:block w-px bg-white/5 self-stretch" />

                  {/* CONTENT */}
                  <div className="flex-1">
                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
                      {project.title}
                    </h3>

                    <p className="text-white/50 leading-[1.85] mb-6 max-w-2xl">
                      {project.desc}
                    </p>

                    {/* TECH STACK */}
                    <div className="flex flex-wrap gap-2 mb-8">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white/70"
                        >
                          {techIconMap[t] && (
                            <span className="text-base">
                              {techIconMap[t]}
                            </span>
                          )}

                          {t}
                        </span>
                      ))}
                    </div>

                    {/* BUTTONS */}
                    <div className="flex flex-wrap gap-3 relative z-20">
                      {/* GITHUB BUTTON */}
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`GitHub - ${project.title}`}
                        className="btn-outline text-sm py-2 px-5 gap-2 inline-flex items-center cursor-pointer"
                      >
                        <FaGithub size={15} />
                        View Code
                      </a>

                      {/* LIVE DEMO BUTTON */}
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Live Demo - ${project.title}`}
                        className="btn-primary text-sm py-2 px-5 gap-2 inline-flex items-center cursor-pointer"
                      >
                        <FaExternalLinkAlt size={12} />
                        Live Demo
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* FOOTER BUTTON */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="text-center mt-14"
        >
          <a
            href="https://github.com/guravani-prasanna"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline inline-flex items-center gap-2"
          >
            <FaGithub />
            See All Projects on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
