"use client";

import React from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote:
      "VyomGarud's surveillance systems have transformed our perimeter security. The AI detection is incredibly accurate.",
    author: "Col. Rajesh Kumar",
    position: "Defense Operations Head",
    organization: "Indian Armed Forces",
  },
  {
    quote:
      "The mapping precision and reliability are unmatched. We've deployed these UAVs in the most challenging terrains.",
    author: "Dr. Sarah Mitchell",
    position: "Chief Engineer",
    organization: "Infrastructure Development Corp",
  },
  {
    quote:
      "24/7 support and military-grade encryption give us complete peace of mind for sensitive operations.",
    author: "Cdr. Arjun Singh",
    position: "Strategic Systems Manager",
    organization: "Coast Guard",
  },
];

const Testimonials = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section ref={ref} className="w-full py-20 lg:py-32 bg-gray-900">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-display font-bold mb-4">
            Trusted by <span className="gradient-text">Professionals</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            See what mission-critical operators say about our systems
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.author}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              className="glass-effect p-8 rounded-xl relative"
            >
              <Quote className="w-10 h-10 text-brand-orange/30 mb-4" />
              <p className="text-gray-300 mb-6 italic">"{testimonial.quote}"</p>
              <div className="border-t border-gray-700 pt-4">
                <p className="font-bold text-white">{testimonial.author}</p>
                <p className="text-sm text-gray-400">{testimonial.position}</p>
                <p className="text-xs text-brand-orange">{testimonial.organization}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
