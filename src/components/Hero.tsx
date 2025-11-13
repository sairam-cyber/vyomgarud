"use client";

import React from "react";
import { ArrowRight, Play } from "lucide-react";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="relative w-full min-h-screen flex items-center bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 overflow-hidden">
      {/* Animated Background Grid */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#FF6B3520_1px,transparent_1px),linear-gradient(to_bottom,#FF6B3520_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
      </div>

      {/* Glowing Orbs */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-orange rounded-full filter blur-[128px]"
      />
      <motion.div
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{ duration: 5, repeat: Infinity }}
        className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-orange-600 rounded-full filter blur-[128px]"
      />

      <div className="section-container py-24 lg:py-32 flex flex-col lg:flex-row items-center relative z-10">
        {/* Left Side: Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="lg:w-1/2 text-center lg:text-left"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-block px-4 py-2 glass-effect rounded-full mb-6"
          >
            <span className="text-brand-orange font-medium">🚁 Next-Gen UAV Systems</span>
          </motion.div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold text-white leading-tight mb-6">
            <span className="gradient-text">VyomGarud</span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-300 max-w-lg mx-auto lg:mx-0 mb-8">
            Precision Engineering. Advanced Autonomy. Unmatched Reliability.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-8 py-4 text-lg font-medium text-white bg-brand-orange rounded-lg shadow-lg hover:bg-brand-orange-dark hover:shadow-brand-orange/50 transition-all duration-300 group"
            >
              Request a Demo
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </a>

            <a
              href="#about"
              className="inline-flex items-center justify-center px-8 py-4 text-lg font-medium text-white glass-effect rounded-lg hover:bg-white/10 transition-all duration-300 group"
            >
              <Play className="w-5 h-5 mr-2" />
              Watch Demo
            </a>
          </div>

          {/* Trust Indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-12 flex items-center gap-8 justify-center lg:justify-start text-sm text-gray-400"
          >
            <div>
              <p className="text-2xl font-bold text-white">500+</p>
              <p>Missions Completed</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-white">99.9%</p>
              <p>Mission Success</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-white">24/7</p>
              <p>Support</p>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Side: Bold Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="lg:w-1/2 mt-12 lg:mt-0 relative"
        >
          <div className="relative w-full h-[400px] lg:h-[600px] flex items-center justify-center">
            {/* Drone Placeholder with Glow Effect */}
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="relative w-full h-full flex items-center justify-center"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-brand-orange/20 to-orange-600/20 rounded-full filter blur-3xl animate-pulse-slow"></div>
              <div className="relative w-full h-full flex items-center justify-center">
                <img 
                  src="/images/BACK.png" 
                  alt="Military-Grade UAV System" 
                  className="max-h-full max-w-full object-contain"
                />
              </div>
            </motion.div>

            {/* Floating Stats */}
            <motion.div
              animate={{ x: [-10, 10, -10] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute top-10 right-10 glass-effect p-4 rounded-lg"
            >
              <p className="text-sm text-gray-400">Flight Time</p>
              <p className="text-2xl font-bold text-brand-orange">8+ Hours</p>
            </motion.div>

            <motion.div
              animate={{ x: [10, -10, 10] }}
              transition={{ duration: 3.5, repeat: Infinity }}
              className="absolute bottom-10 left-10 glass-effect p-4 rounded-lg"
            >
              <p className="text-sm text-gray-400">Range</p>
              <p className="text-2xl font-bold text-brand-orange">100+ km</p>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-gray-600 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-brand-orange rounded-full"></div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
