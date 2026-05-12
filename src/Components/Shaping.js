import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const Shaping = () => {
  return (
    <section
      className="relative w-full py-32 px-6 flex flex-col items-center justify-center overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #040b1f 0%, #0c1847 40%, #040b1f 70%, #020810 100%)",
      }}
    >
      {/* Nebula glows */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(99,102,241,0.12) 0%, transparent 65%)",
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 80% at 20% 30%, rgba(244,200,66,0.05) 0%, transparent 55%)",
        }}
      />

      {/* Decorative horizontal lines */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(244,200,66,0.35), rgba(99,102,241,0.45), transparent)",
        }}
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(99,102,241,0.45), rgba(244,200,66,0.35), transparent)",
        }}
      />

      {/* Scattered star dots */}
      {[
        { top: "15%", left: "8%",  size: "3px", delay: "0s",   color: "#fff" },
        { top: "25%", left: "20%", size: "2px", delay: "1.3s", color: "#f4c842" },
        { top: "70%", left: "12%", size: "2px", delay: "0.6s", color: "#fff" },
        { top: "80%", left: "30%", size: "3px", delay: "2.0s", color: "#6366f1" },
        { top: "10%", right: "10%",size: "2px", delay: "0.9s", color: "#fff" },
        { top: "30%", right: "22%",size: "3px", delay: "1.7s", color: "#f4c842" },
        { top: "65%", right: "8%", size: "2px", delay: "0.3s", color: "#fff" },
        { top: "85%", right: "20%",size: "2px", delay: "1.1s", color: "#6366f1" },
      ].map((s, i) => (
        <div
          key={i}
          className="absolute rounded-full pointer-events-none star-twinkle"
          style={{
            top: s.top,
            left: s.left,
            right: s.right,
            width: s.size,
            height: s.size,
            background: s.color,
            boxShadow: `0 0 5px ${s.color}cc`,
            animationDelay: s.delay,
          }}
        />
      ))}

      {/* ── Main text ── */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9 }}
        viewport={{ once: true, amount: 0.5 }}
        className="relative z-10 text-center max-w-4xl"
      >
        <div className="flex justify-center mb-6">
          <span className="section-badge">Our Mission</span>
        </div>

        <h2
          className="uppercase leading-tight mb-4"
          style={{
            fontFamily: "Orbitron, sans-serif",
            fontWeight: 900,
            fontSize: "clamp(1.8rem, 5vw, 4rem)",
            color: "#f0f5ff",
            textShadow: "0 0 50px rgba(99,102,241,0.25)",
          }}
        >
          Shaping Bright Minds
        </h2>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          viewport={{ once: true, amount: 0.5 }}
          className="uppercase leading-tight mb-8"
          style={{
            fontFamily: "Orbitron, sans-serif",
            fontWeight: 900,
            fontSize: "clamp(1.8rem, 5vw, 4rem)",
          }}
        >
          <span className="text-shimmer">for a Brighter Future</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mb-10 max-w-xl mx-auto leading-relaxed"
          style={{
            fontFamily: "Nunito, sans-serif",
            fontSize: "clamp(0.9rem, 1.6vw, 1.05rem)",
            color: "#8899b8",
          }}
        >
          Where every student is a star — nurtured, guided, and inspired to illuminate the world.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
          viewport={{ once: true }}
        >
          <Link
            to="/academics"
            className="inline-block px-10 py-3.5 rounded-full font-black text-sm tracking-[0.1em] uppercase transition-all duration-300 hover:scale-105"
            style={{
              fontFamily: "Nunito, sans-serif",
              background: "linear-gradient(135deg, #f4c842, #e8ad10)",
              color: "#020810",
              boxShadow: "0 0 25px rgba(244,200,66,0.3), 0 4px 20px rgba(0,0,0,0.4)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow =
                "0 0 40px rgba(244,200,66,0.5), 0 6px 30px rgba(0,0,0,0.5)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow =
                "0 0 25px rgba(244,200,66,0.3), 0 4px 20px rgba(0,0,0,0.4)";
            }}
          >
            Explore Academics
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Shaping;
