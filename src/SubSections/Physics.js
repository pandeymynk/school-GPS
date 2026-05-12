import React from "react";
import { Link } from "react-router-dom";
import { FaArrowLeft, FaArrowRight, FaGrav } from "react-icons/fa";
import { GiMaterialsScience, GiWeightScale } from "react-icons/gi";
import { Si365Datascience } from "react-icons/si";
import { MdScale } from "react-icons/md";

const topicIcons = [
  {
    icon: <GiMaterialsScience size={28} />,
    label: "Materials",
    color: "#f4c842",
  },
  {
    icon: <GiWeightScale size={28} />,
    label: "Weight & Mass",
    color: "#6366f1",
  },
  { icon: <FaGrav size={28} />, label: "Gravity", color: "#22c55e" },
  {
    icon: <Si365Datascience size={28} />,
    label: "Data Science",
    color: "#f97316",
  },
  { icon: <MdScale size={28} />, label: "Measurement", color: "#8b5cf6" },
];

const experiments = [
  { img: "/images/chemistry.jpg", title: "Simple Pendulum", accent: "#6366f1" },
  { img: "/images/bio.jpg", title: "Light & Reflection", accent: "#22c55e" },
  { img: "/images/chemistry.jpg", title: "Magnetism", accent: "#f4c842" },
  {
    img: "/images/chemistry.jpg",
    title: "Electric Circuits",
    accent: "#f97316",
  },
];

const PhysicsLab = () => {
  return (
    <section className="relative min-h-screen py-24 px-6 md:px-16 pt-[90px] overflow-hidden">
      <div
        className="absolute top-0 left-0 w-96 h-96 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(99,102,241,0.07) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        <Link
          to="/academics"
          className="inline-block text-sm font-bold tracking-wide mb-8"
          style={{ fontFamily: "Nunito, sans-serif", color: "#f4c842" }}
        >
          ← Back to Academics
        </Link>

        <span className="section-badge mb-4 inline-flex">Science Lab</span>
        <h1
          className="uppercase mb-4"
          style={{
            fontFamily: "Orbitron, sans-serif",
            fontWeight: 900,
            fontSize: "clamp(1.8rem, 4vw, 3rem)",
            color: "#f0f5ff",
          }}
        >
          Physics Lab
        </h1>
        <div className="cosmic-divider mb-10" />

        {/* Topic icons row */}
        <div className="flex flex-wrap gap-4 mb-10">
          {topicIcons.map((t, i) => (
            <div
              key={i}
              className="glass-card flex flex-col items-center gap-2 px-6 py-4 text-center"
              style={{ borderColor: `${t.color}33` }}
            >
              <span style={{ color: t.color }}>{t.icon}</span>
              <span
                className="text-xs font-semibold"
                style={{ fontFamily: "Nunito, sans-serif", color: "#8899b8" }}
              >
                {t.label}
              </span>
            </div>
          ))}
        </div>

        {/* Experiment cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {experiments.map((exp, i) => (
            <div
              key={i}
              className="glass-card overflow-hidden transition-all duration-300 hover:scale-[1.02]"
              style={{ borderColor: `${exp.accent}33` }}
            >
              <div className="w-36 h-36 rounded-full overflow-hidden mx-auto mt-5">
                <img
                  src={exp.img}
                  alt={exp.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4 text-center">
                <h4
                  className="font-bold"
                  style={{
                    fontFamily: "Cinzel, serif",
                    color: exp.accent,
                    fontSize: "0.9rem",
                  }}
                >
                  {exp.title}
                </h4>
              </div>
            </div>
          ))}
        </div>

        {/* Description */}
        <div
          className="glass-card p-7"
          style={{ borderColor: "rgba(99,102,241,0.2)" }}
        >
          <p
            className="leading-relaxed text-center"
            style={{
              fontFamily: "Nunito, sans-serif",
              color: "#8899b8",
              fontSize: "0.95rem",
            }}
          >
            The Physics Lab is designed to nurture scientific thinking and
            hands-on learning. Equipped with a variety of instruments and
            apparatus, students perform experiments aligned with their
            curriculum. Through activities like measuring gravity, studying
            magnetism, and exploring circuits, students gain a practical
            understanding of core physical concepts.
          </p>
        </div>
      </div>

      <Link
        to="/academics/library"
        className="fixed z-50 left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full items-center justify-center hidden md:flex transition-all duration-300"
        style={{
          background: "rgba(2,8,16,0.85)",
          border: "1px solid rgba(244,200,66,0.3)",
          color: "#f4c842",
          backdropFilter: "blur(8px)",
        }}
      >
        <FaArrowLeft />
      </Link>
      <Link
        to="/academics/sports"
        className="fixed z-50 right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full items-center justify-center hidden md:flex transition-all duration-300"
        style={{
          background: "rgba(2,8,16,0.85)",
          border: "1px solid rgba(244,200,66,0.3)",
          color: "#f4c842",
          backdropFilter: "blur(8px)",
        }}
      >
        <FaArrowRight />
      </Link>
    </section>
  );
};

export default PhysicsLab;
