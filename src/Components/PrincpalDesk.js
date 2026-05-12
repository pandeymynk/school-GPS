import React from "react";
import { motion } from "framer-motion";
import { FaGraduationCap } from "react-icons/fa";

const PrincipalDesk = () => {
  return (
    <section className="relative py-24 px-6 md:px-16 overflow-hidden">
      {/* Ambient nebula glow */}
      <div
        className="absolute left-0 top-1/2 -translate-y-1/2 w-80 h-80 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(99,102,241,0.08) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-14 items-center">
        {/* ── Photo side ── */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.85 }}
          viewport={{ once: true }}
          className="relative flex justify-center"
        >
          {/* Outer decorative ring */}
          <div
            className="absolute inset-[-16px] rounded-2xl pointer-events-none"
            style={{
              border: "1px solid rgba(244,200,66,0.12)",
            }}
          />
          {/* Corner accent dots */}
          {[
            { top: "-8px", left: "-8px" },
            { top: "-8px", right: "-8px" },
            { bottom: "-8px", left: "-8px" },
            { bottom: "-8px", right: "-8px" },
          ].map((pos, i) => (
            <div
              key={i}
              className="absolute w-3 h-3 rounded-full"
              style={{
                ...pos,
                background: "#f4c842",
                boxShadow: "0 0 8px rgba(244,200,66,0.7)",
                zIndex: 2,
              }}
            />
          ))}
          {/* Photo */}
          <div
            className="relative overflow-hidden rounded-xl w-full"
            style={{
              border: "1px solid rgba(244,200,66,0.18)",
              boxShadow:
                "0 0 40px rgba(99,102,241,0.15), 0 16px 48px rgba(0,0,0,0.5)",
            }}
          >
            <img
              src="/images/school5.jpeg"
              alt="Principal"
              className="w-full h-auto object-cover block"
              style={{ maxHeight: "480px", objectPosition: "top" }}
            />
            {/* Overlay gradient at bottom */}
            <div
              className="absolute bottom-0 left-0 right-0 h-24"
              style={{
                background:
                  "linear-gradient(to top, rgba(2,8,16,0.8), transparent)",
              }}
            />
          </div>
        </motion.div>

        {/* ── Message side ── */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.85, delay: 0.15 }}
          viewport={{ once: true }}
        >
          <div className="glass-card-gold p-8 md:p-10 relative overflow-hidden">
            {/* Top-right decorative glow */}
            <div
              className="absolute top-0 right-0 w-40 h-40 pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle, rgba(244,200,66,0.07) 0%, transparent 70%)",
              }}
            />

            {/* Icon badge */}
            <div className="flex items-center gap-4 mb-6">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                style={{
                  background: "rgba(244,200,66,0.12)",
                  border: "1px solid rgba(244,200,66,0.28)",
                }}
              >
                <FaGraduationCap
                  size={20}
                  style={{ color: "#f4c842" }}
                />
              </div>
              <div>
                <h2
                  className="font-black uppercase tracking-wide"
                  style={{
                    fontFamily: "Orbitron, sans-serif",
                    fontSize: "clamp(0.9rem, 2vw, 1.15rem)",
                    color: "#f0f5ff",
                  }}
                >
                  From the Principal's Desk
                </h2>
                <p
                  className="text-sm font-semibold mt-0.5"
                  style={{ fontFamily: "Nunito, sans-serif", color: "#f4c842" }}
                >
                  Mrs. Vandana Prabhakar
                </p>
              </div>
            </div>

            {/* Divider */}
            <div className="cosmic-divider mb-6" />

            {/* Message paragraphs */}
            {[
              "I warmly welcome you to Galaxy Star Public School, where every child is encouraged to dream big, think deeply, and grow into confident, compassionate individuals.",
              "Our dedicated team of educators works tirelessly to create an environment that is safe, inclusive, and inspiring. We focus not only on academic excellence but also on nurturing creativity, critical thinking, and strong values.",
              "At Galaxy Star, we see each child as a star in our galaxy — bright, unique, and full of promise. Together with our parents and community, we aim to shape young minds into responsible, resilient individuals ready to lead with integrity and kindness.",
            ].map((text, i) => (
              <p
                key={i}
                className="leading-relaxed mb-4 last:mb-0"
                style={{
                  fontFamily: "Nunito, sans-serif",
                  fontSize: "clamp(0.85rem, 1.4vw, 0.95rem)",
                  color: "#94a3b8",
                }}
              >
                {text}
              </p>
            ))}

            {/* Signature line */}
            <div
              className="mt-7 pt-5"
              style={{ borderTop: "1px solid rgba(244,200,66,0.12)" }}
            >
              <span
                className="text-sm font-bold"
                style={{
                  fontFamily: "Cinzel, serif",
                  color: "rgba(244,200,66,0.7)",
                  letterSpacing: "0.1em",
                }}
              >
                — Vandana Prabhakar
              </span>
              <span
                className="block text-xs mt-0.5"
                style={{ fontFamily: "Nunito, sans-serif", color: "#8899b8" }}
              >
                Principal, Galaxy Star Public School
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PrincipalDesk;
