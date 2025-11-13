"use client";

import React from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Target, Shield, Zap } from "lucide-react";

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const values = [
    {
      icon: <Target className="w-8 h-8" />,
      title: "Mission-Critical",
      description: "Engineered for high-stakes operations",
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Uncompromised Security",
      description: "Military-grade encryption & protocols",
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Cutting-Edge Tech",
      description: "AI-powered autonomous systems",
    },
  ];

  return (
    <section
      id="about"
      ref={ref}
      className="w-full py-20 lg:py-32 bg-gradient-to-b from-gray-950 to-gray-900"
    >
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-display font-bold mb-6">
            About <span className="gradient-text">VyomGarud</span>
          </h2>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto leading-relaxed">
            VyomGarud is dedicated to pioneering the future of aerial autonomy. We
            deliver military-grade UAV systems engineered for high reliability and
            precision. Our mission is to provide advanced, autonomous solutions that
            safeguard assets, enhance situational awareness, and execute critical
            operations with unmatched efficiency.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              className="glass-effect p-8 rounded-xl hover:bg-white/10 transition-all duration-300 group"
            >
              <div className="text-brand-orange mb-4 group-hover:scale-110 transition-transform">
                {value.icon}
              </div>
              <h3 className="text-xl font-bold mb-2">{value.title}</h3>
              <p className="text-gray-400">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
