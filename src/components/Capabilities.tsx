"use client";

import React from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Shield, Map, Package, Eye, Cpu, Radio } from "lucide-react";

const capabilities = [
  {
    title: "Autonomous Surveillance",
    description:
      "AI-powered, long-endurance drones for real-time situational awareness and perimeter security.",
    icon: <Shield className="w-12 h-12 text-brand-orange mb-4" />,
    features: ["24/7 Monitoring", "Thermal Imaging", "Auto-Threat Detection"],
  },
  {
    title: "Precision Mapping & Survey",
    description:
      "High-resolution photogrammetry and LiDAR payloads for critical infrastructure and terrain analysis.",
    icon: <Map className="w-12 h-12 text-brand-orange mb-4" />,
    features: ["Sub-cm Accuracy", "3D Modeling", "GIS Integration"],
  },
  {
    title: "Tactical Logistics",
    description:
      "Reliable, heavy-lift UAVs for autonomous cargo delivery to remote or high-risk locations.",
    icon: <Package className="w-12 h-12 text-brand-orange mb-4" />,
    features: ["50kg Payload", "GPS Waypoints", "Emergency Drop"],
  },
  {
    title: "ISR Operations",
    description:
      "Intelligence, Surveillance, and Reconnaissance missions with real-time data relay.",
    icon: <Eye className="w-12 h-12 text-brand-orange mb-4" />,
    features: ["HD Video Feed", "Night Vision", "Encrypted Comms"],
  },
  {
    title: "AI-Powered Analytics",
    description:
      "On-board edge computing for real-time object detection, tracking, and analysis.",
    icon: <Cpu className="w-12 h-12 text-brand-orange mb-4" />,
    features: ["Object Recognition", "Behavior Analysis", "Predictive Alerts"],
  },
  {
    title: "Secure Communications",
    description:
      "Military-grade encrypted data links with redundant communication channels.",
    icon: <Radio className="w-12 h-12 text-brand-orange mb-4" />,
    features: ["AES-256 Encryption", "Frequency Hopping", "Anti-Jamming"],
  },
];

const Capabilities = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section
      id="capabilities"
      ref={ref}
      className="w-full py-20 lg:py-32 bg-gray-950"
    >
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-display font-bold mb-4">
            Our <span className="gradient-text">Capabilities</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Comprehensive UAV solutions engineered for mission-critical operations
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {capabilities.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="glass-effect p-8 rounded-xl hover:shadow-xl hover:shadow-brand-orange/20 transition-all duration-300 group"
            >
              <div className="group-hover:scale-110 transition-transform">
                {item.icon}
              </div>
              <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
              <p className="text-gray-400 mb-4">{item.description}</p>
              <ul className="space-y-2">
                {item.features.map((feature) => (
                  <li key={feature} className="text-sm text-gray-500 flex items-center">
                    <span className="w-1.5 h-1.5 bg-brand-orange rounded-full mr-2"></span>
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Capabilities;
