import React from "react";
import { SlBadge } from "react-icons/sl";
import { GoTrophy } from "react-icons/go";
import { LuSchool } from "react-icons/lu";
import { FaRankingStar, FaMedal } from "react-icons/fa6";
import { motion } from "framer-motion";

const stats = [
  {
    icon: <SlBadge size={26} />,
    number: "12+",
    label: "Years of Excellence",
    accent: "rgba(244,200,66,0.8)",
    glow: "rgba(244,200,66,0.2)",
    borderColor: "rgba(244,200,66,0.2)",
  },
  {
    icon: <GoTrophy size={26} />,
    number: "100%",
    label: "Satisfied Parents",
    accent: "rgba(99,102,241,0.9)",
    glow: "rgba(99,102,241,0.2)",
    borderColor: "rgba(99,102,241,0.2)",
  },
  {
    icon: <LuSchool size={26} />,
    number: "50+",
    label: "Certified Teachers",
    accent: "rgba(139,92,246,0.9)",
    glow: "rgba(139,92,246,0.2)",
    borderColor: "rgba(139,92,246,0.2)",
  },
  {
    icon: <FaRankingStar size={26} />,
    number: "100%",
    label: "Unblemished Scores",
    accent: "rgba(6,182,212,0.9)",
    glow: "rgba(6,182,212,0.2)",
    borderColor: "rgba(6,182,212,0.2)",
  },
];

const Certification = () => {
  return (
    <section
      className="relative py-24 px-6 overflow-hidden bg-[#020810]"
    >
      {/* Background Decor */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-900/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-900/10 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="section-badge mb-6">Excellence & Recognition</span>
          <h2
            className="font-black uppercase tracking-tight mb-6"
            style={{
              fontFamily: "Orbitron, sans-serif",
              fontSize: "clamp(2rem, 4vw, 3.5rem)",
              color: "#ffffff",
            }}
          >
            Academic <span className="text-gold">Milestones</span>
          </h2>
          <div className="w-24 h-1.5 bg-gold mx-auto rounded-full mb-8" />
          <p
            className="max-w-2xl mx-auto text-gray-400 font-medium leading-relaxed"
            style={{ fontSize: "clamp(1rem, 1.2vw, 1.15rem)" }}
          >
            A legacy of academic brilliance and holistic development. Galaxy Star Public School 
            stands as a beacon of quality education and national recognition.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {stats.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gold/5 blur-xl rounded-2xl group-hover:bg-gold/10 transition-colors" />
              <div className="relative glass-card-gold p-10 text-center border border-white/5 group-hover:border-gold/30 transition-all duration-500">
                <div 
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3"
                  style={{ background: "rgba(244,200,66,0.1)", border: "1px solid rgba(244,200,66,0.2)" }}
                >
                  <div className="text-gold">{item.icon}</div>
                </div>
                <h3 className="text-4xl font-black text-white mb-2" style={{ fontFamily: "Orbitron, sans-serif" }}>
                  {item.number}
                </h3>
                <p className="text-gold/80 font-bold uppercase tracking-widest text-xs">
                  {item.label}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* National Award Banner */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-[2rem] p-1 border border-white/10"
          style={{ background: "rgba(255,255,255,0.02)" }}
        >
          <div className="relative overflow-hidden rounded-[1.8rem] bg-[#040b1f] p-8 md:p-12 flex flex-col lg:flex-row items-center gap-10">
            {/* Animated Glow in background */}
            <div className="absolute -right-20 -top-20 w-80 h-80 bg-gold/10 blur-[80px] rounded-full animate-pulse" />
            
            <div className="relative z-10 lg:w-2/3">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-gold rounded-full flex items-center justify-center text-[#020810]">
                  <FaMedal size={30} />
                </div>
                <h4 className="text-gold font-black uppercase tracking-[0.2em] text-sm md:text-base">
                  National Distinction
                </h4>
              </div>
              <h3 
                className="text-3xl md:text-5xl font-black text-white mb-6 leading-tight"
                style={{ fontFamily: "Orbitron, sans-serif" }}
              >
                2× FAP <span className="text-shimmer">National Award</span> Winner
              </h3>
              <p className="text-gray-400 text-lg leading-relaxed mb-8">
                Recognized at the highest level for our commitment to educational innovation, 
                infrastructure excellence, and consistent student achievement on a national scale.
              </p>
              <div className="flex flex-wrap gap-4">
                <span className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-xs font-bold uppercase tracking-widest text-gray-300">
                  Best Infrastructure
                </span>
                <span className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-xs font-bold uppercase tracking-widest text-gray-300">
                  Academic Innovation
                </span>
                <span className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-xs font-bold uppercase tracking-widest text-gray-300">
                  Leadership Excellence
                </span>
              </div>
            </div>

            <div className="relative lg:w-1/3 flex justify-center">
              <div className="relative w-48 h-48 md:w-64 md:h-64 flex items-center justify-center">
                <div className="absolute inset-0 border-4 border-gold/20 rounded-full border-dashed animate-[spin_20s_linear_infinite]" />
                <div className="absolute inset-4 border-2 border-gold/40 rounded-full" />
                <div className="text-center">
                  <span className="block text-6xl md:text-8xl font-black text-gold mb-2" style={{ fontFamily: "Orbitron, sans-serif" }}>
                    ×2
                  </span>
                  <span className="block text-sm md:text-base font-bold text-white uppercase tracking-[0.3em]">
                    Awards
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Certification;
