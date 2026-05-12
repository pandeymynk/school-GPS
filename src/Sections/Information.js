import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { PiBooks, PiStudentFill } from "react-icons/pi";
import { BsBusFront } from "react-icons/bs";
import { MdCalendarMonth, MdCreditCard, MdLocationPin } from "react-icons/md";

const InformationData = [
  {
    title: "School Books",
    description: "Complete list of prescribed textbooks and reference materials for all classes.",
    icon: <PiBooks size={24} />,
    path: "/information/books",
    accentColor: "#3b82f6",
    borderColor: "rgba(59,130,246,0.2)",
    glowColor: "rgba(59,130,246,0.12)",
  },
  {
    title: "School Uniform",
    description: "Official uniform guidelines, dress code, and approved suppliers information.",
    icon: <PiStudentFill size={24} />,
    path: "/information/uniform",
    accentColor: "#22c55e",
    borderColor: "rgba(34,197,94,0.2)",
    glowColor: "rgba(34,197,94,0.12)",
  },
  {
    title: "School Transport",
    description: "Bus routes, timings, transport fees, and safety guidelines.",
    icon: <BsBusFront size={24} />,
    path: "/information/transport",
    accentColor: "#f4c842",
    borderColor: "rgba(244,200,66,0.2)",
    glowColor: "rgba(244,200,66,0.12)",
  },
  {
    title: "Academic Calendar",
    description: "Important dates, holidays, examination schedules, and academic year planning.",
    icon: <MdCalendarMonth size={24} />,
    path: "/information/calendar",
    accentColor: "#8b5cf6",
    borderColor: "rgba(139,92,246,0.2)",
    glowColor: "rgba(139,92,246,0.12)",
  },
  {
    title: "Campus",
    description: "Explore locations of classrooms, facilities, labs, and more.",
    icon: <MdLocationPin size={24} />,
    path: "/information/campus-info",
    accentColor: "#f97316",
    borderColor: "rgba(249,115,22,0.2)",
    glowColor: "rgba(249,115,22,0.12)",
  },
  {
    title: "Faculty",
    description: "Meet our experienced and passionate teaching staff committed to excellence.",
    icon: <MdCreditCard size={24} />,
    path: "/information/faculty",
    accentColor: "#f472b6",
    borderColor: "rgba(244,114,182,0.2)",
    glowColor: "rgba(244,114,182,0.12)",
  },
];

const Information = () => {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="relative min-h-screen pt-[68px] pb-20 px-6 md:px-16 overflow-hidden"
    >
      {/* Ambient glows */}
      <div
        className="absolute top-20 right-0 w-96 h-96 pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(139,92,246,0.07) 0%, transparent 70%)" }}
      />

      <div className="max-w-7xl mx-auto">
        {/* Page header */}
        <div className="pt-14 pb-12">
          <span className="section-badge mb-5 inline-flex">School Resources</span>
          <h1
            className="uppercase tracking-wide"
            style={{
              fontFamily: "Orbitron, sans-serif",
              fontWeight: 900,
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              color: "#f0f5ff",
            }}
          >
            Information
          </h1>
          <div className="cosmic-divider w-48 mt-4" />
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
          {InformationData.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              onClick={() => navigate(item.path)}
              className="glass-card p-7 cursor-pointer group transition-all duration-300 flex flex-col"
              style={{ borderColor: item.borderColor }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = `0 0 28px ${item.glowColor}, 0 8px 32px rgba(0,0,0,0.4)`;
                e.currentTarget.style.transform = "translateY(-4px)";
                e.currentTarget.style.borderColor = item.accentColor + "55";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = "none";
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.borderColor = item.borderColor;
              }}
            >
              {/* Icon */}
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center mb-5"
                style={{
                  background: item.glowColor,
                  border: `1px solid ${item.borderColor}`,
                  color: item.accentColor,
                }}
              >
                {item.icon}
              </div>

              {/* Title */}
              <h3
                className="font-bold mb-2"
                style={{
                  fontFamily: "Cinzel, serif",
                  fontSize: "clamp(0.85rem, 1.4vw, 1rem)",
                  color: "#f0f5ff",
                  letterSpacing: "0.04em",
                }}
              >
                {item.title}
              </h3>

              {/* Description */}
              <p
                className="text-sm leading-relaxed flex-1 mb-4"
                style={{ fontFamily: "Nunito, sans-serif", color: "#8899b8" }}
              >
                {item.description}
              </p>

              {/* CTA */}
              <span
                className="text-xs font-bold tracking-wide flex items-center gap-1 transition-all duration-200 group-hover:gap-2"
                style={{ fontFamily: "Nunito, sans-serif", color: item.accentColor }}
              >
                Learn more →
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default Information;
