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
      className="relative py-20 px-6 overflow-hidden"
      style={{ background: "#020810" }}
    >
      {/* Top divider */}
      <div className="cosmic-divider w-full mb-16" />

      {/* Decorative nebula blobs */}
      <div
        className="absolute top-0 left-0 w-72 h-72 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(99,102,241,0.07) 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute bottom-0 right-0 w-72 h-72 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(244,200,66,0.06) 0%, transparent 70%)",
        }}
      />

      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className="text-center mb-14"
      >
        <div className="flex justify-center mb-4">
          <span className="section-badge">Our Achievements</span>
        </div>
        <h2
          className="uppercase tracking-widest mb-4"
          style={{
            fontFamily: "Orbitron, sans-serif",
            fontWeight: 800,
            fontSize: "clamp(1.6rem, 3.5vw, 2.6rem)",
            color: "#f0f5ff",
          }}
        >
          Galaxy at a Glance
        </h2>
        <p
          className="max-w-xl mx-auto leading-relaxed"
          style={{
            fontFamily: "Nunito, sans-serif",
            fontSize: "clamp(0.85rem, 1.5vw, 1rem)",
            color: "#8899b8",
          }}
        >
          Over the years, Galaxy Star Public School has maintained excellence
          in education and continues to be a trusted choice for families.
        </p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
        {stats.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: i * 0.12 }}
            viewport={{ once: true }}
            className="glass-card p-7 text-center group cursor-default transition-all duration-300"
            style={{ borderColor: item.borderColor }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = `0 0 30px ${item.glow}, 0 8px 32px rgba(0,0,0,0.4)`;
              e.currentTarget.style.transform = "translateY(-4px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = "none";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            {/* Icon */}
            <div
              className="w-14 h-14 rounded-full mx-auto mb-5 flex items-center justify-center"
              style={{
                background: `rgba(${item.accent.replace("rgba(", "").replace(")", "")
                  .split(",")
                  .slice(0, 3)
                  .join(",")}, 0.12)`,
                border: `1px solid ${item.borderColor}`,
                color: item.accent,
                boxShadow: `0 0 14px ${item.glow}`,
              }}
            >
              {item.icon}
            </div>

            {/* Number */}
            <div
              className="text-4xl font-black mb-2"
              style={{
                fontFamily: "Orbitron, sans-serif",
                color: item.accent,
                textShadow: `0 0 20px ${item.glow}`,
              }}
            >
              {item.number}
            </div>

            {/* Label */}
            <p
              className="text-sm font-semibold tracking-wide"
              style={{ fontFamily: "Nunito, sans-serif", color: "#8899b8" }}
            >
              {item.label}
            </p>
          </motion.div>
        ))}
      </div>

      {/* FAP National Award Banner */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        viewport={{ once: true }}
        className="max-w-6xl mx-auto mt-10"
      >
        <div
          className="relative overflow-hidden rounded-2xl px-8 py-7 flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left"
          style={{
            background: "linear-gradient(135deg, rgba(244,200,66,0.1) 0%, rgba(244,200,66,0.04) 50%, rgba(99,102,241,0.08) 100%)",
            border: "1px solid rgba(244,200,66,0.35)",
            boxShadow: "0 0 40px rgba(244,200,66,0.08), 0 8px 32px rgba(0,0,0,0.4)",
          }}
        >
          {/* Shimmer line top */}
          <div
            className="absolute top-0 left-0 right-0 h-px"
            style={{ background: "linear-gradient(90deg, transparent, rgba(244,200,66,0.6), transparent)" }}
          />
          {/* Glow blob */}
          <div
            className="absolute -right-10 -top-10 w-40 h-40 pointer-events-none"
            style={{ background: "radial-gradient(circle, rgba(244,200,66,0.1) 0%, transparent 70%)" }}
          />

          {/* Trophy icon */}
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0 mx-auto sm:mx-0"
            style={{
              background: "rgba(244,200,66,0.12)",
              border: "1px solid rgba(244,200,66,0.4)",
              boxShadow: "0 0 24px rgba(244,200,66,0.2)",
              color: "#f4c842",
            }}
          >
            <FaMedal size={28} />
          </div>

          {/* Text */}
          <div className="flex-1">
            <div
              className="font-black uppercase tracking-widest mb-1"
              style={{
                fontFamily: "Orbitron, sans-serif",
                fontSize: "clamp(1rem, 2vw, 1.4rem)",
                color: "#f4c842",
                textShadow: "0 0 20px rgba(244,200,66,0.4)",
              }}
            >
              2× FAP National Award Winner
            </div>
            <p
              style={{
                fontFamily: "Nunito, sans-serif",
                fontSize: "clamp(0.8rem, 1.4vw, 0.92rem)",
                color: "#8899b8",
              }}
            >
              Proud recipients of the prestigious FAP National Award — twice recognised for outstanding contribution to education and student development at the national level.
            </p>
          </div>

          {/* Right badge */}
          <div
            className="flex-shrink-0 flex flex-col items-center gap-1 px-5 py-3 rounded-xl"
            style={{ border: "1px solid rgba(244,200,66,0.25)", background: "rgba(244,200,66,0.07)" }}
          >
            <span
              style={{ fontFamily: "Orbitron, sans-serif", fontWeight: 900, fontSize: "1.6rem", color: "#f4c842", lineHeight: 1 }}
            >
              ×2
            </span>
            <span
              style={{ fontFamily: "Nunito, sans-serif", fontSize: "0.7rem", color: "#8899b8", letterSpacing: "0.1em", textTransform: "uppercase" }}
            >
              National
            </span>
          </div>
        </div>
      </motion.div>

      {/* Bottom divider */}
      <div className="cosmic-divider w-full mt-16" />
    </section>
  );
};

export default Certification;
