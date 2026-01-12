"use client";

import Link from "next/link";

import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

import { technologies } from "@/lib/contants";

import HeroSection from "@/components/molecules/HeroSection/HeroSection";
import StatsWrapper from "@/components/molecules/StatsWrapper/StatsWrapper";
import FeaturesWrapper from "@/components/molecules/FeaturesWrapper/FeaturesWrapper";

const HomeWrapper = () => {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <StatsWrapper />
      <FeaturesWrapper />

      {/* Technologies Section */}
      <section className="py-20 px-4 bg-white/5">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
              Our Expertise
            </h2>
            <p className="text-xl text-gray-400">
              Comprehensive coverage across all security domains
            </p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-6">
            {technologies?.map((tech, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="p-8 bg-linear-to-br from-sky-500/10 to-blue-600/10 backdrop-blur-sm rounded-2xl border border-sky-500/20 text-center group cursor-pointer"
              >
                <div className="w-20 h-20 mx-auto mb-4 bg-linear-to-br from-sky-500 to-blue-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  {tech.icon}
                </div>
                <h3 className="text-xl font-bold text-white">{tech.name}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-12 bg-linear-to-r from-sky-500/20 to-purple-600/20 backdrop-blur-sm rounded-3xl border border-sky-500/30 text-center"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
              Ready to Secure Your Business?
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Let&apos;s discuss how we can protect your digital assets
            </p>
            <Link href="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-5 bg-linear-to-r from-sky-500 to-blue-600 rounded-full text-white font-semibold text-lg shadow-lg shadow-sky-500/50"
              >
                Schedule a Consultation
                <ChevronRight className="inline ml-2" size={24} />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default HomeWrapper;
