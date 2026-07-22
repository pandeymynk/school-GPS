import React from "react";
import { Link } from "react-router-dom";
import {
  FaArrowLeft,
  FaArrowRight,
  FaFootballBall,
  FaRunning,
  FaBasketballBall,
} from "react-icons/fa";
import { GiTennisRacket, GiWhistle } from "react-icons/gi";
import { MdPool } from "react-icons/md";
import { motion } from "framer-motion";

const activities = [
  {
    title: "Football",
    icon: <FaFootballBall />,
    desc: "Training sessions and inter-school competitions.",
    color: "#22c55e",
  },
  {
    title: "Basketball",
    icon: <FaBasketballBall />,
    desc: "Daily practice and tournaments.",
    color: "#f97316",
  },
  {
    title: "Running",
    icon: <FaRunning />,
    desc: "Track events and fitness training.",
    color: "#3b82f6",
  },
  {
    title: "Swimming",
    icon: <MdPool />,
    desc: "Indoor and outdoor pools with certified trainers.",
    color: "#06b6d4",
  },
  {
    title: "Tennis",
    icon: <GiTennisRacket />,
    desc: "Lawn tennis coaching and championships.",
    color: "#f472b6",
  },
  {
    title: "Coaching",
    icon: <GiWhistle />,
    desc: "Expert sports staff and PE sessions.",
    color: "#f4c842",
  },
];

const sportsImages = [
  "/renamed_website_images/sports-activities-001.jpg",
  "/renamed_website_images/sports-activities-kabaddi-2.jpg",
  "/renamed_website_images/sports-activities-kabaddi-3.jpg",
  "/renamed_website_images/sports-activities-kabaddi-4.jpg",
];

const Sports = () => {
  return (
    <section className="relative min-h-screen py-24 px-6 md:px-16 pt-[90px] overflow-hidden">
      <div
        className="absolute bottom-0 left-0 w-96 h-96 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(6,182,212,0.07) 0%, transparent 70%)",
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

        <span className="section-badge mb-4 inline-flex">
          Sports Activities
        </span>
        <h1
          className="uppercase mb-4"
          style={{
            fontFamily: "Orbitron, sans-serif",
            fontWeight: 900,
            fontSize: "clamp(1.8rem, 4vw, 3rem)",
            color: "#f0f5ff",
          }}
        >
          Sports Activities
        </h1>
        <div className="cosmic-divider mb-10" />

        {/* Radial activity layout (converted to grid for responsiveness) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
          {activities.map((act, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="glass-card p-6 text-center transition-all duration-300 hover:scale-[1.03]"
              style={{ borderColor: `${act.color}33` }}
            >
              <div
                className="w-14 h-14 rounded-full mx-auto mb-4 flex items-center justify-center text-2xl"
                style={{
                  background: `${act.color}18`,
                  border: `1px solid ${act.color}44`,
                  color: act.color,
                }}
              >
                {act.icon}
              </div>
              <h4
                className="font-bold mb-2"
                style={{
                  fontFamily: "Cinzel, serif",
                  color: act.color,
                  fontSize: "0.95rem",
                }}
              >
                {act.title}
              </h4>
              <p
                className="text-sm"
                style={{ fontFamily: "Nunito, sans-serif", color: "#8899b8" }}
              >
                {act.desc}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {sportsImages.map((src, i) => (
            <div
              key={i}
              className="rounded-xl overflow-hidden transition-all duration-300 hover:scale-[1.02]"
              style={{
                border: "1px solid rgba(6,182,212,0.2)",
                boxShadow: "0 8px 32px rgba(0,0,0,0.35)",
              }}
            >
              <img
                src={src}
                alt={`Sports activity ${i + 1}`}
                className="w-full object-cover"
                style={{ height: "180px" }}
              />
            </div>
          ))}
        </div>
      </div>

      <Link
        to="/academics/physics-lab"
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
        to="/academics/computer-lab"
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

export default Sports;
