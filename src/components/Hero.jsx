import { motion, useScroll, useTransform } from "framer-motion";
import { FaGithub, FaLinkedin, FaArrowDown } from "react-icons/fa";
import { HiOutlineCode, HiSparkles } from "react-icons/hi";
import { FiFileText } from "react-icons/fi";
import { useRef, useState, useEffect } from "react";
import ResumeRequestModal from "./ResumeRequestModal";

/* ── TYPEWRITER HOOK ────────────────────────────────────────────── */
const roles = [
  "Full Stack Developer",
  "Java Backend Engineer",
  "MERN Stack Builder",
  "AI Application Dev",
];

function useTypewriter(words, speed = 80, pause = 1800) {
  const [text, setText]           = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting]   = useState(false);

  useEffect(() => {
    const current = words[wordIndex % words.length];
    const timeout = setTimeout(() => {
      if (!deleting) {
        setText(current.slice(0, charIndex + 1));
        if (charIndex + 1 === current.length) {
          setTimeout(() => setDeleting(true), pause);
        } else {
          setCharIndex((c) => c + 1);
        }
      } else {
        setText(current.slice(0, charIndex - 1));
        if (charIndex - 1 === 0) {
          setDeleting(false);
          setWordIndex((w) => w + 1);
          setCharIndex(0);
        } else {
          setCharIndex((c) => c - 1);
        }
      }
    }, deleting ? speed / 2 : speed);
    return () => clearTimeout(timeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [charIndex, deleting, wordIndex]);

  return text;
}

/* ── STATS ──────────────────────────────────────────────────────── */
const stats = [
  { value: "15+", label: "Projects Built" },
  { value: "150+", label: "DSA Problems" },
  { value: "8wk",  label: "Internship" },
  { value: "3+",   label: "Tech Stacks" },
];

/* ── COMPONENT ──────────────────────────────────────────────────── */
const Hero = () => {
  const [modalOpen, setModalOpen] = useState(false);

  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  /* ── Parallax transforms for decorative orbs and grid ─────────── */
  const orbY1  = useTransform(scrollYProgress, [0, 1], ["0%",  "40%"]);
  const orbY2  = useTransform(scrollYProgress, [0, 1], ["0%",  "60%"]);
  const gridY  = useTransform(scrollYProgress, [0, 1], ["0%",  "30%"]);

  const role = useTypewriter(roles);

  return (
    <>
      <section
        ref={ref}
        id="hero"
        className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6"
      >
        {/* ── PARALLAX GRID BG ───────────────────────────────────── */}
        <motion.div
          style={{ y: gridY }}
          className="absolute inset-0 hero-grid opacity-60 pointer-events-none"
        />

        {/* ── PARALLAX ORB 1 ────────────────────────────────────── */}
        <motion.div
          style={{ y: orbY1 }}
          className="orb w-[600px] h-[600px] bg-violet-600/20 top-[-10%] right-[-10%] pointer-events-none"
        />

        {/* ── PARALLAX ORB 2 ────────────────────────────────────── */}
        <motion.div
          style={{ y: orbY2 }}
          className="orb w-[400px] h-[400px] bg-cyan-500/15 bottom-[-5%] left-[-8%] pointer-events-none"
        />

        {/* ── STATIC ORB 3 ──────────────────────────────────────── */}
        <div className="orb w-[300px] h-[300px] bg-pink-500/10 top-[30%] left-[20%] pointer-events-none" />

        {/* ── MAIN CONTENT ──────────────────────────────────────── */}
        <div className="relative z-10 max-w-5xl mx-auto w-full">

          {/* AVAILABILITY BADGE */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex items-center gap-3 mb-6"
          >
            <div className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-300 text-sm font-mono">
              <HiSparkles className="text-violet-400" />
              Available for Opportunities
            </div>
          </motion.div>

          {/* HEADLINE */}
          <motion.h1
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold leading-[1.05] tracking-tight mb-4"
          >
            Hi, I'm{" "}
            <span className="gradient-text">Prasanna</span>
            <br />
            <span className="text-white/90">Lakshmi</span>
          </motion.h1>

          {/* TYPEWRITER ROLE */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex items-center gap-2 text-xl md:text-2xl font-mono text-white/50 mb-6 h-8"
          >
            <HiOutlineCode className="text-violet-400 shrink-0" />
            <span className="text-cyan-300">{role}</span>
            <span className="cursor-blink" />
          </motion.div>

          {/* BIO */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-white/55 text-lg md:text-xl leading-relaxed max-w-2xl mb-10"
          >
            I craft{" "}
            <span className="text-white/80 font-medium">scalable backend systems</span>,{" "}
            <span className="text-white/80 font-medium">AI-powered apps</span>, and{" "}
            <span className="text-white/80 font-medium">full-stack web experiences</span>{" "}
            with Java, MERN, and cloud technologies.
          </motion.p>

          {/* CTA BUTTONS */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.75 }}
            className="flex flex-wrap gap-4 mb-12"
          >
            {/* View Projects — scrolls to projects section */}
            <a href="#projects" className="btn-primary">
              View My Work
              <span className="text-white/60">→</span>
            </a>

            {/* Request Resume — opens modal, no auto-download */}
            <button
              id="request-resume-btn"
              onClick={() => setModalOpen(true)}
              className="btn-outline flex items-center gap-2"
              aria-label="Request my resume"
            >
              <FiFileText size={15} />
              Request Resume
            </button>
          </motion.div>

          {/* SOCIAL LINKS */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="flex items-center gap-4"
          >
            <a
              href="https://github.com/guravani-prasanna"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="w-11 h-11 rounded-xl glass flex items-center justify-center text-white/60 hover:text-white hover:border-white/20 transition-all duration-200 hover:-translate-y-1"
            >
              <FaGithub size={20} />
            </a>
            <a
              href="https://www.linkedin.com/in/guravani-prasanna-lakshmi-251308288/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="w-11 h-11 rounded-xl glass flex items-center justify-center text-white/60 hover:text-cyan-400 hover:border-cyan-400/30 transition-all duration-200 hover:-translate-y-1"
            >
              <FaLinkedin size={20} />
            </a>
            <span className="text-white/20 text-sm">|</span>
            <a
              href="mailto:prasannaguravani@gmail.com"
              className="text-sm text-white/40 hover:text-white/70 transition font-mono"
            >
              prasannaguravani@gmail.com
            </a>
          </motion.div>

          {/* STATS ROW */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.1 }}
            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            {stats.map((s, i) => (
              <div key={i} className="glass rounded-2xl p-5 text-center">
                <p className="text-3xl font-extrabold gradient-text">{s.value}</p>
                <p className="text-sm text-white/40 mt-1">{s.label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* SCROLL INDICATOR */}
        <motion.a
          href="#about"
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30 hover:text-white/60 transition text-xs font-mono"
          aria-label="Scroll down to About section"
        >
          <FaArrowDown />
        </motion.a>
      </section>

      {/* ── RESUME REQUEST MODAL (renders outside section for z-index) */}
      <ResumeRequestModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </>
  );
};

export default Hero;
