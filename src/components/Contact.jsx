import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { FaGithub, FaLinkedin, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { HiCheckCircle } from "react-icons/hi";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.12 } },
};

const contactInfo = [
  {
    icon: <FaEnvelope className="text-violet-400" />,
    label: "Email",
    value: "prasannaguravani@gmail.com",
    href: "mailto:prasannaguravani@gmail.com",
  },
  {
    icon: <FaGithub className="text-white/70" />,
    label: "GitHub",
    value: "guravani-prasanna",
    href: "https://github.com/guravani-prasanna",
  },
  {
    icon: <FaLinkedin className="text-cyan-400" />,
    label: "LinkedIn",
    value: "Prasanna Lakshmi Guravani",
    href: "https://www.linkedin.com/in/guravani-prasanna-lakshmi-251308288/",
  },
  {
    icon: <FaMapMarkerAlt className="text-emerald-400" />,
    label: "Location",
    value: "India",
    href: null,
  },
];

const Contact = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate send — replace with EmailJS or Formspree in production
    setTimeout(() => {
      setSent(true);
      setLoading(false);
      setForm({ name: "", email: "", message: "" });
    }, 1400);
  };

  return (
    <section id="contact" className="py-32 px-6 relative" ref={ref}>
      {/* BG */}
      <div className="absolute inset-0 bg-gradient-to-t from-violet-950/10 to-transparent pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-violet-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* HEADER */}
        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={stagger}
          className="mb-20 text-center"
        >
          <motion.p variants={fadeUp} className="section-label mb-3">03 / Contact</motion.p>
          <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-extrabold">
            Let's <span className="gradient-text">Connect</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="text-white/40 mt-4 max-w-lg mx-auto">
            Open for internships, full-time roles, and interesting collaborations. Let's build something great together.
          </motion.p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* LEFT — Contact Info */}
          <motion.div
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            variants={stagger}
          >
            <motion.h3 variants={fadeUp} className="text-2xl font-bold text-white mb-2">
              Get In Touch
            </motion.h3>
            <motion.p variants={fadeUp} className="text-white/50 leading-relaxed mb-10">
              Whether you have a project idea, a job opportunity, or just want to say hello —
              my inbox is always open. I'll try my best to get back to you within 24 hours.
            </motion.p>

            <motion.div variants={stagger} className="space-y-4">
              {contactInfo.map((item, i) => (
                <motion.div key={i} variants={fadeUp}>
                  {item.href ? (
                    <a
                      href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                      className="flex items-center gap-4 glass rounded-xl p-4 glass-hover group"
                    >
                      <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-lg shrink-0">
                        {item.icon}
                      </div>
                      <div>
                        <p className="text-xs text-white/30 font-mono mb-0.5">{item.label}</p>
                        <p className="text-white/80 group-hover:text-white transition text-sm font-medium">
                          {item.value}
                        </p>
                      </div>
                    </a>
                  ) : (
                    <div className="flex items-center gap-4 glass rounded-xl p-4">
                      <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-lg shrink-0">
                        {item.icon}
                      </div>
                      <div>
                        <p className="text-xs text-white/30 font-mono mb-0.5">{item.label}</p>
                        <p className="text-white/80 text-sm font-medium">{item.value}</p>
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}
            </motion.div>

            {/* SOCIAL QUICK-BAR */}
            <motion.div variants={fadeUp} className="mt-8 flex gap-3">
              <a
                href="https://github.com/guravani-prasanna"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="w-12 h-12 rounded-xl glass flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition"
              >
                <FaGithub size={20} />
              </a>
              <a
                href="https://www.linkedin.com/in/guravani-prasanna-lakshmi-251308288/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="w-12 h-12 rounded-xl glass flex items-center justify-center text-white/50 hover:text-cyan-400 hover:bg-cyan-500/10 transition"
              >
                <FaLinkedin size={20} />
              </a>
              <a
                href="mailto:prasannaguravani@gmail.com"
                aria-label="Email"
                className="w-12 h-12 rounded-xl glass flex items-center justify-center text-white/50 hover:text-violet-400 hover:bg-violet-500/10 transition"
              >
                <FaEnvelope size={18} />
              </a>
            </motion.div>
          </motion.div>

          {/* RIGHT — FORM */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <div className="glass rounded-3xl p-8 border border-white/5">
              {sent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-16 text-center gap-4"
                >
                  <HiCheckCircle className="text-6xl text-emerald-400" />
                  <h3 className="text-2xl font-bold text-white">Message Sent!</h3>
                  <p className="text-white/50">Thanks for reaching out. I'll get back to you soon.</p>
                  <button
                    onClick={() => setSent(false)}
                    className="btn-outline text-sm py-2 px-6 mt-2"
                  >
                    Send Another
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div>
                    <label htmlFor="name" className="block text-sm text-white/50 font-mono mb-2">
                      Your Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Prasanna"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/8 text-white placeholder-white/25 text-sm transition"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm text-white/50 font-mono mb-2">
                      Email Address
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/8 text-white placeholder-white/25 text-sm transition"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm text-white/50 font-mono mb-2">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell me about your project or opportunity..."
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/8 text-white placeholder-white/25 text-sm transition resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className={`btn-primary w-full justify-center py-3.5 text-base ${
                      loading ? "opacity-70 cursor-not-allowed" : ""
                    }`}
                  >
                    {loading ? (
                      <span className="flex items-center gap-2">
                        <svg className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full" viewBox="0 0 24 24" />
                        Sending…
                      </span>
                    ) : (
                      "Send Message →"
                    )}
                  </button>

                  <p className="text-center text-xs text-white/25 font-mono">
                    Or email directly at{" "}
                    <a href="mailto:prasannaguravani@gmail.com" className="text-violet-400 hover:underline">
                      prasannaguravani@gmail.com
                    </a>
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
