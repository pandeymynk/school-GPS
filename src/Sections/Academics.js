import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { LuMicroscope } from "react-icons/lu";
import { PiTestTubeBold, PiBookOpenText, PiMusicNotesBold } from "react-icons/pi";
import { TbAtom } from "react-icons/tb";
import { RxDesktop } from "react-icons/rx";
import { LuMonitorSmartphone } from "react-icons/lu";
import { GiSoccerBall } from "react-icons/gi";

const academicsData = [
  {
    title: "Biology Lab",
    description: "State-of-the-art biology laboratory for hands-on learning and experiments.",
    path: "/academics/biology-lab",
    icon: <LuMicroscope size={24} />,
    accentColor: "#22c55e",
    borderColor: "rgba(34,197,94,0.2)",
    glowColor: "rgba(34,197,94,0.12)",
  },
  {
    title: "Chemistry Lab",
    description: "Well-equipped chemistry laboratory with safety protocols and advanced instruments.",
    path: "/academics/chemistry-lab",
    icon: <PiTestTubeBold size={24} />,
    accentColor: "#3b82f6",
    borderColor: "rgba(59,130,246,0.2)",
    glowColor: "rgba(59,130,246,0.12)",
  },
  {
    title: "School Library",
    description: "Extensive collection of books, digital resources, and quiet study spaces.",
    path: "/academics/library",
    icon: <PiBookOpenText size={24} />,
    accentColor: "#8b5cf6",
    borderColor: "rgba(139,92,246,0.2)",
    glowColor: "rgba(139,92,246,0.12)",
  },
  {
    title: "Physics Lab",
    description: "Modern physics laboratory with equipment for practical demonstrations.",
    path: "/academics/physics-lab",
    icon: <TbAtom size={24} />,
    accentColor: "#f97316",
    borderColor: "rgba(249,115,22,0.2)",
    glowColor: "rgba(249,115,22,0.12)",
  },
  {
    title: "Sports Activities",
    description: "Active sports programs promoting physical fitness, teamwork, and discipline.",
    path: "/academics/sports",
    icon: <GiSoccerBall size={24} />,
    accentColor: "#06b6d4",
    borderColor: "rgba(6,182,212,0.2)",
    glowColor: "rgba(6,182,212,0.12)",
  },
  {
    title: "Computer Lab",
    description: "Up-to-date computer lab with high-speed internet and modern systems.",
    path: "/academics/computer-lab",
    icon: <RxDesktop size={24} />,
    accentColor: "#84cc16",
    borderColor: "rgba(132,204,22,0.2)",
    glowColor: "rgba(132,204,22,0.12)",
  },
  {
    title: "Smart Classes",
    description: "Technology-integrated classrooms enabling interactive modern teaching.",
    path: "/academics/smart-class",
    icon: <LuMonitorSmartphone size={24} />,
    accentColor: "#ef4444",
    borderColor: "rgba(239,68,68,0.2)",
    glowColor: "rgba(239,68,68,0.12)",
  },
  {
    title: "Music Room",
    description: "Dedicated space for musical learning and practice with instruments.",
    path: "/academics/music-room",
    icon: <PiMusicNotesBold size={24} />,
    accentColor: "#f472b6",
    borderColor: "rgba(244,114,182,0.2)",
    glowColor: "rgba(244,114,182,0.12)",
  },
];

const Academics = () => {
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
        className="absolute top-20 left-0 w-96 h-96 pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(99,102,241,0.08) 0%, transparent 70%)" }}
      />
      <div
        className="absolute bottom-20 right-0 w-72 h-72 pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(244,200,66,0.05) 0%, transparent 70%)" }}
      />

      <div className="max-w-7xl mx-auto">
        {/* Page header */}
        <div className="pt-14 pb-12">
          <span className="section-badge mb-5 inline-flex">Our Facilities</span>
          <h1
            className="uppercase tracking-wide"
            style={{
              fontFamily: "Orbitron, sans-serif",
              fontWeight: 900,
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              color: "#f0f5ff",
            }}
          >
            Academics
          </h1>
          <div className="cosmic-divider w-48 mt-4" />
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {academicsData.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              onClick={() => navigate(item.path)}
              className="glass-card p-6 cursor-pointer group transition-all duration-300 flex flex-col"
              style={{ borderColor: item.borderColor }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = `0 0 28px ${item.glowColor}, 0 8px 32px rgba(0,0,0,0.4)`;
                e.currentTarget.style.transform = "translateY(-4px)";
                e.currentTarget.style.borderColor = item.accentColor + "44";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = "none";
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.borderColor = item.borderColor;
              }}
            >
              {/* Icon */}
              <div
                className="w-13 h-13 w-12 h-12 rounded-full flex items-center justify-center mb-5"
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
                className="font-bold mb-2 group-hover:text-current transition-colors duration-200"
                style={{
                  fontFamily: "Cinzel, serif",
                  fontSize: "clamp(0.85rem, 1.4vw, 0.95rem)",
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
                Explore →
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default Academics;
