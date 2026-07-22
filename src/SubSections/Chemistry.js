import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

const backgroundImages = [
  "/renamed_website_images/chemistry-lab-1.jpg",
  "/renamed_website_images/chemistry-lab-2.jpg",
];

const cards = [
  {
    img: "/renamed_website_images/chemistry-lab-1.jpg",
    title: "Organic Chemistry",
    desc: "Explore carbon compounds, reactions, mechanisms, and hands-on organic experiments in our modern lab setup.",
    accent: "#3b82f6",
    border: "rgba(59,130,246,0.2)",
  },
  {
    img: "/renamed_website_images/chemistry-lab-2.jpg",
    title: "Inorganic Chemistry",
    desc: "Learn about elements, salts, metals, and conduct color reaction experiments to understand periodic trends.",
    accent: "#22c55e",
    border: "rgba(34,197,94,0.2)",
  },
  {
    img: "/renamed_website_images/chemistry-lab-1.jpg",
    title: "Physical Chemistry",
    desc: "Dive into kinetics, thermodynamics, and conduct lab-based evaluations to reinforce theoretical principles.",
    accent: "#f97316",
    border: "rgba(249,115,22,0.2)",
  },
];

const ChemistryLab = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex(
        (prevIndex) => (prevIndex + 1) % backgroundImages.length,
      );
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-screen py-24 px-6 md:px-16 pt-[90px] overflow-hidden">
      {/* Background Slideshow */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentImageIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url('${backgroundImages[currentImageIndex]}')`,
            }}
          />
        </AnimatePresence>
      </div>

      {/* Dark overlay */}
      <div
        className="absolute inset-0 z-1"
        style={{ background: "rgba(2,8,16,0.88)" }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Back link */}
        <Link
          to="/academics"
          className="inline-flex items-center gap-2 text-sm font-bold tracking-wide mb-8 transition-colors duration-200"
          style={{ fontFamily: "Nunito, sans-serif", color: "#f4c842" }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "#fde68a")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "#f4c842")}
        >
          ← Back to Academics
        </Link>

        <span className="section-badge mb-4 inline-flex">Science Lab</span>
        <h1
          className="uppercase mb-8"
          style={{
            fontFamily: "Orbitron, sans-serif",
            fontWeight: 900,
            fontSize: "clamp(1.8rem, 4vw, 3rem)",
            color: "#f0f5ff",
          }}
        >
          Chemistry Lab
        </h1>
        <div className="cosmic-divider mb-10" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((card, i) => (
            <div
              key={i}
              className="glass-card overflow-hidden transition-all duration-300 hover:scale-[1.02]"
              style={{ borderColor: card.border }}
            >
              <img
                src={card.img}
                alt={card.title}
                className="w-full object-cover"
                style={{ height: "200px" }}
              />
              <div className="p-5">
                <h3
                  className="font-bold mb-2"
                  style={{
                    fontFamily: "Cinzel, serif",
                    color: card.accent,
                    fontSize: "1rem",
                  }}
                >
                  {card.title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ fontFamily: "Nunito, sans-serif", color: "#8899b8" }}
                >
                  {card.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Nav arrows */}
      <Link
        to="/academics/biology-lab"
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
        to="/academics/library"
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

export default ChemistryLab;
