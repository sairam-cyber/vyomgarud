"use client";

import React from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { CheckCircle, Lock, Zap, Clock, Globe, Award } from "lucide-react";

const features = [
  {
    title: "Military-Grade Reliability",
    description: "99.9% mission success rate in extreme conditions",
    icon: <CheckCircle className="w-6 h-6" />,
  },
  {
    title: "Advanced AI-Powered Autonomy",
    description: "Self-navigating systems with obstacle avoidance",
    icon: <Zap className="w-6 h-6" />,
  },
  {
    title: "Fully Encrypted Comms & Data",
    description: "AES-256 end-to-end encryption for all transmissions",
    icon: <Lock className="w-6 h-6" />,
  },
  {
    title: "Extended Flight Duration",
    description: "8+ hours continuous operation on single charge",
    icon: <Clock className="w-6 h-6" />,
  },
  {
    title: "Global Support Network",
    description: "24/7 technical support across 50+ countries",
    icon: <Globe className="w-6 h-6" />,
  },
  {
    title: "Industry Certifications",
    description: "ISO 9001, NDAA compliant, and NATO approved",
    icon: <Award className="w-6 h-6" />,
  },
];

const Highlights = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section
      id="highlights"
      ref={ref}
      className="w-full py-20 lg:py-32 bg-gradient-to-b from-gray-900 to-gray-950"
    >
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-display font-bold mb-4">
            Why Choose <span className="gradient-text">VyomGarud</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Uncompromising quality and performance for mission-critical operations
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="flex items-start space-x-4 glass-effect p-6 rounded-lg hover:bg-white/10 transition-all duration-300 group"
            >
              <div className="text-brand-orange mt-1 group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <div>
                <h3 className="font-bold text-lg mb-1">{feature.title}</h3>
                <p className="text-sm text-gray-400">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Highlights;
