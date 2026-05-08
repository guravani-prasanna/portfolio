import { motion } from "framer-motion";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          {/* Left Section */}
          <motion.div
            className="mb-6 md:mb-0 text-center md:text-left"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-sm">
              © {currentYear} Prasanna Guravani. All rights reserved.
            </p>
            <p className="text-xs text-gray-500 mt-1">
              Built with React, Tailwind CSS, and Framer Motion
            </p>
          </motion.div>

          {/* Right Section - Social Links */}
          <motion.div
            className="flex gap-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <motion.a
              href="https://github.com/guravani-prasanna"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              GitHub
            </motion.a>
            <motion.a
              href="https://www.linkedin.com/in/prasanna-guravani"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              LinkedIn
            </motion.a>
            <motion.a
              href="mailto:guravani.prasanna@gmail.com"
              className="hover:text-white transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              Email
            </motion.a>
          </motion.div>
        </div>

        {/* Back to Top Button */}
        <motion.a
          href="#hero"
          className="mt-8 flex justify-center"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <div className="p-3 bg-gray-800 rounded-full hover:bg-gray-700 transition-colors cursor-pointer">
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 10l7-7m0 0l7 7m-7-7v18"
              />
            </svg>
          </div>
        </motion.a>
      </div>
    </footer>
  );
}
