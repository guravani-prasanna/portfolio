import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  SiPython, SiJavascript, SiTypescript,
  SiReact, SiNodedotjs, SiSpring, SiHtml5, SiCss,
  SiMongodb, SiPostgresql, SiMysql,
  SiDocker, SiGit, SiPostman,
  SiTailwindcss,
} from "react-icons/si";

const categories = [
  {
    label: "Languages",
    color: "violet",
    skills: [
      { name: "Java", icon: <span className="font-mono text-xs font-bold text-orange-400">☕</span>, level: 90 },
      { name: "Python", icon: <SiPython />, level: 78 },
      { name: "JavaScript", icon: <SiJavascript />, level: 82 },
      { name: "TypeScript", icon: <SiTypescript />, level: 65 },
      { name: "HTML5", icon: <SiHtml5 />, level: 92 },
      { name: "CSS3", icon: <SiCss />, level: 85 },
    ],
  },
  {
    label: "Frameworks & Libraries",
    color: "cyan",
    skills: [
      { name: "React", icon: <SiReact />, level: 80 },
      { name: "Spring Boot", icon: <SiSpring />, level: 85 },
      { name: "Node.js", icon: <SiNodedotjs />, level: 72 },
      { name: "Tailwind CSS", icon: <SiTailwindcss />, level: 88 },
    ],
  },
  {
    label: "Databases",
    color: "emerald",
    skills: [
      { name: "MongoDB", icon: <SiMongodb />, level: 78 },
      { name: "PostgreSQL", icon: <SiPostgresql />, level: 74 },
      { name: "MySQL", icon: <SiMysql />, level: 80 },
    ],
  },
  {
    label: "Tools & DevOps",
    color: "amber",
    skills: [
      { name: "Git", icon: <SiGit />, level: 88 },
      { name: "Docker", icon: <SiDocker />, level: 65 },
      { name: "Postman", icon: <SiPostman />, level: 85 },
      { name: "Linux", icon: <span className="text-xs">🐧</span>, level: 70 },
    ],
  },
];

const colorMap = {
  violet: {
    bar: "from-violet-500 to-purple-400",
    border: "border-violet-500/20",
    label: "text-violet-400",
    dot: "bg-violet-400",
  },
  cyan: {
    bar: "from-cyan-500 to-sky-400",
    border: "border-cyan-500/20",
    label: "text-cyan-400",
    dot: "bg-cyan-400",
  },
  emerald: {
    bar: "from-emerald-500 to-teal-400",
    border: "border-emerald-500/20",
    label: "text-emerald-400",
    dot: "bg-emerald-400",
  },
  amber: {
    bar: "from-amber-500 to-orange-400",
    border: "border-amber-500/20",
    label: "text-amber-400",
    dot: "bg-amber-400",
  },
};

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

function SkillBar({ skill, barClass, inView }) {
  return (
    <div className="mb-3">
      <div className="flex justify-between items-center mb-1">
        <div className="flex items-center gap-2 text-sm text-white/70">
          <span className="text-base">{skill.icon}</span>
          <span>{skill.name}</span>
        </div>
        <span className="text-xs font-mono text-white/30">{skill.level}%</span>
      </div>
      <div className="h-1 bg-white/5 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: inView ? `${skill.level}%` : 0 }}
          transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
          className={`h-full rounded-full bg-gradient-to-r ${barClass}`}
        />
      </div>
    </div>
  );
}

const Skills = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-32 px-6 relative" ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-violet-950/10 to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* HEADER */}
        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={containerVariants}
          className="mb-20 text-center"
        >
          <motion.p variants={fadeUp} className="section-label mb-3">02 / Skills</motion.p>
          <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-extrabold">
            My <span className="gradient-text">Expertise</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="text-white/40 mt-4 max-w-lg mx-auto">
            Technologies and tools I work with to bring ideas to life.
          </motion.p>
        </motion.div>

        {/* GRID */}
        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={containerVariants}
          className="grid md:grid-cols-2 gap-6"
        >
          {categories.map((cat) => {
            const c = colorMap[cat.color];
            return (
              <motion.div
                key={cat.label}
                variants={fadeUp}
                className={`glass rounded-2xl p-6 border ${c.border} hover:border-opacity-60 transition-all duration-300`}
              >
                <div className="flex items-center gap-2 mb-6">
                  <span className={`w-2 h-2 rounded-full ${c.dot}`} />
                  <h3 className={`font-mono font-medium text-sm ${c.label}`}>{cat.label}</h3>
                </div>
                {cat.skills.map((skill) => (
                  <SkillBar key={skill.name} skill={skill} barClass={c.bar} inView={inView} />
                ))}
              </motion.div>
            );
          })}
        </motion.div>

        {/* BADGE OVERFLOW */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-10 glass rounded-2xl p-6"
        >
          <p className="text-xs font-mono text-white/30 mb-4 uppercase tracking-widest">Also familiar with</p>
          <div className="flex flex-wrap gap-3">
            {["REST APIs", "Microservices", "DSA", "System Design", "Agile", "GitHub Actions", "Ollama", "LangChain", "JWT Auth", "MVC Pattern"].map((s) => (
              <span key={s} className="skill-badge text-white/50">{s}</span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
