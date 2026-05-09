import { FaGithub, FaLinkedin, FaEnvelope, FaHeart } from "react-icons/fa";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/5 py-12 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* LOGO + TAGLINE */}
          <div className="flex flex-col items-center md:items-start gap-1">
            <a href="#" className="font-mono text-sm font-medium text-white flex items-center gap-2">
              <span className="w-6 h-6 rounded-md bg-gradient-to-br from-violet-500 to-cyan-400 flex items-center justify-center text-xs font-bold">P</span>
              <span className="text-white/60">prasanna<span className="text-violet-400">.dev</span></span>
            </a>
            <p className="text-white/30 text-xs font-mono mt-1">
              Building the web, one commit at a time.
            </p>
          </div>

          {/* NAV LINKS */}
          <nav className="flex gap-6 text-sm text-white/40">
            {["About", "Skills", "Projects", "Contact"].map((l) => (
              <a
                key={l}
                href={`#${l.toLowerCase()}`}
                className="hover:text-white transition"
              >
                {l}
              </a>
            ))}
          </nav>

          {/* SOCIAL */}
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/guravani-prasanna"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="w-9 h-9 rounded-lg glass flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition"
            >
              <FaGithub size={16} />
            </a>
            <a
              href="https://www.linkedin.com/in/guravani-prasanna-lakshmi-251308288/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="w-9 h-9 rounded-lg glass flex items-center justify-center text-white/40 hover:text-cyan-400 transition"
            >
              <FaLinkedin size={16} />
            </a>
            <a
              href="mailto:guravani.prasanna@gmail.com"
              aria-label="Email"
              className="w-9 h-9 rounded-lg glass flex items-center justify-center text-white/40 hover:text-violet-400 transition"
            >
              <FaEnvelope size={15} />
            </a>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="mt-8 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/25 font-mono">
          <p>© {year} Guravani Prasanna Lakshmi. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Made with <FaHeart className="text-rose-400 text-xs" /> using React + Tailwind
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
