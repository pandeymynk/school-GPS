import React, { useRef } from "react";
import { BookOpenText, School, ScrollText, Languages } from "lucide-react";
import { Link } from "react-router-dom";
import { motion, useInView } from "framer-motion";

const sections = [
  {
    title: "Affiliation",
    icon: School,
    accentColor: "#f4c842",
    borderColor: "rgba(244,200,66,0.2)",
    glowColor: "rgba(244,200,66,0.08)",
    content:
      "This school is affiliated to the Council for the Indian School Certificate Examinations, New Delhi (vide no. PU-158) (CISCE). The school prepares students for the ICSE, from nursery up to class 12.",
  },
  {
    title: "Aim of the School",
    icon: ScrollText,
    accentColor: "#6366f1",
    borderColor: "rgba(99,102,241,0.2)",
    glowColor: "rgba(99,102,241,0.08)",
    content:
      "The aim of the school is to impart quality education for the all-round development of the child. Students are cultivated intellectually, morally, socially, professionally, and spiritually with emphasis on virtues like truthfulness and self-discipline.",
  },
  {
    title: "Course of Study",
    icon: BookOpenText,
    accentColor: "#8b5cf6",
    borderColor: "rgba(139,92,246,0.2)",
    glowColor: "rgba(139,92,246,0.08)",
    content:
      "Every student takes: English, Mathematics, Science (Physics, Chemistry & Biology), History, Civics, Geography, Physical Education, Computer Science, SUPW, Community Service, and Environmental Education.",
  },
  {
    title: "Medium of Instruction",
    icon: Languages,
    accentColor: "#06b6d4",
    borderColor: "rgba(6,182,212,0.2)",
    glowColor: "rgba(6,182,212,0.08)",
    content:
      "The medium of instruction is English with a high standard maintained for spoken English. Hindi as the National Language, and Punjabi as the Regional Language, are taught from the Pre-Primary level.",
  },
];

export default function KeyInformation() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px -80px 0px" });

  return (
    <section
      ref={ref}
      className="relative py-24 px-6 md:px-16 overflow-hidden"
    >
      {/* Ambient nebula blobs */}
      <div
        className="absolute bottom-0 right-0 w-96 h-96 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(99,102,241,0.07) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-6xl mx-auto">
        {/* Header row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-5 mb-14"
        >
          <div>
            <span className="section-badge mb-3 inline-flex">Key Information</span>
            <h2
              className="uppercase tracking-wide"
              style={{
                fontFamily: "Orbitron, sans-serif",
                fontWeight: 800,
                fontSize: "clamp(1.4rem, 3vw, 2.2rem)",
                color: "#f0f5ff",
              }}
            >
              About Our School
            </h2>
          </div>

          <Link
            to="/information"
            className="flex-shrink-0 px-6 py-2.5 rounded-full text-xs font-bold tracking-[0.1em] uppercase transition-all duration-300 hover:scale-105"
            style={{
              fontFamily: "Nunito, sans-serif",
              background: "rgba(244,200,66,0.08)",
              border: "1px solid rgba(244,200,66,0.3)",
              color: "#f4c842",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(244,200,66,0.15)";
              e.currentTarget.style.boxShadow = "0 0 16px rgba(244,200,66,0.2)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "rgba(244,200,66,0.08)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            Learn More →
          </Link>
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {sections.map((section, i) => {
            const Icon = section.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.65, delay: i * 0.1 }}
                className="glass-card p-7 group transition-all duration-300 cursor-default"
                style={{
                  borderColor: section.borderColor,
                  background: "rgba(4,11,35,0.6)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = `rgba(4,11,35,0.8)`;
                  e.currentTarget.style.boxShadow = `0 0 28px ${section.glowColor}, 0 8px 32px rgba(0,0,0,0.4)`;
                  e.currentTarget.style.transform = "translateY(-3px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(4,11,35,0.6)";
                  e.currentTarget.style.boxShadow = "none";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div className="flex items-start gap-4">
                  {/* Icon badge */}
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{
                      background: section.glowColor,
                      border: `1px solid ${section.borderColor}`,
                      color: section.accentColor,
                    }}
                  >
                    <Icon size={20} />
                  </div>

                  <div>
                    <h3
                      className="font-bold mb-2"
                      style={{
                        fontFamily: "Cinzel, serif",
                        fontSize: "clamp(0.9rem, 1.6vw, 1rem)",
                        color: section.accentColor,
                        letterSpacing: "0.05em",
                      }}
                    >
                      {section.title}
                    </h3>
                    <p
                      className="leading-relaxed"
                      style={{
                        fontFamily: "Nunito, sans-serif",
                        fontSize: "clamp(0.82rem, 1.3vw, 0.9rem)",
                        color: "#8899b8",
                      }}
                    >
                      {section.content}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
