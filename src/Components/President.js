import React from "react";
import { motion } from "framer-motion";
import { FaUniversity } from "react-icons/fa";

const DirectorDesk = () => {
  return (
    <section
      className="relative py-24 px-6 md:px-16 overflow-hidden"
      style={{ background: "rgba(4,11,31,0.6)" }}
    >
      {/* Ambient glow */}
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 w-80 h-80 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(139,92,246,0.08) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-14 items-center">
        {/* ── Message side (left on desktop) ── */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.85 }}
          viewport={{ once: true }}
          className="order-2 md:order-1"
        >
          <div className="glass-card p-8 md:p-10 relative overflow-hidden"
            style={{ borderColor: "rgba(139,92,246,0.18)" }}>
            {/* Top-left decorative glow */}
            <div
              className="absolute top-0 left-0 w-40 h-40 pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle, rgba(139,92,246,0.07) 0%, transparent 70%)",
              }}
            />

            {/* Icon badge */}
            <div className="flex items-center gap-4 mb-6">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                style={{
                  background: "rgba(139,92,246,0.12)",
                  border: "1px solid rgba(139,92,246,0.28)",
                }}
              >
                <FaUniversity size={20} style={{ color: "#8b5cf6" }} />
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
                  President's Message
                </h2>
                <p
                  className="text-sm font-semibold mt-0.5"
                  style={{ fontFamily: "Nunito, sans-serif", color: "#8b5cf6" }}
                >
                  Mr. GK Prabhakar
                </p>
              </div>
            </div>

            {/* Divider */}
            <div
              className="h-px mb-6"
              style={{
                background:
                  "linear-gradient(90deg, rgba(139,92,246,0.5), rgba(99,102,241,0.6), transparent)",
              }}
            />

            {/* Message */}
            {[
              "It is with great pride that I welcome you to Galaxy Star Public School, Sekhwan. Our school was founded to create a nurturing space where academic excellence and overall development are prioritized.",
              "Our modern infrastructure reflects our focus on 21st-century education. From well-equipped classrooms to vibrant areas for extracurricular activities, our campus supports the holistic growth of every student.",
              "At Galaxy Star Public School, we strive to shape not just successful learners but responsible citizens. I extend my sincere thanks to our students, teachers, parents, and staff for their continued support.",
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
              style={{ borderTop: "1px solid rgba(139,92,246,0.15)" }}
            >
              <span
                className="text-sm font-bold"
                style={{
                  fontFamily: "Cinzel, serif",
                  color: "rgba(139,92,246,0.8)",
                  letterSpacing: "0.1em",
                }}
              >
                — GK Prabhakar
              </span>
              <span
                className="block text-xs mt-0.5"
                style={{ fontFamily: "Nunito, sans-serif", color: "#8899b8" }}
              >
                President, Galaxy Star Public School
              </span>
            </div>
          </div>
        </motion.div>

        {/* ── Photo side (right on desktop) ── */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.85, delay: 0.15 }}
          viewport={{ once: true }}
          className="relative flex justify-center order-1 md:order-2"
        >
          {/* Outer decorative ring */}
          <div
            className="absolute inset-[-16px] rounded-2xl pointer-events-none"
            style={{ border: "1px solid rgba(139,92,246,0.12)" }}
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
                background: "#8b5cf6",
                boxShadow: "0 0 8px rgba(139,92,246,0.7)",
                zIndex: 2,
              }}
            />
          ))}
          {/* Photo */}
          <div
            className="relative overflow-hidden rounded-xl w-full"
            style={{
              border: "1px solid rgba(139,92,246,0.18)",
              boxShadow:
                "0 0 40px rgba(139,92,246,0.15), 0 16px 48px rgba(0,0,0,0.5)",
            }}
          >
            <img
              src="/images/Director.jpg"
              alt="President / Director"
              className="w-full h-auto object-cover block"
              style={{ maxHeight: "480px", objectPosition: "top" }}
            />
            <div
              className="absolute bottom-0 left-0 right-0 h-24"
              style={{
                background:
                  "linear-gradient(to top, rgba(2,8,16,0.8), transparent)",
              }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default DirectorDesk;
