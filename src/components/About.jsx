import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

function useInView(options = {}) {
  const [inView, setInView] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (options.triggerOnce) {
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: options.threshold || 0.1 },
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [options.triggerOnce, options.threshold]);

  return { ref, inView };
}

export default function About() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="about" ref={ref} className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-12">
            About Me
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              I'm a passionate full-stack developer with expertise in Java,
              Python, and modern web technologies. With a strong foundation in
              data structures and algorithms, I build efficient, scalable
              solutions that solve real-world problems.
            </p>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              My journey into development started with a curiosity about how
              systems work. Today, I enjoy collaborating with teams to deliver
              impactful products, whether it's backend systems, full-stack
              applications, or AI-powered tools.
            </p>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              Currently, I'm exploring machine learning applications and
              cloud-native architectures. When I'm not coding, you'll find me
              diving into open-source projects or learning cutting-edge
              technologies.
            </p>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-8 mt-8">
              <div>
                <h3 className="text-3xl font-display font-bold text-blue-600">
                  3+
                </h3>
                <p className="text-gray-600">Years of Experience</p>
              </div>
              <div>
                <h3 className="text-3xl font-display font-bold text-blue-600">
                  15+
                </h3>
                <p className="text-gray-600">Projects Completed</p>
              </div>
              <div>
                <h3 className="text-3xl font-display font-bold text-blue-600">
                  5
                </h3>
                <p className="text-gray-600">Languages & Tools</p>
              </div>
            </div>
          </motion.div>

          {/* Avatar Area */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex justify-center"
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-purple-500 rounded-2xl opacity-20 blur-xl"></div>
              <div className="relative bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl h-full flex items-center justify-center text-7xl shadow-lg">
                👨‍💻
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
