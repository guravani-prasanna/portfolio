import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { HiAcademicCap, HiBriefcase, HiLightBulb } from "react-icons/hi";
import { FaGraduationCap } from "react-icons/fa";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.15 } },
};

const highlights = [
  {
    icon: <HiAcademicCap size={22} className="text-violet-400" />,
    title: "Academic Focus",
    desc: "Pursuing Computer Science with deep focus on Data Structures, Algorithms, and System Design.",
  },
  {
    icon: <HiBriefcase size={22} className="text-cyan-400" />,
    title: "8-Week Internship",
    desc: "Hands-on industry experience building real-world applications in an agile team environment.",
  },
  {
    icon: <HiLightBulb size={22} className="text-amber-400" />,
    title: "AI Enthusiast",
    desc: "Building local LLM tools, AI-powered chatbots, and exploring the future of applied AI.",
  },
  {
    icon: <FaGraduationCap size={20} className="text-emerald-400" />,
    title: "Open Source",
    desc: "15+ personal and collaborative projects pushed to GitHub and available publicly.",
  },
];

const About = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="py-32 px-6 relative" ref={ref}>
      {/* BG ACCENT */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-violet-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* HEADER */}
        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={stagger}
          className="mb-20 text-center"
        >
          <motion.p variants={fadeUp} className="section-label mb-3">
            01 / About Me
          </motion.p>
          <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-extrabold">
            Who I <span className="gradient-text">Am</span>
          </motion.h2>
        </motion.div>

        {/* LAYOUT */}
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* LEFT — BIO */}
          <motion.div
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            variants={stagger}
          >
            <motion.div
              variants={fadeUp}
              className="relative rounded-3xl overflow-hidden mb-8"
            >
              {/* AVATAR PLACEHOLDER */}
              <div className="h-64 w-full bg-gradient-to-br from-violet-900/60 via-[#0d0d1a] to-cyan-900/40 flex items-center justify-center rounded-3xl border border-white/5">
                <div className="text-center">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-violet-500 to-cyan-400 mx-auto mb-4 flex items-center justify-center text-4xl font-black text-white shadow-2xl shadow-violet-500/40">
                    P
                  </div>
                  <p className="text-white/50 text-sm font-mono">Guravani Prasanna Lakshmi</p>
                  <p className="text-violet-400 text-xs font-mono mt-1">Full Stack Developer</p>
                </div>
              </div>
            </motion.div>

            <motion.p variants={fadeUp} className="text-white/60 text-lg leading-[1.9] mb-6">
              I'm a passionate <span className="text-white font-medium">Full Stack Developer</span> focused
              on building scalable, efficient, and impactful applications. I specialize in{" "}
              <span className="text-violet-300">Java backend development</span>, MERN stack applications,
              REST APIs, and problem-solving with data structures & algorithms.
            </motion.p>

            <motion.p variants={fadeUp} className="text-white/50 text-lg leading-[1.9] mb-8">
              Currently exploring the intersection of{" "}
              <span className="text-cyan-300">AI & modern web experiences</span> — building tools with
              local LLMs, Spring Boot microservices, and React frontends that truly delight users.
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-wrap gap-3">
              <a href="#contact" className="btn-primary text-sm py-2.5 px-6">
                Get In Touch
              </a>
              <a href="https://github.com/guravani-prasanna" target="_blank" rel="noreferrer" className="btn-outline text-sm py-2.5 px-6">
                View GitHub
              </a>
            </motion.div>
          </motion.div>

          {/* RIGHT — HIGHLIGHT CARDS */}
          <motion.div
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            variants={stagger}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {highlights.map((h, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className="glass glass-hover rounded-2xl p-6"
              >
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center mb-4">
                  {h.icon}
                </div>
                <h3 className="font-semibold text-white mb-2">{h.title}</h3>
                <p className="text-white/45 text-sm leading-relaxed">{h.desc}</p>
              </motion.div>
            ))}

            {/* QUOTE CARD */}
            <motion.div
              variants={fadeUp}
              className="col-span-full glass rounded-2xl p-6 border-l-2 border-violet-500/60"
            >
              <p className="text-white/60 italic leading-relaxed text-sm">
                "I believe great software is built at the intersection of clean architecture, user empathy,
                and a relentless obsession with learning new things."
              </p>
              <p className="text-violet-400 font-mono text-xs mt-3">— Prasanna Lakshmi</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
