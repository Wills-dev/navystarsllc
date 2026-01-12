"use client";

import Link from "next/link";

import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronRight } from "lucide-react";

const HeroSection = () => {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -50]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <motion.div
        style={{ y }}
        className="relative z-10 text-center px-4 max-w-6xl mx-auto pt-20"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="mb-6 inline-block px-6 py-2 bg-sky-500/10 border border-sky-500/30 rounded-full"
          >
            <span className="text-sky-400 font-semibold">
              🛡️ Trusted Cybersecurity Partner
            </span>
          </motion.div>

          <motion.h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 bg-linear-to-r from-sky-400 via-blue-500 to-purple-600 bg-clip-text text-transparent leading-tight">
            Securing Your Digital Future
          </motion.h1>

          <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
            Transform security and compliance from obligations into drivers for
            innovation, trust, and competitive advantage
          </p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link href="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-linear-to-r from-sky-500 to-blue-600 rounded-full text-white font-semibold shadow-lg shadow-sky-500/50 hover:shadow-sky-500/70 transition-shadow"
              >
                Get Started
                <ChevronRight className="inline ml-2" size={20} />
              </motion.button>
            </Link>
            <Link href="/services">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-white/10 backdrop-blur-md rounded-full text-white font-semibold border border-white/20 hover:bg-white/20 transition-colors"
              >
                Explore Services
              </motion.button>
            </Link>
          </motion.div>
        </motion.div>
      </motion.div>

      <motion.div
        animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute top-1/4 left-10 w-20 h-20 bg-sky-500/10 backdrop-blur-sm rounded-2xl border border-sky-500/20"
      />
      <motion.div
        animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }}
        transition={{ duration: 5, repeat: Infinity }}
        className="absolute bottom-1/4 right-10 w-32 h-32 bg-purple-500/10 backdrop-blur-sm rounded-3xl border border-purple-500/20"
      />
    </section>
  );
};

export default HeroSection;
