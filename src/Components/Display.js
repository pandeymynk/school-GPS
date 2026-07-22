import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const StarDot = ({ style }) => (
  <div
    className="absolute rounded-full pointer-events-none star-twinkle"
    style={{
      background: "#fff",
      boxShadow: "0 0 5px rgba(255,255,255,0.9)",
      ...style,
    }}
  />
);

const GoldDot = ({ style }) => (
  <div
    className="absolute rounded-full pointer-events-none star-twinkle"
    style={{
      background: "#f4c842",
      boxShadow: "0 0 6px rgba(244,200,66,0.9)",
      animationDelay: "1s",
      ...style,
    }}
  />
);

const backgroundImages = [
  "/renamed_website_images/infrastructure-section-screenshot.jpg",
  "/renamed_website_images/campus-palm-trees.jpg",
  "/renamed_website_images/parade-training.jpg",
  "/renamed_website_images/smart-classroom.jpg",
  "/renamed_website_images/library-reading-1.jpg",
  "/renamed_website_images/sports-activities-001.jpg",
];

const Display = () => {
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
    <div className="relative min-h-screen overflow-hidden flex items-center justify-center">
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

      {/* Deep Space Overlay - ensures the school building shows through but stays cosmic */}
      <div
        className="absolute inset-0 pointer-events-none z-1"
        style={{
          background:
            "linear-gradient(180deg, rgba(2,8,16,0.5) 0%, rgba(2,8,16,0.3) 40%, rgba(2,8,16,0.6) 75%, rgba(2,8,16,0.9) 100%)",
        }}
      />

      {/* Subtle Star Particles for the school building atmosphere */}
      <div className="absolute inset-0 pointer-events-none opacity-40 z-2">
        <StarDot
          style={{
            top: "15%",
            left: "10%",
            width: "2px",
            height: "2px",
            animationDelay: "0s",
          }}
        />
        <StarDot
          style={{
            top: "25%",
            right: "15%",
            width: "3px",
            height: "3px",
            animationDelay: "1s",
          }}
        />
        <StarDot
          style={{
            bottom: "30%",
            left: "20%",
            width: "2px",
            height: "2px",
            animationDelay: "1.5s",
          }}
        />
        <StarDot
          style={{
            top: "40%",
            left: "45%",
            width: "1px",
            height: "1px",
            animationDelay: "2s",
          }}
        />
        <GoldDot
          style={{
            top: "10%",
            left: "30%",
            width: "2px",
            height: "2px",
            animationDelay: "0.5s",
          }}
        />
        <GoldDot
          style={{
            bottom: "45%",
            right: "25%",
            width: "3px",
            height: "3px",
            animationDelay: "2.5s",
          }}
        />
      </div>

      {/* Hero content */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 text-center px-6 max-w-4xl mx-auto w-full"
      >
        <div className="relative">
          {/* Top Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mb-8 flex justify-center"
          >
            <span className="section-badge px-6 py-2">
              <span className="w-2 h-2 rounded-full bg-gold mr-2 animate-pulse" />
              Empowering Future Leaders
            </span>
          </motion.div>

          {/* School Name */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h1
              className="font-black tracking-tight leading-none mb-2"
              style={{
                fontFamily: "Orbitron, sans-serif",
                fontSize: "clamp(2.5rem, 8vw, 5rem)",
                color: "#f4c842",
                filter: "drop-shadow(0 0 20px rgba(244,200,66,0.4))",
                textShadow: "2px 2px 4px rgba(0,0,0,0.8)",
              }}
            >
              GALAXY STAR
            </h1>
            <h2
              className="font-black tracking-[0.2em] uppercase mb-6"
              style={{
                fontFamily: "Orbitron, sans-serif",
                fontSize: "clamp(1.2rem, 3.5vw, 2.8rem)",
                color: "#ffffff",
                textShadow: "2px 2px 8px rgba(0,0,0,1)",
              }}
            >
              Public School
            </h2>
          </motion.div>

          {/* Divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="cosmic-divider w-64 mx-auto mb-8 h-1"
          />

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mb-10 text-gray-200 max-w-2xl mx-auto font-medium"
            style={{
              fontFamily: "Nunito, sans-serif",
              fontSize: "clamp(0.9rem, 1.8vw, 1.15rem)",
              lineHeight: "1.6",
              textShadow: "1px 1px 4px rgba(0,0,0,0.8)",
            }}
          >
            Nurturing excellence through innovative learning and cosmic
            inspiration. Affiliated to ICSE & ISC, New Delhi.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1 }}
            className="flex flex-wrap items-center justify-center gap-5"
          >
            <Link
              to="/enroll"
              className="cosmic-btn-gold px-10 py-4 rounded-full text-sm uppercase tracking-widest"
            >
              Apply for Admission
            </Link>
            <Link
              to="/academics"
              className="cosmic-btn-outline px-10 py-4 rounded-full text-sm uppercase tracking-widest backdrop-blur-sm"
            >
              Our Academics
            </Link>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-10"
      >
        <div className="w-6 h-10 border-2 border-gold/50 rounded-full flex justify-center p-1">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-1.5 h-1.5 bg-gold rounded-full"
          />
        </div>
        <span className="text-[10px] text-gold/70 uppercase tracking-[0.3em] font-bold">
          Scroll
        </span>
      </motion.div>
    </div>
  );
};

export default Display;
