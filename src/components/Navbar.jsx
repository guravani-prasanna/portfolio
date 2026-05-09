import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiFileText } from "react-icons/fi";
import ResumeRequestModal from "./ResumeRequestModal";

const links = [
  { label: "About",    href: "#about"    },
  { label: "Projects", href: "#projects" },
  { label: "Contact",  href: "#contact"  },
];

const Navbar = () => {
  const [scrolled,   setScrolled]   = useState(false);
  const [menuOpen,   setMenuOpen]   = useState(false);
  const [modalOpen,  setModalOpen]  = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#06060f]/80 backdrop-blur-xl border-b border-white/5 shadow-lg shadow-black/20"
            : ""
        }`}
      >
        <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* LOGO */}
          <a href="#" className="font-mono text-sm font-medium text-white flex items-center gap-2">
            <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-violet-500 to-cyan-400 flex items-center justify-center text-xs font-bold">
              P
            </span>
            <span className="text-white/80">
              prasanna<span className="text-violet-400">.dev</span>
            </span>
          </a>

          {/* DESKTOP LINKS */}
          <ul className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <li key={l.label}>
                <a href={l.href} className="nav-link">{l.label}</a>
              </li>
            ))}
          </ul>

          {/* REQUEST RESUME BUTTON (desktop) */}
          <div className="hidden md:flex items-center gap-4">
            <button
              id="navbar-request-resume-btn"
              onClick={() => setModalOpen(true)}
              className="btn-outline text-sm py-2 px-5 gap-2 flex items-center"
              aria-label="Request my resume"
            >
              <FiFileText size={14} />
              Request Resume
            </button>
          </div>

          {/* HAMBURGER */}
          <button
            id="hamburger-btn"
            aria-label="Toggle navigation menu"
            className="md:hidden w-9 h-9 flex flex-col items-center justify-center gap-1.5"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span className={`w-5 h-0.5 bg-white transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`w-5 h-0.5 bg-white transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`w-5 h-0.5 bg-white transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </nav>
      </motion.header>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed top-16 inset-x-0 z-40 bg-[#0d0d1a]/95 backdrop-blur-xl border-b border-white/5 md:hidden"
          >
            <ul className="flex flex-col py-4 px-6">
              {links.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    onClick={() => setMenuOpen(false)}
                    className="block py-4 text-white/70 hover:text-white text-lg font-medium border-b border-white/5 transition"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li className="pt-4">
                <button
                  onClick={() => { setMenuOpen(false); setModalOpen(true); }}
                  className="btn-primary w-full justify-center gap-2"
                >
                  <FiFileText size={15} />
                  Request Resume
                </button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      {/* RESUME REQUEST MODAL */}
      <ResumeRequestModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </>
  );
};

export default Navbar;
